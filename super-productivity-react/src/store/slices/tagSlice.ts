import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Tag } from '../../models/tag.model';

// Entity adapter for normalized tag state management
const tagsAdapter = createEntityAdapter<Tag>({
  sortComparer: false,
});

// Initial state using entity adapter
const initialState = tagsAdapter.getInitialState();

// Tag slice with full CRUD operations
const tagSlice = createSlice({
  name: 'tags',
  initialState,
  reducers: {
    // Load tags
    loadTags: (state, action: PayloadAction<any[]>) => {
      tagsAdapter.setAll(state, action.payload);
    },

    // Add single tag
    addTag: (state, action: PayloadAction<any>) => {
      tagsAdapter.addOne(state, action.payload);
    },

    // Add multiple tags
    addTags: (state, action: PayloadAction<any[]>) => {
      tagsAdapter.addMany(state, action.payload);
    },

    // Update tag
    updateTag: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      tagsAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload.changes,
      });
    },

    // Update multiple tags
    updateTags: (state, action: PayloadAction<Array<{ id: string; changes: any }>>) => {
      tagsAdapter.updateMany(state, action.payload);
    },

    // Delete tag
    deleteTag: (state, action: PayloadAction<string>) => {
      tagsAdapter.removeOne(state, action.payload);
    },

    // Delete multiple tags
    deleteTags: (state, action: PayloadAction<string[]>) => {
      tagsAdapter.removeMany(state, action.payload);
    },

    // Update tag order
    updateTagOrder: (state, action: PayloadAction<string[]>) => {
      // Store order or update each tag's order field
    },

    // Move tag task to backlog
    moveTagTaskToBacklogList: (
      state,
      action: PayloadAction<{ tagId: string; taskId: string; newOrderedIds: string[] }>
    ) => {
      const tag = state.entities[action.payload.tagId];
      if (tag) {
        tagsAdapter.updateOne(state, {
          id: action.payload.tagId,
          changes: {
            backlogTaskIds: action.payload.newOrderedIds,
          } as any,
        });
      }
    },
  },
});

export const {
  loadTags,
  addTag,
  addTags,
  updateTag,
  updateTags,
  deleteTag,
  deleteTags,
  updateTagOrder,
  moveTagTaskToBacklogList,
} = tagSlice.actions;

// Export entity adapter selectors
export const tagSelectors = tagsAdapter.getSelectors();

export default tagSlice.reducer;
