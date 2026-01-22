import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../rootState';
import { projectSelectors } from '../slices/projectSlice';

// Base selector for project state
export const selectProjectState = (state: RootState) => state.projects;

// Entity adapter selectors
export const {
  selectIds: selectProjectIds,
  selectEntities: selectProjectEntities,
  selectAll: selectAllProjects,
  selectTotal: selectTotalProjects,
} = projectSelectors;

// Selector for all projects from root state
export const selectAllProjectsFromRoot = createSelector(
  [selectProjectState],
  (state) => projectSelectors.selectAll(state)
);

// Selector for non-archived projects
export const selectNonArchivedProjects = createSelector(
  [selectAllProjectsFromRoot],
  (projects) => projects.filter((p) => !p.isArchived)
);

// Selector for archived projects
export const selectArchivedProjects = createSelector(
  [selectAllProjectsFromRoot],
  (projects) => projects.filter((p) => p.isArchived)
);

// Selector for project by ID
export const selectProjectById = (id: string) =>
  createSelector(
    [selectProjectState],
    (state) => state.entities[id]
  );

// Selector for current project (from work context)
export const selectCurrentProject = createSelector(
  [
    selectProjectState,
    (state: RootState) => state.workContext.activeId,
    (state: RootState) => state.workContext.activeType,
  ],
  (projectState, activeId, activeType) => {
    if (activeType === 'PROJECT' && activeId) {
      return projectState.entities[activeId];
    }
    return null;
  }
);
