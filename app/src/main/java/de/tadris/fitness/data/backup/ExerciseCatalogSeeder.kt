/*
 * Added in FitRegimen. Licensed under GPLv3 or later.
 */
package de.tadris.fitness.data.backup

import android.content.Context
import android.net.Uri
import android.util.Log
import java.io.File
import java.security.MessageDigest

/**
 * Imports the exercise catalog bundled in [ASSET_NAME] so a fresh install already has
 * illustrated exercises. Nobody has to find a file, and nobody has to know that a
 * catalog exists.
 *
 * It rides the ordinary restore path rather than getting its own importer: the asset is
 * copied to the cache and handed to [BackupReader] with `replace = false`, which is the
 * same code a user-triggered import runs. That keeps the app-private image layout that
 * [de.tadris.fitness.ui.programs.exerciseImageFile] requires, and it means a bundled
 * catalog can never drift from what the import path accepts.
 *
 * Re-importing is safe by design: rows match on UUID and existing images are kept, so a
 * user who already edited an exercise is not overwritten by the bundle.
 */
object ExerciseCatalogSeeder {

    const val ASSET_NAME = "exercise-catalog.ftb"

    private const val TAG = "CatalogSeeder"
    private const val PREFS = "catalog_seed"
    private const val KEY_SEEDED = "seeded_digest"

    /** Seeds on a background thread so app start never waits for 2 MB of images. */
    fun seedAsync(context: Context) {
        Thread {
            try {
                seed(context)
            } catch (e: Exception) {
                // A missing catalog must not break the app; the picker just stays empty.
                Log.w(TAG, "Bundled catalog was not seeded", e)
            }
        }.start()
    }

    /**
     * Imports the bundled catalog unless this exact build's catalog is already in.
     * Returns true if it imported.
     */
    fun seed(context: Context): Boolean {
        // Hashing the asset instead of trusting a version constant means a regenerated
        // catalog reseeds by itself, with nothing to remember to bump.
        val digest = bundledDigest(context) ?: return false
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        if (prefs.getString(KEY_SEEDED, null) == digest) return false

        val staged = File(context.cacheDir, "seed_$ASSET_NAME")
        context.assets.open(ASSET_NAME).use { source -> staged.outputStream().use(source::copyTo) }
        try {
            BackupReader(context, Uri.fromFile(staged), replace = false) { _, _ -> }.read()
            prefs.edit().putString(KEY_SEEDED, digest).apply()
            return true
        } finally {
            staged.delete()
        }
    }

    /** Null when the app was built without a bundled catalog. */
    private fun bundledDigest(context: Context): String? = runCatching {
        val digest = MessageDigest.getInstance("SHA-256")
        context.assets.open(ASSET_NAME).use { source ->
            val buffer = ByteArray(8192)
            while (true) {
                val read = source.read(buffer)
                if (read < 0) break
                digest.update(buffer, 0, read)
            }
        }
        digest.digest().joinToString("") { "%02x".format(it) }
    }.getOrNull()
}
