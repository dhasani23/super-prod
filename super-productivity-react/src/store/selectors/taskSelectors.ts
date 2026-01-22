import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../rootState';

// Base selector for task state
export const selectTaskState = (state: RootState) => state.tasks;

// Selector for all tasks
export const selectAllTasks = createSelector(
  [selectTaskState],
  (taskState) => {
    return taskState.ids.map((id) => taskState.entities[id]);
  }
);

// Selector for current task
export const selectCurrentTask = createSelector(
  [selectTaskState],
  (taskState) => {
    return taskState.currentTaskId ? taskState.entities[taskState.currentTaskId] : null;
  }
);

// Selector for task by ID
export const selectTaskById = (id: string) =>
  createSelector([selectTaskState], (taskState) => taskState.entities[id]);

// More selectors will be added during task feature migration
