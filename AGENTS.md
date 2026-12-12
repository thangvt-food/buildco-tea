# Agent instructions

## Never build or test on the local machine

Do not run Gradle here — no `./gradlew`, no `assembleDebug`, no `testDebugUnitTest`, no
`clean`. Do not install an Android SDK, JDK, or `local.properties` for local builds either.

All compilation and JVM tests run in GitHub Actions. This is the user's working machine;
it has 4 CPUs and a full build occupies it for 5-15 minutes.

### How to verify a change

1. Commit and push to `master`.
2. Watch the run. Resolve it **by commit sha**, not by "the newest run": run creation lags
   the push by several seconds, so `per_page=1` right after a push returns the previous
   commit's run, which is usually already `completed` - a wait loop then exits instantly and
   reports success for a commit that never built.

   ```bash
   RID=$(gh api "repos/thangvt-food/buildco-tea/actions/runs?branch=master&per_page=10" \
     --jq ".workflow_runs[] | select(.head_sha==\"$(git rev-parse HEAD)\") | .id" | head -1)
   until [ "$(gh api repos/thangvt-food/buildco-tea/actions/runs/$RID --jq .status)" = completed ]; do sleep 30; done
   gh api repos/thangvt-food/buildco-tea/actions/runs/$RID --jq '.conclusion'
   ```

   Artifact names carry the sha (`BuildCoTea-debug-<full-sha>`), so list
   `/actions/runs/$RID/artifacts` rather than guessing it from a short sha.

3. Get the APK from the run's artifacts rather than building it:

   ```bash
   gh run download <run-id> --name "BuildCoTea-debug-<full-sha>"
   ```

   The **debug** artifact is the installable one. The release artifact is
   `BuildCoTea-release-unsigned-<sha>`, and Android refuses to install an unsigned APK, so
   it is for inspection only until a signing config exists.

`.github/workflows/android.yml` is the authoritative recipe: temurin JDK 21,
`sdkmanager 'platforms;android-37.0' 'build-tools;36.0.0'`, then
`./gradlew --no-daemon --stacktrace testDebugUnitTest` and `assembleDebug assembleRelease`.

### What may run locally

Read-only inspection and the Python tooling are fine:

- `python3 scripts/wger_assets.py sync|build|validate` — regenerates the exercise catalog
- `git`, `gh`, `unzip -l`, `aapt2 dump` on an APK that CI produced

### Known CI-vs-local difference

`RoundingTest` asserts a `.` decimal separator. It passes on CI runners (`en_US`) and fails
on a machine whose locale uses a comma, such as `vi`. That is a locale-dependent test, not a
regression — do not "fix" a red CI run by changing number formatting, and do not conclude a
change is broken because this test failed locally.

## Other standing constraints

- Do not copy assets out of third-party APKs. Catalog art comes from wger, with the licence
  the API reports per image, recorded in `doc/catalog/ATTRIBUTION.md`.
- `doc/catalog/image-review.json` is required input for `build --rejects`. A pixel filter
  cannot read a watermark, so the visual review is data, not a threshold.
- Do not commit or push without being asked.
