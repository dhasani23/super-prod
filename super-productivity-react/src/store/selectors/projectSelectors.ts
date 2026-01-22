import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../rootState';

// Base selector for project state
export const selectProjectState = (state: RootState) => state.projects;

// Selector for all projects
export const selectAllProjects = createSelector(
  [selectProjectState],
  (projectState) => {
    return projectState.ids.map((id) => projectState.entities[id]);
  }
);

// Selector for project by ID
export const selectProjectById = (id: string) =>
  createSelector([selectProjectState], (projectState) => projectState.entities[id]);

// More selectors will be added during project feature migration
