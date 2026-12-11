# Bundled exercise catalog (wger)

178 exercise entries carrying 241 illustrations - 54 of them with extra instruction
frames - plus front and back muscle diagrams. All of it comes from the [wger](https://wger.de) open dataset, whose
API reports a Creative Commons licence per image. See [ATTRIBUTION.md](ATTRIBUTION.md)
and the [NOTICE](../../NOTICE.md) entry.

## How it reaches the app

The archive lives at
[`app/src/main/assets/exercise-catalog.ftb`](../../app/src/main/assets/exercise-catalog.ftb),
so it ships inside the APK. On first launch
[`ExerciseCatalogSeeder`](../../app/src/main/java/de/tadris/fitness/data/backup/ExerciseCatalogSeeder.kt)
copies it to the cache and feeds it to the existing restore path with `replace = false` -
no new import code, and nothing for the user to do. A fresh install has illustrated
exercises before the first workout is logged.

The seeder remembers the asset's SHA-256, so it imports once and then skips every launch,
but reseeds automatically after a build that changed the catalog. There is no version
constant to bump.

Restore writes each image into app-private storage
(`exercise_images/restored/…`) and stores the relative path on the exercise, which
is the only layout [`exerciseImageFile()`](../../app/src/main/java/de/tadris/fitness/ui/programs/ProgramFormat.kt)
accepts. Re-importing is safe: an exercise with the same UUID is enriched rather
than duplicated, and a user-set image is never overwritten by the bundled one.

The file declares backup format **v10**, so it needs the build that added
`Exercise.muscleGroup`. Older installs reject it outright rather than importing a
catalog whose groups would be dropped.

Seeding is not the only way in: **Settings → Backup → Restore** still accepts the same
file by hand, which is how a catalog newer than the installed build can be applied.

Once seeded, the picker shows a muscle-group chip row above the list and each
card names its group next to the metric label.

## Regenerate

```bash
./scripts/wger_assets.py sync  --stage /tmp/wger-stage   # download + classify
./scripts/wger_assets.py build --stage /tmp/wger-stage --out doc/catalog \
    --rejects doc/catalog/image-review.json              # apply the visual review
./scripts/wger_assets.py validate app/src/main/assets/exercise-catalog.ftb
```

`build` writes docs to `--out` but the archive to `app/src/main/assets/` (override with
`--archive`), because that is the only place the app can read it from at first launch.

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

- **178 of 290 wger exercises with images survive.** wger has 402 images over 290
  exercises; 46 are AI-generated, the integrity and size filter drops 54, and the
  visual review rejects 50 (42 main images plus 8 extra frames) for a third-party
  mark or photographic content. Two flags were refuted and kept.
- **Only 54 exercises have more than one frame.** wger stores alternate camera
  angles, not a timed sequence, so 124 exercises ship a single illustration and the
  detail sheet numbers frames rather than describing them as steps.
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
