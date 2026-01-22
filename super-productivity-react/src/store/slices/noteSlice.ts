import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Note } from '../../models/note.model';

// Entity adapter for normalized note state management
const notesAdapter = createEntityAdapter<Note>({
  sortComparer: false,
});

// Initial state using entity adapter with additional note-specific state
const initialState = notesAdapter.getInitialState({
  todayOrder: [] as string[],
});

// Note slice with full CRUD operations
const noteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    // Load notes
    loadNotes: (state, action: PayloadAction<any[]>) => {
      notesAdapter.setAll(state, action.payload);
    },

    // Add single note
    addNote: (state, action: PayloadAction<any>) => {
      notesAdapter.addOne(state, action.payload);
    },

    // Add multiple notes
    addNotes: (state, action: PayloadAction<any[]>) => {
      notesAdapter.addMany(state, action.payload);
    },

    // Update note
    updateNote: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      notesAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload.changes,
      });
    },

    // Delete note
    deleteNote: (state, action: PayloadAction<string>) => {
      notesAdapter.removeOne(state, action.payload);
    },

    // Pin note to today
    pinNote: (state, action: PayloadAction<string>) => {
      const note = state.entities[action.payload];
      if (note) {
        notesAdapter.updateOne(state, {
          id: action.payload,
          changes: { isPinnedToToday: true },
        });
        if (!state.todayOrder.includes(action.payload)) {
          state.todayOrder.push(action.payload);
        }
      }
    },

    // Unpin note from today
    unpinNote: (state, action: PayloadAction<string>) => {
      const note = state.entities[action.payload];
      if (note) {
        notesAdapter.updateOne(state, {
          id: action.payload,
          changes: { isPinnedToToday: false },
        });
        state.todayOrder = state.todayOrder.filter((id) => id !== action.payload);
      }
    },

    // Update today order
    updateTodayOrder: (state, action: PayloadAction<string[]>) => {
      state.todayOrder = action.payload;
    },
  },
});

export const {
  loadNotes,
  addNote,
  addNotes,
  updateNote,
  deleteNote,
  pinNote,
  unpinNote,
  updateTodayOrder,
} = noteSlice.actions;

// Export entity adapter selectors
export const noteSelectors = notesAdapter.getSelectors();

export default noteSlice.reducer;
