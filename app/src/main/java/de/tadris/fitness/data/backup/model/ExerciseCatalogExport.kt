/*
 * Copyright (c) 2026 Jannis Scheibe <jannis@tadris.de>
 *
 * This file is part of FitoTrack and is licensed under GPLv3 or later.
 */
package de.tadris.fitness.data.backup.model

import com.fasterxml.jackson.annotation.JsonIgnoreProperties
import de.tadris.fitness.data.Exercise
import de.tadris.fitness.data.ExerciseStep
import de.tadris.fitness.data.MetricKind

/**
 * One instruction frame of a catalog exercise.
 *
 * Added in backup format v11. [imageArchivePath] addresses a ZIP entry the same way
 * [ExerciseCatalogExport.imageArchivePath] does, so step art travels through the existing
 * media materialisation instead of a second file pipeline.
 */
@JsonIgnoreProperties(ignoreUnknown = true)
data class ExerciseStepExport(
    val position: Int = 0,
    val caption: String? = null,
    val imageArchivePath: String? = null,
)

/**
 * Full-backup-only representation of a catalog exercise.
 *
 * [imageArchivePath] addresses binary data inside the backup ZIP. The local private
 * path is deliberately not serialized, so standalone program JSON and full backups
 * never expose an app-private filesystem layout.
 */
@JsonIgnoreProperties(ignoreUnknown = true)
data class ExerciseCatalogExport(
    val uuid: String = "",
    val name: String = "",
    val metricKind: String = MetricKind.REPS.name,
    val workoutTypeId: String? = null,
    val description: String? = null,
    val tips: String? = null,
    val videoUrl: String? = null,
    val hidden: Boolean = false,
    val met: Double? = null,
    val secondsPerRep: Double? = null,
    val imageArchivePath: String? = null,
    /** Added in backup format v10. See [de.tadris.fitness.data.MuscleGroup]. */
    val muscleGroup: String? = null,
    /** Added in backup format v11. Ordered instruction frames, may be empty. */
    val steps: List<ExerciseStepExport> = emptyList(),
)

fun Exercise.toCatalogBackupExport(
    imageArchivePath: String? = null,
    steps: List<ExerciseStepExport> = emptyList(),
) = ExerciseCatalogExport(
    uuid = uuid,
    name = name,
    metricKind = metricKind.name,
    workoutTypeId = workoutTypeId,
    description = description,
    tips = tips,
    videoUrl = videoUrl,
    hidden = hidden,
    met = met,
    secondsPerRep = secondsPerRep,
    imageArchivePath = imageArchivePath,
    muscleGroup = muscleGroup,
    steps = steps,
)

fun ExerciseStep.toExport(imageArchivePath: String?) = ExerciseStepExport(
    position = position,
    caption = caption,
    imageArchivePath = imageArchivePath,
)

/**
 * Step rows for [exerciseId]. [localPathByArchive] maps an archive entry to the app-private
 * path written during media materialisation, so a step never stores a ZIP path.
 */
fun ExerciseCatalogExport.stepEntities(
    exerciseId: Long,
    localPathByArchive: Map<String, String>,
): List<ExerciseStep> = steps
    .sortedBy { it.position }
    .mapIndexed { index, step ->
        ExerciseStep(
            exerciseId = exerciseId,
            position = if (step.position > 0) step.position else index + 1,
            caption = step.caption?.trim()?.takeIf(String::isNotEmpty),
            imagePath = step.imageArchivePath?.let { archivePath ->
                localPathByArchive[archivePath]
                    ?: error("Exercise media was not materialized: $archivePath")
            },
        )
    }

fun ExerciseCatalogExport.toEntity(imagePath: String? = null) = Exercise(
    uuid = uuid.trim(),
    name = name.trim(),
    metricKind = MetricKind.valueOf(metricKind.trim().uppercase()),
    workoutTypeId = workoutTypeId?.trim()?.takeIf(String::isNotEmpty),
    description = description?.trim()?.takeIf(String::isNotEmpty),
    tips = tips?.trim()?.takeIf(String::isNotEmpty),
    videoUrl = videoUrl?.trim()?.takeIf(String::isNotEmpty),
    imagePath = imagePath,
    hidden = hidden,
    met = met,
    secondsPerRep = secondsPerRep,
    muscleGroup = muscleGroup?.trim()?.takeIf(String::isNotEmpty),
)
