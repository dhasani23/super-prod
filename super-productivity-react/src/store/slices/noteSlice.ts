import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NoteState } from '../rootState';

// Initial state matching Angular's note state structure
const initialState: NoteState = {
  ids: [],
  entities: {},
};

// Note slice using Redux Toolkit
const noteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    // Note CRUD operations - implementations will be added during migration
    addNote: (state, action: PayloadAction<any>) => {
      // TODO: Implement during note feature migration
    },
    updateNote: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      // TODO: Implement during note feature migration
    },
    deleteNote: (state, action: PayloadAction<string>) => {
      // TODO: Implement during note feature migration
    },
    pinNote: (state, action: PayloadAction<string>) => {
      // TODO: Implement during note feature migration
    },
    unpinNote: (state, action: PayloadAction<string>) => {
      // TODO: Implement during note feature migration
    },
    loadNotes: (state, action: PayloadAction<any[]>) => {
      // TODO: Implement during note feature migration
    },
  },
});

export const {
  addNote,
  updateNote,
  deleteNote,
  pinNote,
  unpinNote,
  loadNotes,
} = noteSlice.actions;

export default noteSlice.reducer;
