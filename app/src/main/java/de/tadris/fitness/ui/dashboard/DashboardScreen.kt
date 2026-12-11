/*
 * Copyright (c) 2026 Jannis Scheibe <jannis@tadris.de>
 *
 * This file is part of FitoTrack
 *
 * FitoTrack is free software: you can redistribute it and/or modify
 *     it under the terms of the GNU General Public License as published by
 *     the Free Software Foundation, either version 3 of the License, or
 *     (at your option) any later version.
 *
 *     FitoTrack is distributed in the hope that it will be useful,
 *     but WITHOUT ANY WARRANTY; without even the implied warranty of
 *     MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *     GNU General Public License for more details.
 *
 *     You should have received a copy of the GNU General Public License
 *     along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */
package de.tadris.fitness.ui.dashboard

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import de.tadris.fitness.Instance
import de.tadris.fitness.R
import de.tadris.fitness.data.Workout
import de.tadris.fitness.data.WorkoutDao
import de.tadris.fitness.data.WorkoutType
import de.tadris.fitness.ui.components.EmptyState
import de.tadris.fitness.ui.components.MetricCell
import de.tadris.fitness.ui.components.QuickActionTile
import de.tadris.fitness.ui.components.RingProgress
import de.tadris.fitness.ui.components.SectionHeader
import de.tadris.fitness.ui.theme.FitoTrackTheme
import java.time.DayOfWeek
import java.time.Instant
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.time.temporal.TemporalAdjusters
import java.util.Locale

/** Minutes of activity per week recommended for adults (WHO guideline). */
private const val WEEKLY_GOAL_MINUTES = 150

@Composable
fun DashboardScreen(
    workoutDao: WorkoutDao,
    fabExpanded: Boolean = false,
    onFabExpandedChange: (Boolean) -> Unit = {},
    onWorkoutClick: (Workout) -> Unit = {},
    onDeleteWorkout: (Workout) -> Unit = {},
    onRecord: () -> Unit = {},
    onRecordLast: (WorkoutType) -> Unit = {},
    onOpenActiveProgram: (String?) -> Unit = {},
    onEnterWorkout: () -> Unit = {},
    onImport: () -> Unit = {},
    onSettings: () -> Unit = {},
) {
    val workouts by workoutDao.getVisibleWorkoutsFlow().collectAsState(initial = emptyList())
    DashboardScreen(
        workouts = workouts,
        fabExpanded = fabExpanded,
        onFabExpandedChange = onFabExpandedChange,
        onWorkoutClick = onWorkoutClick,
        onDeleteWorkout = onDeleteWorkout,
        onRecord = onRecord,
        onRecordLast = onRecordLast,
        onOpenActiveProgram = onOpenActiveProgram,
        onEnterWorkout = onEnterWorkout,
        onImport = onImport,
        onSettings = onSettings,
    )
}

@Composable
fun DashboardScreen(
    workouts: List<Workout>,
    fabExpanded: Boolean = false,
    onFabExpandedChange: (Boolean) -> Unit = {},
    onWorkoutClick: (Workout) -> Unit = {},
    onDeleteWorkout: (Workout) -> Unit = {},
    onRecord: () -> Unit = {},
    onRecordLast: (WorkoutType) -> Unit = {},
    onOpenActiveProgram: (String?) -> Unit = {},
    onEnterWorkout: () -> Unit = {},
    onImport: () -> Unit = {},
    onSettings: () -> Unit = {},
) {
    val context = LocalContext.current
    var workoutToDelete by remember { mutableStateOf<Workout?>(null) }
    val userPreferences = Instance.getInstance(context).userPreferences
    var showFirstStartDialog by rememberSaveable {
        val isFirstStart = userPreferences.firstStart
        if (isFirstStart) userPreferences.firstStart = false
        mutableStateOf(isFirstStart)
    }

    val lastWorkout = workouts.firstOrNull()
    val lastWorkoutType = remember(lastWorkout) { lastWorkout?.getWorkoutType(context) }
    val lastWorkoutLabel = lastWorkout?.programName ?: lastWorkoutType?.title
    val lastWorkoutIcon = lastWorkout?.getDisplayIconName(context) ?: lastWorkoutType?.icon
    val streak = remember(workouts) { computeStreakDays(workouts) }

    BackHandler(enabled = fabExpanded) { onFabExpandedChange(false) }

    if (showFirstStartDialog) {
        FirstStartDialog(
            onSettings = { showFirstStartDialog = false; onSettings() },
            onDismiss = { showFirstStartDialog = false },
        )
    }

    if (workoutToDelete != null) {
        AlertDialog(
            onDismissRequest = { workoutToDelete = null },
            title = { Text(stringResource(R.string.deleteWorkout)) },
            text = { Text(stringResource(R.string.deleteWorkoutMessage)) },
            confirmButton = {
                TextButton(onClick = {
                    onDeleteWorkout(workoutToDelete!!)
                    workoutToDelete = null
                }) {
                    Text(stringResource(R.string.delete))
                }
            },
            dismissButton = {
                TextButton(onClick = { workoutToDelete = null }) {
                    Text(stringResource(R.string.cancel))
                }
            },
        )
    }

    Box(modifier = Modifier.fillMaxSize()) {
        LazyColumn(
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 104.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.fillMaxSize(),
        ) {
            item(key = "header") {
                DashboardHeader(streakDays = streak, onSettings = onSettings)
            }
            item(key = "hero") {
                WeeklyHeroCard(workouts)
            }
            item(key = "actions") {
                QuickActions(
                    onRecord = onRecord,
                    onPrograms = { onOpenActiveProgram(null) },
                    onAdd = onEnterWorkout,
                    onImport = onImport,
                )
            }
            item(key = "historyHeader") {
                SectionHeader(
                    title = stringResource(R.string.dashboard_history),
                    modifier = Modifier.padding(top = 8.dp),
                )
            }
            if (workouts.isEmpty()) {
                item(key = "empty") {
                    EmptyState(
                        title = stringResource(R.string.dashboard_empty_title),
                        message = stringResource(R.string.dashboard_empty_message),
                        actionLabel = stringResource(R.string.dashboard_empty_action),
                        onAction = onRecord,
                        iconRes = R.drawable.ic_record_24dp,
                    )
                }
            } else {
                items(workouts, key = { it.id }) { workout ->
                    WorkoutListItem(
                        workout = workout,
                        onClick = { onWorkoutClick(workout) },
                        onLongClick = { workoutToDelete = workout },
                    )
                }
            }
        }

        AnimatedVisibility(
            visible = fabExpanded,
            enter = fadeIn(),
            exit = fadeOut(),
            modifier = Modifier
                .matchParentSize()
                .zIndex(1f),
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(MaterialTheme.colorScheme.scrim.copy(alpha = 0.68f))
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = { onFabExpandedChange(false) },
                    ),
            )
        }

        DashboardFab(
            expanded = fabExpanded,
            lastWorkoutType = lastWorkoutType,
            lastWorkoutLabel = lastWorkoutLabel,
            lastWorkoutIcon = lastWorkoutIcon,
            lastWorkoutProgramUuid = lastWorkout?.programUuid,
            onToggle = { onFabExpandedChange(!fabExpanded) },
            onRecord = { onFabExpandedChange(false); onRecord() },
            onRecordLast = { type -> onFabExpandedChange(false); onRecordLast(type) },
            onOpenActiveProgram = { programUuid ->
                onFabExpandedChange(false)
                onOpenActiveProgram(programUuid)
            },
            onEnterWorkout = { onFabExpandedChange(false); onEnterWorkout() },
            onImport = { onFabExpandedChange(false); onImport() },
            modifier = Modifier
                .align(Alignment.BottomEnd)
                .padding(16.dp)
                .zIndex(2f),
        )
    }
}

@Composable
private fun DashboardHeader(streakDays: Int, onSettings: () -> Unit) {
    val greeting = when (LocalTime.now().hour) {
        in 5..11 -> R.string.dashboard_greeting_morning
        in 12..17 -> R.string.dashboard_greeting_afternoon
        else -> R.string.dashboard_greeting_evening
    }
    val dateText = remember {
        val formatter = DateTimeFormatter.ofPattern("EEEE, d MMM", Locale.getDefault())
        LocalDate.now().format(formatter)
            .replaceFirstChar { if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString() }
    }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = stringResource(greeting),
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.primary,
            )
            Text(
                text = dateText,
                style = MaterialTheme.typography.headlineSmall,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
        }
        if (streakDays > 0) {
            Surface(
                shape = CircleShape,
                color = MaterialTheme.colorScheme.secondaryContainer,
            ) {
                Text(
                    text = stringResource(R.string.dashboard_streak, streakDays),
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSecondaryContainer,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                    maxLines = 1,
                )
            }
            Spacer(modifier = Modifier.width(4.dp))
        }
        IconButton(onClick = onSettings) {
            Icon(
                imageVector = Icons.Default.Settings,
                contentDescription = stringResource(R.string.settings),
                tint = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }
}

@Composable
private fun WeeklyHeroCard(workouts: List<Workout>) {
    val context = LocalContext.current
    val instance = Instance.getInstance(context)
    val zone = ZoneId.systemDefault()
    val weekStart = remember {
        LocalDate.now(zone)
            .with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY))
            .atStartOfDay(zone)
            .toInstant()
            .toEpochMilli()
    }
    val weekWorkouts = remember(workouts, weekStart) { workouts.filter { it.start >= weekStart } }
    val minutes = weekWorkouts.sumOf { it.activeDuration } / 60_000
    val distanceText = instance.distanceUnitUtils.getDistance(weekWorkouts.sumOf { it.distance }.toInt())
    val energyText = instance.energyUnitUtils.getEnergy(weekWorkouts.sumOf { it.energy })
    val progress = minutes.toFloat() / WEEKLY_GOAL_MINUTES

    val isDark = MaterialTheme.colorScheme.background.luminance() < 0.5f
    val heroColor = if (isDark) MaterialTheme.colorScheme.surfaceContainerHigh else MaterialTheme.colorScheme.primary
    val heroContent = if (isDark) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onPrimary
    val heroMuted = heroContent.copy(alpha = 0.72f)
    val ringColor = if (isDark) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onPrimary

    Surface(
        shape = MaterialTheme.shapes.large,
        color = heroColor,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = stringResource(R.string.dashboard_this_week).uppercase(Locale.getDefault()),
                        style = MaterialTheme.typography.labelSmall,
                        color = heroMuted,
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Row(verticalAlignment = Alignment.Bottom) {
                        Text(
                            text = minutes.toString(),
                            style = MaterialTheme.typography.displaySmall,
                            fontWeight = FontWeight.ExtraBold,
                            color = heroContent,
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = stringResource(R.string.timeMinuteShort),
                            style = MaterialTheme.typography.titleMedium,
                            color = heroMuted,
                            modifier = Modifier.padding(bottom = 6.dp),
                        )
                    }
                    Text(
                        text = stringResource(R.string.dashboard_active_minutes),
                        style = MaterialTheme.typography.bodySmall,
                        color = heroMuted,
                    )
                }
                RingProgress(
                    progress = progress,
                    modifier = Modifier.size(92.dp),
                    color = ringColor,
                    trackColor = heroMuted.copy(alpha = 0.28f),
                    strokeWidth = 9.dp,
                ) {
                    Text(
                        text = "${(progress * 100).toInt().coerceAtMost(999)}%",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = heroContent,
                    )
                }
            }
            Spacer(modifier = Modifier.height(16.dp))
            HorizontalDivider(color = heroMuted.copy(alpha = 0.28f))
            Spacer(modifier = Modifier.height(12.dp))
            Row(modifier = Modifier.fillMaxWidth()) {
                MetricCell(
                    value = weekWorkouts.size.toString(),
                    label = stringResource(R.string.dashboard_workouts_count),
                    modifier = Modifier.weight(1f),
                    valueColor = heroContent,
                    labelColor = heroMuted,
                )
                MetricCell(
                    value = distanceText,
                    label = stringResource(R.string.dashboard_distance),
                    modifier = Modifier.weight(1f),
                    valueColor = heroContent,
                    labelColor = heroMuted,
                )
                MetricCell(
                    value = energyText,
                    label = stringResource(R.string.dashboard_energy),
                    modifier = Modifier.weight(1f),
                    valueColor = heroContent,
                    labelColor = heroMuted,
                )
            }
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = stringResource(R.string.dashboard_weekly_goal, WEEKLY_GOAL_MINUTES),
                style = MaterialTheme.typography.labelSmall,
                color = heroMuted,
            )
        }
    }
}

@Composable
private fun QuickActions(
    onRecord: () -> Unit,
    onPrograms: () -> Unit,
    onAdd: () -> Unit,
    onImport: () -> Unit,
) {
    val iconTint = MaterialTheme.colorScheme.onPrimaryContainer
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
        QuickActionTile(
            label = stringResource(R.string.dashboard_quick_record),
            onClick = onRecord,
            modifier = Modifier.weight(1f),
            icon = {
                Icon(
                    painter = painterResource(R.drawable.ic_record_24dp),
                    contentDescription = null,
                    tint = iconTint,
                    modifier = Modifier.size(22.dp),
                )
            },
        )
        QuickActionTile(
            label = stringResource(R.string.dashboard_quick_programs),
            onClick = onPrograms,
            modifier = Modifier.weight(1f),
            icon = {
                Icon(
                    imageVector = Icons.Default.DateRange,
                    contentDescription = null,
                    tint = iconTint,
                    modifier = Modifier.size(22.dp),
                )
            },
        )
        QuickActionTile(
            label = stringResource(R.string.dashboard_quick_add),
            onClick = onAdd,
            modifier = Modifier.weight(1f),
            icon = {
                Icon(
                    imageVector = Icons.Default.Add,
                    contentDescription = null,
                    tint = iconTint,
                    modifier = Modifier.size(22.dp),
                )
            },
        )
        QuickActionTile(
            label = stringResource(R.string.dashboard_quick_import),
            onClick = onImport,
            modifier = Modifier.weight(1f),
            icon = {
                Icon(
                    painter = painterResource(R.drawable.ic_swap_vertical),
                    contentDescription = null,
                    tint = iconTint,
                    modifier = Modifier.size(22.dp),
                )
            },
        )
    }
}

/**
 * Consecutive calendar days with at least one workout, ending today (or yesterday
 * when today has no workout yet - the streak is not lost until a full day passes).
 */
private fun computeStreakDays(workouts: List<Workout>, zone: ZoneId = ZoneId.systemDefault()): Int {
    if (workouts.isEmpty()) return 0
    val days = workouts.mapTo(HashSet()) { Instant.ofEpochMilli(it.start).atZone(zone).toLocalDate() }
    var day = LocalDate.now(zone)
    if (day !in days) day = day.minusDays(1)
    var streak = 0
    while (day in days) {
        streak++
        day = day.minusDays(1)
    }
    return streak
}

@Composable
private fun FirstStartDialog(
    onSettings: () -> Unit,
    onDismiss: () -> Unit,
) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(stringResource(R.string.setPreferencesTitle)) },
        text = { Text(stringResource(R.string.setPreferencesMessage)) },
        confirmButton = {
            TextButton(onClick = onSettings) {
                Text(stringResource(R.string.settings))
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text(stringResource(R.string.cancel))
            }
        },
    )
}

@Preview(showBackground = true)
@Composable
private fun DashboardPreview() {
    val workout = Workout(
        id = 0,
        uuid = "",
        start = System.currentTimeMillis() - 3_600_000,
        end = System.currentTimeMillis(),
        activeDuration = 3_600_000,
        comment = "Morning run",
        distance = 10_000.0,
        repetitions = 0,
        energy = 1_500_000.0,
        workoutTypeId = "running",
        intervalSetUsedId = -1,
    )
    FitoTrackTheme {
        DashboardScreen(workouts = listOf(workout, workout, workout))
    }
}

@Preview(showBackground = true)
@Composable
private fun DashboardEmptyPreview() {
    FitoTrackTheme {
        DashboardScreen(workouts = emptyList())
    }
}
