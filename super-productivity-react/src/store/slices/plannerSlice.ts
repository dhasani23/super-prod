import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PlannerState } from '../rootState';

const initialState: PlannerState = {};

const plannerSlice = createSlice({
  name: 'planner',
  initialState,
  reducers: {
    // Planner operations - implementations will be added during migration
    updatePlanner: (state, action: PayloadAction<any>) => {
      // TODO: Implement during planner feature migration
    },
  },
});

export const { updatePlanner } = plannerSlice.actions;
export default plannerSlice.reducer;
