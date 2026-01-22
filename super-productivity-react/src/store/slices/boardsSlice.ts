import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BoardsState } from '../rootState';

const initialState: BoardsState = {};

const boardsSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    // Boards operations - implementations will be added during migration
    updateBoards: (state, action: PayloadAction<any>) => {
      // TODO: Implement during boards feature migration
    },
  },
});

export const { updateBoards } = boardsSlice.actions;
export default boardsSlice.reducer;
