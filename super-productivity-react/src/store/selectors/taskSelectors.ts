import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../rootState';
import { taskSelectors } from '../slices/taskSlice';

// Base selector for task state
export const selectTaskState = (state: RootState) => state.tasks;

// Entity adapter selectors
export const {
  selectIds: selectTaskIds,
  selectEntities: selectTaskEntities,
  selectAll: selectAllTasks,
  selectTotal: selectTotalTasks,
} = taskSelectors;

// Selector for all tasks from root state
export const selectAllTasksFromRoot = createSelector(
  [selectTaskState],
  (state) => taskSelectors.selectAll(state)
);

// Selector for current task
export const selectCurrentTask = createSelector(
  [selectTaskState],
  (taskState) => {
    return taskState.currentTaskId ? taskState.entities[taskState.currentTaskId] : null;
  }
);

// Selector for tasks by project ID
export const selectTasksByProjectId = (projectId: string) =>
  createSelector(
    [selectAllTasksFromRoot],
    (tasks) => tasks.filter((task) => task.projectId === projectId)
  );

// Selector for tasks by tag ID
export const selectTasksByTagId = (tagId: string) =>
  createSelector(
    [selectAllTasksFromRoot],
    (tasks) => tasks.filter((task) => task.tagIds?.includes(tagId))
  );

// Selector for done tasks
export const selectDoneTasks = createSelector(
  [selectAllTasksFromRoot],
  (tasks) => tasks.filter((task) => task.isDone)
);

// Selector for undone tasks
export const selectUndoneTasks = createSelector(
  [selectAllTasksFromRoot],
  (tasks) => tasks.filter((task) => !task.isDone)
);

// Selector for task by ID
export const selectTaskById = (id: string) =>
  createSelector([selectTaskState], (taskState) => taskState.entities[id]);
