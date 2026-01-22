import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProjectState } from '../rootState';

// Initial state matching Angular's project state structure
const initialState: ProjectState = {
  ids: [],
  entities: {},
};

// Project slice using Redux Toolkit
const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    // Project CRUD operations - implementations will be added during migration
    addProject: (state, action: PayloadAction<any>) => {
      // TODO: Implement during project feature migration
    },
    updateProject: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      // TODO: Implement during project feature migration
    },
    deleteProject: (state, action: PayloadAction<string>) => {
      // TODO: Implement during project feature migration
    },
    archiveProject: (state, action: PayloadAction<string>) => {
      // TODO: Implement during project feature migration
    },
    unarchiveProject: (state, action: PayloadAction<string>) => {
      // TODO: Implement during project feature migration
    },
    updateProjectOrder: (state, action: PayloadAction<string[]>) => {
      // TODO: Implement during project feature migration
    },
    loadProjects: (state, action: PayloadAction<any[]>) => {
      // TODO: Implement during project feature migration
    },
  },
});

export const {
  addProject,
  updateProject,
  deleteProject,
  archiveProject,
  unarchiveProject,
  updateProjectOrder,
  loadProjects,
} = projectSlice.actions;

export default projectSlice.reducer;
