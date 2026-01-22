import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading tasks
// Implementation will be added during task feature migration
export const loadTasksAsync = createAsyncThunk(
  'tasks/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return [];
  }
);

// Async thunk for saving task
export const saveTaskAsync = createAsyncThunk(
  'tasks/saveAsync',
  async (task: any) => {
    // TODO: Implement during persistence layer migration
    return task;
  }
);

// More thunks will be added during task feature migration
