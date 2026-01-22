import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading projects
// Implementation will be added during project feature migration
export const loadProjectsAsync = createAsyncThunk(
  'projects/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return [];
  }
);

// Async thunk for saving project
export const saveProjectAsync = createAsyncThunk(
  'projects/saveAsync',
  async (project: any) => {
    // TODO: Implement during persistence layer migration
    return project;
  }
);

// More thunks will be added during project feature migration
