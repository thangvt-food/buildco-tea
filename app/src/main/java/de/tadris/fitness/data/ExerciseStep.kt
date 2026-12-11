/*
 * Added in FitRegimen. Licensed under GPLv3 or later.
 */
package de.tadris.fitness.data

import androidx.room.Embedded
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey
import androidx.room.Relation
import com.fasterxml.jackson.annotation.JsonIgnoreProperties

/**
 * One frame of an exercise's instruction sequence. Ordered by [position] within its
 * [Exercise], with an optional [caption] describing what happens in that frame.
 *
 * [imagePath] follows the same rule as [Exercise.imagePath]: a relative path inside
 * app-private storage, resolved by
 * [de.tadris.fitness.ui.programs.exerciseImageFile]. Keeping it relative is what lets a
 * catalog archive carry step images through the ordinary restore path.
 */
@Entity(
    tableName = "exercise_step",
    foreignKeys = [
        ForeignKey(
            entity = Exercise::class,
            parentColumns = ["id"],
            childColumns = ["exerciseId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index("exerciseId")],
)
@JsonIgnoreProperties(ignoreUnknown = true)
data class ExerciseStep(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val exerciseId: Long,
    val position: Int,
    val caption: String? = null,
    val imagePath: String? = null,
)

/**
 * An exercise together with its instruction frames, for screens that would otherwise
 * issue one query per row. Room orders the steps by the DAO's own query, not by
 * [ExerciseStep.position], so callers must sort.
 */
data class ExerciseWithSteps(
    @Embedded val exercise: Exercise,
    @Relation(parentColumn = "id", entityColumn = "exerciseId")
    val steps: List<ExerciseStep> = emptyList(),
) {
    val orderedSteps: List<ExerciseStep> get() = steps.sortedBy { it.position }
}
