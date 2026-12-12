/*
 * Added in FitRegimen. Licensed under GPLv3 or later.
 */
package de.tadris.fitness.ui.programs

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import de.tadris.fitness.Instance
import de.tadris.fitness.R
import de.tadris.fitness.data.Exercise
import de.tadris.fitness.data.ExerciseWithSteps
import de.tadris.fitness.data.MuscleGroup
import java.util.Locale

/**
 * The browse-first view of the catalog: artwork forward in a grid, muscle group as the
 * primary filter, and a detail sheet showing every instruction frame of an exercise.
 *
 * wger frames are alternate views of one movement rather than a timed sequence, so an
 * uncaptioned frame is numbered instead of being described as a step.
 */
@Composable
fun ExerciseLibraryScreen() {
    val context = LocalContext.current
    val dao = remember { Instance.getInstance(context).db.exerciseDao() }
    val rows by dao.getVisibleExercisesWithSteps().collectAsState(initial = emptyList())

    var query by remember { mutableStateOf("") }
    var muscleGroupFilter by remember { mutableStateOf<String?>(null) }
    var selected by remember { mutableStateOf<ExerciseWithSteps?>(null) }

    val groups = remember(rows) {
        rows.mapNotNull { it.exercise.muscleGroup?.trim()?.takeIf(String::isNotEmpty) }
            .distinct()
            .sortedWith(compareBy({ MuscleGroup.orderIndex(it) }, { it.lowercase(Locale.ROOT) }))
    }
    val filtered = remember(rows, query, muscleGroupFilter) {
        val trimmed = query.trim()
        rows.filter { row ->
            (trimmed.isEmpty() || row.exercise.name.contains(trimmed, ignoreCase = true)) &&
                (muscleGroupFilter == null ||
                    row.exercise.muscleGroup?.trim()?.equals(muscleGroupFilter, ignoreCase = true) == true)
        }
    }

    Column(modifier = Modifier.fillMaxSize()) {
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 8.dp),
            singleLine = true,
            placeholder = { Text(stringResource(R.string.exerciseLibrarySearchHint)) },
            leadingIcon = { Icon(Icons.Filled.Search, contentDescription = null) },
        )
        if (groups.isNotEmpty()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                FilterChip(
                    selected = muscleGroupFilter == null,
                    onClick = { muscleGroupFilter = null },
                    label = { Text(stringResource(R.string.workoutTypeAll)) },
                )
                groups.forEach { group ->
                    FilterChip(
                        selected = muscleGroupFilter?.equals(group, ignoreCase = true) == true,
                        onClick = { muscleGroupFilter = group },
                        label = { Text(libraryGroupLabel(group)) },
                    )
                }
            }
        }
        Text(
            text = stringResource(R.string.exerciseLibraryCount, filtered.size),
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
        )

        if (rows.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Text(
                    text = stringResource(R.string.hintNoExercises),
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(32.dp),
                )
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(minSize = 150.dp),
                contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 32.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier.fillMaxSize(),
            ) {
                items(filtered, key = { it.exercise.id }) { row ->
                    ExerciseLibraryCard(row = row, onOpen = { selected = row })
                }
            }
        }
    }

    selected?.let { row ->
        ExerciseDetailSheet(row = row, onDismiss = { selected = null })
    }
}

@Composable
private fun ExerciseLibraryCard(row: ExerciseWithSteps, onOpen: () -> Unit) {
    val context = LocalContext.current
    val imageBitmap by rememberExerciseImage(context, row.exercise.imagePath)

    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onOpen),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceContainerLow,
        ),
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(1f)
                    .background(MaterialTheme.colorScheme.surfaceContainerHighest),
                contentAlignment = Alignment.Center,
            ) {
                if (imageBitmap != null) {
                    Image(
                        bitmap = imageBitmap!!,
                        contentDescription = row.exercise.name,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize(),
                    )
                } else {
                    Text(
                        text = row.exercise.name.take(1).uppercase(),
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.outline,
                    )
                }
                if (row.steps.size > 1) {
                    Text(
                        text = row.steps.size.toString(),
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.onPrimaryContainer,
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(6.dp)
                            .clip(CircleShape)
                            .background(MaterialTheme.colorScheme.primaryContainer)
                            .padding(horizontal = 7.dp, vertical = 2.dp),
                    )
                }
            }
            Text(
                text = row.exercise.name,
                style = MaterialTheme.typography.titleSmall,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.padding(start = 12.dp, end = 12.dp, top = 8.dp),
            )
            row.exercise.muscleGroup?.let { group ->
                Text(
                    text = libraryGroupLabel(group),
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.padding(start = 12.dp, end = 12.dp, bottom = 12.dp),
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun ExerciseDetailSheet(row: ExerciseWithSteps, onDismiss: () -> Unit) {
    val context = LocalContext.current
    val exercise = row.exercise
    val frames = row.orderedSteps.filter { it.imagePath != null || !it.caption.isNullOrBlank() }
    ModalBottomSheet(onDismissRequest = onDismiss) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(bottom = 32.dp),
        ) {
            Text(
                text = exercise.name,
                style = MaterialTheme.typography.headlineSmall,
                modifier = Modifier.padding(horizontal = 20.dp),
            )
            Text(
                text = librarySubtitle(exercise),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(horizontal = 20.dp, vertical = 4.dp),
            )

            if (frames.isNotEmpty()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState())
                        .padding(top = 16.dp, start = 20.dp, end = 20.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    frames.forEachIndexed { index, step ->
                        Column(modifier = Modifier.width(150.dp)) {
                            LibraryFrame(
                                imagePath = step.imagePath,
                                fallback = exercise.name,
                                label = (index + 1).toString(),
                            )
                            Text(
                                text = step.caption ?: (index + 1).toString(),
                                style = MaterialTheme.typography.labelMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 3,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.padding(top = 6.dp),
                            )
                        }
                    }
                }
            } else {
                exercise.imagePath?.let {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 20.dp, vertical = 16.dp)
                            .aspectRatio(1.4f)
                            .clip(MaterialTheme.shapes.medium)
                            .background(MaterialTheme.colorScheme.surfaceContainerHighest),
                        contentAlignment = Alignment.Center,
                    ) {
                        val bitmap by rememberExerciseImage(context, it)
                        if (bitmap != null) {
                            Image(
                                bitmap = bitmap!!,
                                contentDescription = exercise.name,
                                contentScale = ContentScale.Fit,
                                modifier = Modifier.fillMaxSize(),
                            )
                        }
                    }
                }
            }

            exercise.description?.takeIf { it.isNotBlank() }?.let {
                Text(
                    text = it,
                    style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(horizontal = 20.dp, vertical = 12.dp),
                )
            }
            exercise.tips?.takeIf { it.isNotBlank() }?.let {
                Text(
                    text = it,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 20.dp),
                )
            }
        }
    }
}

/**
 * One instruction frame. [rememberExerciseImage] is used instead of [ExerciseMedia]
 * because it decodes to a Compose bitmap and shows a real fallback when the file is
 * missing, rather than an empty AndroidView.
 */
@Composable
private fun LibraryFrame(imagePath: String?, fallback: String, label: String) {
    val context = LocalContext.current
    val bitmap by rememberExerciseImage(context, imagePath)
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .aspectRatio(1f)
            .clip(MaterialTheme.shapes.medium)
            .background(MaterialTheme.colorScheme.surfaceContainerHighest),
        contentAlignment = Alignment.Center,
    ) {
        if (bitmap != null) {
            Image(
                bitmap = bitmap!!,
                contentDescription = fallback,
                contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize(),
            )
        } else {
            Text(text = label, style = MaterialTheme.typography.titleMedium)
        }
    }
}

@Composable
private fun librarySubtitle(exercise: Exercise): String {
    val group = exercise.muscleGroup?.let { libraryGroupLabel(it) }
    return listOfNotNull(kindLabel(exercise.metricKind), group).filter { it.isNotBlank() }
        .joinToString(" · ")
}

@Composable
private fun libraryGroupLabel(value: String): String =
    MuscleGroup.findByValue(value)?.let { stringResource(it.labelRes) } ?: value
