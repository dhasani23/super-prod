import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../rootState';

// Base selector for tag state
export const selectTagState = (state: RootState) => state.tags;

// Selector for all tags
export const selectAllTags = createSelector(
  [selectTagState],
  (tagState) => {
    return tagState.ids.map((id) => tagState.entities[id]);
  }
);

// Selector for tag by ID
export const selectTagById = (id: string) =>
  createSelector([selectTagState], (tagState) => tagState.entities[id]);

// More selectors will be added during tag feature migration
