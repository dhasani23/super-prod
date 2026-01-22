import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MenuTreeState } from '../rootState';

const initialState: MenuTreeState = {};

const menuTreeSlice = createSlice({
  name: 'menuTree',
  initialState,
  reducers: {
    // MenuTree operations - implementations will be added during migration
    updateMenuTree: (state, action: PayloadAction<any>) => {
      // TODO: Implement during menu tree feature migration
    },
  },
});

export const { updateMenuTree } = menuTreeSlice.actions;
export default menuTreeSlice.reducer;
