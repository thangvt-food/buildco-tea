/* Added in FitRegimen. Licensed under GPLv3 or later. */
package de.tadris.fitness.data.backup

import de.tadris.fitness.data.MuscleGroup
import de.tadris.fitness.data.backup.model.DataContainer
import de.tadris.fitness.data.backup.model.ExerciseStepExport
import java.util.zip.ZipInputStream
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Runs the shipped catalog asset through the same validation the restore path uses.
 * A catalog that fails here would leave every fresh install with an empty exercise
 * picker, and the failure would only show up on a device.
 */
class BundledCatalogTest {

    private val entries: Map<String, ByteArray> by lazy {
        val source = javaClass.getResourceAsStream("/exercise-catalog.ftb")
            ?: error("app/src/main/assets/exercise-catalog.ftb is missing from test resources")
        val result = mutableMapOf<String, ByteArray>()
        ZipInputStream(source).use { zip ->
            var entry = zip.nextEntry
            while (entry != null) {
                result[entry.name] = zip.readBytes()
                zip.closeEntry()
                entry = zip.nextEntry
            }
        }
        result
    }

    private val container: DataContainer by lazy {
        backupJsonMapper().readValue(entries.getValue("data.json"), DataContainer::class.java)
    }

    @Test
    fun `bundled catalog satisfies the import rules`() {
        val version = entries.getValue("version.txt").toString(Charsets.UTF_8).trim()
        assertEquals(BackupWriter.VERSION, version.toInt())
        validateModernBackupManifest(entries.keys.toList(), version)
        validateExerciseCatalog(container.exerciseCatalog, entries.keys.toSet())
    }

    @Test
    fun `every bundled exercise has its own illustration and a known muscle group`() {
        val catalog = container.exerciseCatalog
        val storedMedia = entries.keys.count { it.startsWith("exercise_media/") }
        // A floor, not an exact count: regenerating the catalog must not break the build,
        // but losing most of it silently must.
        assertTrue("catalog dropped to ${catalog.size} exercises", catalog.size >= MIN_EXERCISES)
        assertEquals("every stored image must be referenced", storedMedia,
            (catalog.flatMap { export ->
                listOfNotNull(export.imageArchivePath) +
                    export.steps.mapNotNull(ExerciseStepExport::imageArchivePath)
            }.distinct().size))
        assertTrue("every exercise needs a muscle group the picker can label",
            catalog.all { MuscleGroup.findByValue(it.muscleGroup) != null })
    }

    @Test
    fun `seeding the bundle cannot silently replace user data`() {
        // The seeder imports with replace = false, but a bundle carrying live workout
        // types or interval sets would still add them to every install.
        assertTrue(container.workoutTypes.isEmpty())
        assertTrue(container.intervalSets.isEmpty())
    }

    private companion object {
        const val MIN_EXERCISES = 150
    }
}
