import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TimeTrackingState } from '../rootState';

const initialState: TimeTrackingState = {
  currentTime: Date.now(),
  isTracking: false,
};

const timeTrackingSlice = createSlice({
  name: 'timeTracking',
  initialState,
  reducers: {
    startTracking: (state) => {
      state.isTracking = true;
    },
    stopTracking: (state) => {
      state.isTracking = false;
    },
    updateCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
  },
});

export const { startTracking, stopTracking, updateCurrentTime } = timeTrackingSlice.actions;
export default timeTrackingSlice.reducer;
