import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../rootState';
import { tagSelectors } from '../slices/tagSlice';

// Base selector for tag state
export const selectTagState = (state: RootState) => state.tags;

// Entity adapter selectors
export const {
  selectIds: selectTagIds,
  selectEntities: selectTagEntities,
  selectAll: selectAllTags,
  selectTotal: selectTotalTags,
} = tagSelectors;

// Selector for all tags from root state
export const selectAllTagsFromRoot = createSelector(
  [selectTagState],
  (state) => tagSelectors.selectAll(state)
);

// Selector for tag by ID
export const selectTagById = (id: string) =>
  createSelector([selectTagState], (state) => state.entities[id]);

// Selector for current tag (from work context)
export const selectCurrentTag = createSelector(
  [
    selectTagState,
    (state: RootState) => state.workContext.activeId,
    (state: RootState) => state.workContext.activeType,
  ],
  (tagState, activeId, activeType) => {
    if (activeType === 'TAG' && activeId) {
      return tagState.entities[activeId];
    }
    return null;
  }
);
