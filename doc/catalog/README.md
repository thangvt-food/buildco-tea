# Bundled exercise catalog (wger)

172 exercise entries with one illustration each, plus front and back muscle
diagrams. All of it comes from the [wger](https://wger.de) open dataset, whose
API reports a Creative Commons licence per image. See [ATTRIBUTION.md](ATTRIBUTION.md)
and the [NOTICE](../../NOTICE.md) entry.

## Import into the app

`exercise-catalog.ftb` is an ordinary full backup, so it uses the existing
restore path - no new import code. Copy it to the phone and open
**Settings → Backup → Restore**, or import it through the file picker.

Restore writes each image into app-private storage
(`exercise_images/restored/…`) and stores the relative path on the exercise, which
is the only layout [`exerciseImageFile()`](../../app/src/main/java/de/tadris/fitness/ui/programs/ProgramFormat.kt)
accepts. Re-importing is safe: an exercise with the same UUID is enriched rather
than duplicated, and a user-set image is never overwritten by the bundled one.

The file declares backup format **v10**, so it needs the build that added
`Exercise.muscleGroup`. Older installs reject it outright rather than importing a
catalog whose groups would be dropped.

After import, the picker shows a muscle-group chip row above the list and each
card names its group next to the metric label.

## Regenerate

```bash
./scripts/wger_assets.py sync  --stage /tmp/wger-stage   # download + classify
./scripts/wger_assets.py build --stage /tmp/wger-stage --out doc/catalog \
    --rejects doc/catalog/image-review.json              # apply the visual review
./scripts/wger_assets.py validate doc/catalog/exercise-catalog.ftb
```

`sync` needs network access and Pillow. It drops images the wger API flags as
AI-generated, and buckets the rest as `line`, `photo`, `broken` or `tiny`.
`build` drops `broken`, `tiny` and `photo`, then anything named in `--rejects`.

**The pixel buckets are a first pass, not a gate.** `classify()` reads colour
statistics, so it misses a photograph of a person shot against a white or grey
studio wall: no saturation, few edges, mostly blank canvas. 37 images it called
`line` were photographs, found only by looking. Do not rebuild without `--rejects`.

## Visual review

[image-review.json](image-review.json) lists only the images the review removed,
one entry each with the text or mark that got it rejected, in `reason`, and the
raw reviewer category in `signal`:

- `watermark` (29) - credit text, URL, handle, or a copyright line baked into the
  picture. Checked by eye at full crop: `triceps-stretch-left-1230` carries
  `© Healthwise, Incorporated`, and `single-arm-plank-to-row-1022` has a caption
  bar reading `Single Kettlebell Workout` over a video still.
- `textbook` (9) - coloured multi-panel anatomy plates that read as lifted figures.
- `brand` (4) - a real product photo showing a legible manufacturer mark;
  `pendular-hack-1521` has `AKON` on the plates and repeated on the frame.

**Photographs are kept.** 37 reviewed images are photographs rather than line
drawings but carry no third-party mark, so they are licensed and credited like the
rest; they are listed in `kept_despite_photograph` and shipped. This is a deliberate
deviation from [DESIGN_SYSTEM.md](../../DESIGN_SYSTEM.md), which asks for one visual
style and no photography on data screens: the catalog trades style purity for
coverage, because rejecting them leaves Calves at 2 and Cardio at 4 exercises.
A screen that shows catalog art should therefore expect mixed line drawing and
photography, not assume one style.

Another 34 photographs sit unused in the stage: `classify()` caught those outright,
and none of them went through the visual review, so adding them means reviewing them
first.

The 33 Everkinetic images are absent from the file: one canonical line-art series
with a recorded author, trusted without re-review.

## Known limits

- **172 of 290 wger exercises with images survive.** wger has 402 images over 290
  exercises; 46 are AI-generated, 44 fail the integrity or size filter, and the
  visual review rejected 42 for third-party marks (2 flags were refuted and kept).
- **Calves (2) and Cardio (5) are too thin to be useful.** The chip row works, but
  those groups look empty until another source is added.
- **Mixed drawing styles in one list.** See the note above; a future pass could
  replace the 37 photographs if a line-art source with wider coverage appears.
- **50 images record no author name** in wger, so they are attributed to the
  wger project as the distributing source.
- **Muscle groups are one coarse value.** `muscleGroup` carries the wger category
  (Abs, Arms, Back, Calves, Cardio, Chest, Legs, Shoulders). The finer per-muscle
  list from wger stays in `description`, because the column is a single group and
  the schema has no many-to-many exercise/muscle table.
- **The muscle SVGs are overlays.** `muscle-N-main.svg` draws one highlighted
  muscle over the `muscular_system_*.svg` figure; nothing in the app renders SVG
  yet, although `com.caverock:androidsvg` is already a dependency. Two things to
  know before adding it: none of these files declare a `viewBox`, and the
  `layer1` translate differs between the front, back and overlay families, so the
  three groups misalign by ~7 units unless each is rendered through an explicit
  `SVG.setDocumentViewBox`. androidsvg 1.4 also has no `StaticAndroidStream`;
  use `SVG.getFromAsset` with `renderToCanvas`.
