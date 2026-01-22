import type { RootState } from '../rootState';

// Selector for work context
export const selectWorkContext = (state: RootState) => state.workContext;

// Selector for active work context ID
export const selectActiveWorkContextId = (state: RootState) => state.workContext.activeId;

// Selector for active work context type
export const selectActiveWorkContextType = (state: RootState) => state.workContext.activeType;

// More selectors will be added during work context feature migration
