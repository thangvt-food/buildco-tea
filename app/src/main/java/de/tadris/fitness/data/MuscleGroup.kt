/*
 * Copyright (c) 2026 Jannis Scheibe <jannis@tadris.de>
 *
 * This file is part of FitoTrack and is licensed under GPLv3 or later.
 */
package de.tadris.fitness.data

import androidx.annotation.StringRes
import de.tadris.fitness.R

/**
 * The muscle groups the bundled wger catalog uses, in the order the picker shows them.
 *
 * Exercises store [Exercise.muscleGroup] as a plain string rather than an enum value, so
 * catalog rows imported from other sources keep their own grouping instead of being
 * discarded. This list only decides which groups get a translated label and a filter chip.
 */
enum class MuscleGroup(
    val storageValue: String,
    @StringRes val labelRes: Int,
) {
    Abs("Abs", R.string.muscleGroupAbs),
    Arms("Arms", R.string.muscleGroupArms),
    Back("Back", R.string.muscleGroupBack),
    Calves("Calves", R.string.muscleGroupCalves),
    Cardio("Cardio", R.string.muscleGroupCardio),
    Chest("Chest", R.string.muscleGroupChest),
    Legs("Legs", R.string.muscleGroupLegs),
    Shoulders("Shoulders", R.string.muscleGroupShoulders);

    companion object {
        fun findByValue(value: String?): MuscleGroup? =
            entries.firstOrNull { it.storageValue.equals(value?.trim(), ignoreCase = true) }

        /** Known groups first, then any other value the catalog introduced, alphabetically. */
        fun orderIndex(value: String?): Int {
            val known = findByValue(value)
            return if (known == null) entries.size else entries.indexOf(known)
        }
    }
}
