import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { LayoutState } from '../rootState';

// Initial state matching Angular's layout state structure
const initialState: LayoutState = {
  showSideNav: false,
  showRightPanel: false,
};

// Layout slice using Redux Toolkit
const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    toggleSideNav: (state) => {
      state.showSideNav = !state.showSideNav;
    },
    setSideNav: (state, action: PayloadAction<boolean>) => {
      state.showSideNav = action.payload;
    },
    toggleRightPanel: (state) => {
      state.showRightPanel = !state.showRightPanel;
    },
    setRightPanel: (state, action: PayloadAction<boolean>) => {
      state.showRightPanel = action.payload;
    },
  },
});

export const {
  toggleSideNav,
  setSideNav,
  toggleRightPanel,
  setRightPanel,
} = layoutSlice.actions;

export default layoutSlice.reducer;
