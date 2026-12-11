#!/usr/bin/env python3
"""Sync wger exercise imagery into a FitRegimen catalog backup.

  ./scripts/wger_assets.py sync     --stage /tmp/wger-stage
  ./scripts/wger_assets.py build    --stage /tmp/wger-stage --out doc/catalog \
                                      --rejects doc/catalog/image-review.json
  ./scripts/wger_assets.py validate app/src/main/assets/exercise-catalog.ftb

Asset provenance, verified rather than assumed:
  - wger exposes one Creative Commons licence per exercise image through
    /api/v2/exerciseimage/; entries without a known licence are skipped.
  - The muscle diagrams carry a SOURCES file naming Wikimedia Commons, and the
    Commons records confirm CC BY-SA 3.0 by Termininja - not the repo's AGPL.
  - Images flagged is_ai_generated are skipped: DESIGN_SYSTEM.md requires owner
    approval for AI imagery.
"""
import argparse
import collections
import concurrent.futures as cf
import hashlib
import io
import json
import pathlib
import re
import sys
import urllib.request
import zipfile

from PIL import Image, ImageFilter, ImageStat

API = "https://wger.de/api/v2"
UA = "FitRegimen-asset-sync/1.0 (development tooling)"
REPO_RAW = "https://raw.githubusercontent.com/wger-project/wger/master/wger/core/static/images/muscles"
BACKUP_VERSION = 11         # BackupWriter.VERSION; v10 added muscleGroup, v11 added steps
MIN_MODERN_BACKUP_VERSION = 4
FILE_VERSION, FILE_DATA = "version.txt", "data.json"
MEDIA_PREFIX = "exercise_media/"
METRIC_KINDS = {"WEIGHT_REPS", "REPS", "DURATION", "WEIGHT_DURATION", "DISTANCE_DURATION"}
# /api/v2/license/ ids. ODbL (5) is database rights, not an image licence.
ALLOWED_LICENSES = {1: "CC BY-SA 3.0", 2: "CC BY-SA 4.0", 3: "CC0 1.0", 4: "CC BY 4.0"}
DURATION_CATEGORIES = {"Cardio"}
EN_LANGUAGE_ID = 2


def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return json.load(urllib.request.urlopen(req, timeout=60))


def get_all(resource):
    out, offset = [], 0
    while True:
        page = get_json(f"{API}/{resource}/?limit=100&offset={offset}")
        out += page["results"]
        if not page.get("next"):
            return out
        offset += 100


def get_bytes(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return urllib.request.urlopen(req, timeout=60).read()


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") or "exercise"


def _key(name):
    """Image identity for review files: name only, folder and extension ignored."""
    return pathlib.Path(str(name)).stem


def english_name(info):
    translations = info.get("translations") or []
    for t in translations:
        if t.get("language") == EN_LANGUAGE_ID:
            return t["name"]
    return translations[0]["name"] if translations else f"wger-{info['id']}"


def classify(path):
    """Split scraped CC imagery into usable line art vs photos vs broken files."""
    im = Image.open(path).convert("RGB")
    gray = im.convert("L")
    edges = gray.filter(ImageFilter.FIND_EDGES)
    stats = {
        "std": ImageStat.Stat(gray).stddev[0],
        "sat": ImageStat.Stat(im.convert("HSV").split()[1]).mean[0],
        "edge": sum(1 for p in edges.getdata() if p > 60) / (edges.width * edges.height),
        "uniq": len(im.getcolors(300000) or []),
        "long_edge": max(im.size),
    }
    if stats["std"] < 12:
        return "broken", stats
    if stats["sat"] > 45 and stats["uniq"] > 4000 and stats["edge"] > 0.05:
        return "photo", stats
    if stats["long_edge"] < 170:
        return "tiny", stats
    return "line", stats


def cmd_sync(args):
    stage = pathlib.Path(args.stage)
    (stage / "images").mkdir(parents=True, exist_ok=True)

    images = get_all("exerciseimage")
    infos = {i["id"]: i for i in get_all("exerciseinfo")}
    taxonomy = {
        "categories": get_all("exercisecategory"),
        "equipment": get_all("equipment"),
        "muscles": get_all("muscle"),
    }
    print(f"{len(images)} images, {len(infos)} exercises", file=sys.stderr)

    picked, skipped = {}, collections.Counter()
    for img in sorted(images, key=lambda x: (not x["is_main"], x["id"])):
        if img.get("license") not in ALLOWED_LICENSES:
            skipped["unknown-licence"] += 1
            continue
        if img.get("is_ai_generated"):
            skipped["ai-generated"] += 1
            continue
        info = infos.get(img["exercise"])
        if info is None:
            skipped["no-exercise"] += 1
            continue
        frames = picked.setdefault(img["exercise"], [])
        if len(frames) >= args.frames:
            skipped["over-frame-cap"] += 1
            continue
        frames.append(img)
    print(f"{len(picked)} exercises usable, {sum(len(v) for v in picked.values())} images, "
          f"skipped {dict(skipped)}", file=sys.stderr)

    def one(item):
        base, imgs = item
        info = infos[base]
        name = english_name(info)
        rows = []
        for img in imgs:
            dest = stage / "images" / f"{slug(name)}-{img['id']}.webp"
            try:
                if dest.exists():
                    source_hash = "(cached)"
                else:
                    thumbs = img.get("thumbnails") or {}
                    url = (thumbs.get(args.size) or thumbs.get("medium")
                           or thumbs.get("small") or img["image"])
                    raw = get_bytes(url)
                    im = Image.open(io.BytesIO(raw))
                    im.thumbnail((args.long_edge, args.long_edge), Image.LANCZOS)
                    if im.mode not in ("RGB", "RGBA"):
                        im = im.convert("RGBA")
                    im.save(dest, "WEBP", quality=args.webp_quality, method=6)
                    source_hash = hashlib.sha256(raw).hexdigest()[:16]
            except Exception as exc:
                print(f"  skip image {img['id']}: {type(exc).__name__} {exc}", file=sys.stderr)
                continue
            rows.append({
                "file": f"images/{dest.name}",
                "wger_exercise_id": base,
                "wger_uuid": info["uuid"],
                "name": name,
                "category": (info.get("category") or {}).get("name"),
                "muscles_primary": [m["name_en"] or m["name"] for m in info.get("muscles", [])
                                    if (m.get("name_en") or m.get("name"))],
                "muscles_secondary": [m["name_en"] or m["name"] for m in info.get("muscles_secondary", [])
                                      if (m.get("name_en") or m.get("name"))],
                "equipment": [e["name"] for e in info.get("equipment", [])],
                "image_id": img["id"],
                "source_url": img["image"],
                "license": ALLOWED_LICENSES[img["license"]],
                "license_author": img.get("license_author") or "",
                "is_main": bool(img["is_main"]),
                "source_sha256_16": source_hash,
            })
        return rows

    rows = []
    with cf.ThreadPoolExecutor(max_workers=args.workers) as pool:
        for n, batch in enumerate(pool.map(one, picked.items()), 1):
            rows.extend(batch)
            if n % 50 == 0:
                print(f"  {n}/{len(picked)}", file=sys.stderr)

    rows.sort(key=lambda r: (r["name"].lower(), not r["is_main"], r["image_id"]))
    buckets = collections.defaultdict(list)
    for r in rows:
        buckets[classify(stage / r["file"])[0]].append(r["file"])
    (stage / "manifest.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False))
    (stage / "quality.json").write_text(json.dumps(buckets, indent=1))
    (stage / "taxonomy.json").write_text(json.dumps(taxonomy, indent=1, ensure_ascii=False))
    total = sum((stage / r["file"]).stat().st_size for r in rows)
    counts = {k: len(v) for k, v in buckets.items()}
    print(f"staged {len(rows)} images, {total/1048576:.1f} MB -> {stage}\nclassified: {counts}",
          file=sys.stderr)


def cmd_build(args):
    stage = pathlib.Path(args.stage)
    out = pathlib.Path(args.out)
    manifest = json.loads((stage / "manifest.json").read_text())
    quality = json.loads((stage / "quality.json").read_text())
    taxonomy = json.loads((stage / "taxonomy.json").read_text())

    drop = set(quality.get("broken", [])) | set(quality.get("photo", [])) | set(quality.get("tiny", []))
    # A pixel filter cannot read a watermark, so the visual review lives in a file
    # instead of a threshold. Entries match on wger image id when the review carries one:
    # stage file names embed the slug and the image id, so they change whenever the
    # naming scheme or the upload changes, while the image id does not.
    reviewed = 0
    if args.rejects:
        rejects = json.loads(pathlib.Path(args.rejects).read_text())
        rows = rejects.get("rejected", [])
        wanted_ids = {x["image_id"] for x in rows if isinstance(x, dict) and x.get("image_id")}
        wanted = {_key(x.get("file") or x) for x in rows if not (isinstance(x, dict) and x.get("image_id"))}
        reviewed = len(wanted_ids) + len(wanted)
        extra = {r["file"] for r in manifest
                 if r["image_id"] in wanted_ids or _key(r["file"]) in wanted}
        unused = (wanted_ids | wanted) - (
            {r["image_id"] for r in manifest if r["file"] in extra}
            | {_key(r["file"]) for r in manifest if r["file"] in extra})
        if unused:
            print(f"WARNING: {len(unused)} reviewed images not in this stage: "
                  f"{sorted(unused)[:5]}{'...' if len(unused) > 5 else ''}", file=sys.stderr)
        drop |= extra
    kept = [r for r in manifest if r["file"] not in drop]
    if not kept:
        raise SystemExit("nothing left after quality filtering")
    print(f"{len(kept)} of {len(manifest)} images kept "
          f"(dropped {len(drop)}: broken {len(quality.get('broken', []))}, "
          f"photo {len(quality.get('photo', []))}, tiny {len(quality.get('tiny', []))}, "
          f"reviewed {reviewed})",
          file=sys.stderr)

    grouped = collections.OrderedDict()
    for row in sorted(kept, key=lambda r: ((r["category"] or "zzz"), r["name"].lower(),
                                           not r["is_main"], r["image_id"])):
        grouped.setdefault(row["wger_uuid"], []).append(row)

    catalog = []
    for uuid, frames in grouped.items():
        row = frames[0]
        bits = []
        if row["muscles_primary"]:
            bits.append("Primary: " + ", ".join(row["muscles_primary"]))
        if row["muscles_secondary"]:
            bits.append("Secondary: " + ", ".join(row["muscles_secondary"]))
        if row["equipment"] and row["equipment"] != ["none (bodyweight exercise)"]:
            bits.append("Equipment: " + ", ".join(row["equipment"]))
        bits.append(f"wger #{row['wger_exercise_id']}")
        # wger stores extra angles, not sequential steps, so frames carry no caption:
        # inventing "step 2" text here would be fabricated coaching advice.
        steps = [{
            "position": index,
            "caption": None,
            "imageArchivePath": MEDIA_PREFIX + pathlib.Path(frame["file"]).name,
        } for index, frame in enumerate(frames[1:], start=2)]
        catalog.append({
            "uuid": uuid,
            "name": row["name"],
            "metricKind": "DURATION" if row["category"] in DURATION_CATEGORIES else "REPS",
            "description": " · ".join(bits),
            "hidden": False,
            "muscleGroup": row["category"],
            "imageArchivePath": MEDIA_PREFIX + pathlib.Path(row["file"]).name,
            "steps": steps,
        })

    out.mkdir(parents=True, exist_ok=True)
    ftb = pathlib.Path(args.archive)
    ftb.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(ftb, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr(FILE_VERSION, str(BACKUP_VERSION))
        z.writestr(FILE_DATA, json.dumps(
            {"intervalSets": [], "workoutTypes": [], "exerciseCatalog": catalog},
            ensure_ascii=False, separators=(",", ":")))
        for entry in catalog:
            archive_paths = [entry["imageArchivePath"]] + [
                step["imageArchivePath"] for step in entry["steps"] if step["imageArchivePath"]
            ]
            for archive_path in archive_paths:
                src = stage / "images" / pathlib.Path(archive_path).name
                if not src.exists():
                    raise SystemExit(f"missing staged image {src}")
                z.write(src, archive_path)

    write_attribution(out / "ATTRIBUTION.md", catalog, kept, taxonomy)
    fetch_muscles(out / "muscles", taxonomy["muscles"])
    print(f"wrote {ftb} ({ftb.stat().st_size/1048576:.2f} MB, {len(catalog)} exercises)",
          file=sys.stderr)


def write_attribution(path, catalog, rows, taxonomy):
    licences = sorted({r["license"] for r in rows})
    missing_author = sum(1 for r in rows if not r["license_author"])
    lines = [
        "# Exercise catalog asset attribution",
        "",
        "Generated by `scripts/wger_assets.py build`. Each row is one image inside",
        "`exercise-catalog.ftb`, with the licence the wger API reports for that image.",
        "",
        "| Exercise | wger id | Licence | Author | Source |",
        "| --- | --- | --- | --- | --- |",
    ]
    # One line per image, not per exercise: a CC BY-SA credit owed for an extra frame is
    # still owed when that frame ships as an instruction step.
    for r in sorted(rows, key=lambda r: (r["name"].lower(), not r["is_main"], r["image_id"])):
        name = r["name"].replace("|", "\\|")  # "Push-Ups | Decline" would split the row
        lines.append(f"| {name} | {r['wger_exercise_id']} | {r['license']} | "
                     f"{r['license_author'] or 'not recorded'} | {r['source_url']} |")
    lines += [
        "",
        f"Licences used: {', '.join(licences)}. {missing_author} images do not record an",
        "author name in wger; attribute those to the wger project (<https://wger.de>) as",
        "the distributing source.",
        "",
        "## Muscle diagrams",
        "",
        "`muscles/` comes from the wger repository at",
        "`wger/core/static/images/muscles/`. That directory ships a `SOURCES` file naming",
        "Wikimedia Commons as the origin, and the Commons records confirm the licence:",
        "",
        "- <https://commons.wikimedia.org/wiki/File:Muscular_system.svg> - **Termininja**,",
        "  CC BY-SA 3.0 (`muscular_system_front.svg`)",
        "- <https://commons.wikimedia.org/wiki/File:Muscular_system-back.svg> - **Termininja**,",
        "  CC BY-SA 3.0 (`muscular_system_back.svg`)",
        "",
        "The per-muscle overlays are wger's derivatives of those two figures and share",
        "CC BY-SA 3.0. They are artwork, not AGPL source code.",
        "",
        "| Muscle | Body side | File |",
        "| --- | --- | --- |",
    ]
    for m in taxonomy["muscles"]:
        side = "front" if m["is_front"] else "back"
        lines.append(f"| {m['name_en'] or m['name']} ({m['name']}) | {side} | "
                     f"`muscles/muscle-{m['id']}-main.svg` |")
    path.write_text("\n".join(lines) + "\n")


def fetch_muscles(dest, muscles):
    dest.mkdir(parents=True, exist_ok=True)
    for m in muscles:
        for kind, folder in (("main", "main"), ("secondary", "secondary")):
            url = f"{REPO_RAW}/{folder}/muscle-{m['id']}.svg"
            try:
                body = get_bytes(url)
            except Exception as exc:
                print(f"  muscle {m['id']} {kind}: {type(exc).__name__}", file=sys.stderr)
                continue
            if body.lstrip().startswith(b"<") and b"svg" in body[:400].lower():
                (dest / f"muscle-{m['id']}-{kind}.svg").write_bytes(body)
            else:
                print(f"  muscle {m['id']} {kind}: response is not svg", file=sys.stderr)
    for name in ("muscular_system_front.svg", "muscular_system_back.svg"):
        try:
            (dest / name).write_bytes(get_bytes(f"{REPO_RAW}/{name}"))
        except Exception as exc:
            print(f"  body map {name}: {type(exc).__name__}", file=sys.stderr)
    (dest.parent / "muscles.json").write_text(json.dumps(
        [{"id": m["id"], "name": m["name"], "name_en": m["name_en"], "is_front": m["is_front"]}
         for m in muscles], indent=1, ensure_ascii=False))


def is_safe_archive_path(path):
    if not path.strip() or "\x00" in path or "\\" in path or path.startswith("/"):
        return False
    return all(seg not in ("", ".", "..") for seg in path.split("/"))


def cmd_validate(args):
    archive = pathlib.Path(args.archive)
    z = zipfile.ZipFile(archive)
    names = z.namelist()
    errors = []

    if {n for n in names if names.count(n) > 1}:
        errors.append("duplicate zip entries")
    errors += [f"unsafe entry path: {n}" for n in names if not is_safe_archive_path(n)]
    if names.count(FILE_VERSION) != 1:
        errors.append(f"expected exactly one {FILE_VERSION}")
    if names.count(FILE_DATA) != 1:
        errors.append(f"expected exactly one {FILE_DATA}")

    version = z.read(FILE_VERSION).decode().strip()
    if not version.isdigit() or not (MIN_MODERN_BACKUP_VERSION <= int(version) <= BACKUP_VERSION):
        errors.append(f"version {version!r} outside {MIN_MODERN_BACKUP_VERSION}..{BACKUP_VERSION}")

    data = json.loads(z.read(FILE_DATA))
    for required in ("intervalSets", "workoutTypes"):
        if required not in data:
            errors.append(f"data.json lacks required key {required}")

    catalog = data.get("exerciseCatalog", [])
    uuids = [e.get("uuid", "").strip() for e in catalog]
    if not all(uuids) or len(set(uuids)) != len(uuids):
        errors.append("catalog uuids are missing or duplicated")

    referenced = 0
    for e in catalog:
        label = e.get("uuid", "?")
        if not (e.get("name") or "").strip():
            errors.append(f"{label}: blank name")
        if (e.get("metricKind") or "").strip().upper() not in METRIC_KINDS:
            errors.append(f"{label}: unknown metricKind {e.get('metricKind')!r}")
        for field in ("met", "secondsPerRep"):
            value = e.get(field)
            if value is not None and not isinstance(value, (int, float)):
                errors.append(f"{label}: {field} is not numeric")
        if len(e.get("muscleGroup") or "") > 40:
            errors.append(f"{label}: muscle group longer than 40 characters")
        steps = e.get("steps") or []
        if len(steps) > 12:
            errors.append(f"{label}: {len(steps)} steps exceeds the app limit of 12")
        for step in steps:
            step_path = step.get("imageArchivePath")
            if not step_path:
                continue
            referenced += 1
            if not is_safe_archive_path(step_path) or not step_path.startswith(MEDIA_PREFIX):
                errors.append(f"{label}: unsafe step media path {step_path!r}")
            elif step_path not in names:
                errors.append(f"{label}: step media entry missing from zip: {step_path}")
        archive_path = e.get("imageArchivePath")
        if archive_path:
            referenced += 1
            if not is_safe_archive_path(archive_path) or not archive_path.startswith(MEDIA_PREFIX):
                errors.append(f"{label}: unsafe media path {archive_path!r}")
            elif archive_path not in names:
                errors.append(f"{label}: media entry missing from zip: {archive_path}")

    undecodable = []
    for n in (x for x in names if x.startswith(MEDIA_PREFIX)):
        try:
            Image.open(io.BytesIO(z.read(n))).verify()
        except Exception as exc:
            undecodable.append(f"{n}: {exc}")
    errors += undecodable

    kinds = collections.Counter(e["metricKind"] for e in catalog)
    print(f"entries {len(names)} | exercises {len(catalog)} | media {referenced} referenced, "
          f"{len(names) - 2} stored | {archive.stat().st_size/1048576:.2f} MB")
    print(f"metricKind: {dict(kinds)}")
    if errors:
        print(f"FAIL ({len(errors)}):", file=sys.stderr)
        for err in errors[:25]:
            print("  -", err, file=sys.stderr)
        return 1
    print("OK: satisfies validateModernBackupManifest + validateExerciseCatalog")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="command", required=True)

    s = sub.add_parser("sync", help="download and classify wger imagery")
    s.add_argument("--stage", default="/tmp/wger-stage")
    s.add_argument("--size", choices=["small", "medium"], default="medium")
    s.add_argument("--long-edge", type=int, default=400)
    s.add_argument("--webp-quality", type=int, default=82)
    s.add_argument("--workers", type=int, default=4)
    s.add_argument("--frames", type=int, default=3,
                   help="max images to keep per exercise; extras become instruction steps")
    s.set_defaults(func=cmd_sync)

    b = sub.add_parser("build", help="write exercise-catalog.ftb + attribution + muscle svgs")
    b.add_argument("--stage", default="/tmp/wger-stage")
    b.add_argument("--out", default="doc/catalog")
    b.add_argument("--archive", default="app/src/main/assets/exercise-catalog.ftb",
                   help="where to write the .ftb; the app seeds it from assets on first run")
    b.add_argument("--rejects", help="JSON {rejected:[{file,reason}]} from visual review")
    b.set_defaults(func=cmd_build)

    v = sub.add_parser("validate", help="check a .ftb against the app's import rules")
    v.add_argument("archive")
    v.set_defaults(func=cmd_validate)

    args = ap.parse_args()
    sys.exit(args.func(args) or 0)


if __name__ == "__main__":
    main()
