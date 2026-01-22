import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Project } from '../../models/project.model';

// Entity adapter for normalized state management
const projectsAdapter = createEntityAdapter<Project>({
  sortComparer: false,
});

// Initial state using entity adapter
const initialState = projectsAdapter.getInitialState();

// Project slice with full CRUD operations
const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    // Load projects
    loadProjects: (state, action: PayloadAction<any[]>) => {
      projectsAdapter.setAll(state, action.payload);
    },

    // Add single project
    addProject: (state, action: PayloadAction<any>) => {
      projectsAdapter.addOne(state, action.payload);
    },

    // Add multiple projects
    addProjects: (state, action: PayloadAction<any[]>) => {
      projectsAdapter.addMany(state, action.payload);
    },

    // Update project
    updateProject: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      projectsAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload.changes,
      });
    },

    // Update multiple projects
    updateProjects: (state, action: PayloadAction<Array<{ id: string; changes: any }>>) => {
      projectsAdapter.updateMany(state, action.payload);
    },

    // Delete project
    deleteProject: (state, action: PayloadAction<string>) => {
      projectsAdapter.removeOne(state, action.payload);
    },

    // Delete multiple projects
    deleteProjects: (state, action: PayloadAction<string[]>) => {
      projectsAdapter.removeMany(state, action.payload);
    },

    // Archive project
    archiveProject: (state, action: PayloadAction<string>) => {
      const project = state.entities[action.payload];
      if (project) {
        projectsAdapter.updateOne(state, {
          id: action.payload,
          changes: { isArchived: true },
        });
      }
    },

    // Unarchive project
    unarchiveProject: (state, action: PayloadAction<string>) => {
      const project = state.entities[action.payload];
      if (project) {
        projectsAdapter.updateOne(state, {
          id: action.payload,
          changes: { isArchived: false },
        });
      }
    },

    // Update project order
    updateProjectOrder: (state, action: PayloadAction<string[]>) => {
      // Store order in state or update each project's order field
      // Implementation depends on exact Angular behavior
    },

    // Move project task to backlog
    moveProjectTaskToBacklogList: (
      state,
      action: PayloadAction<{ projectId: string; taskId: string; newOrderedIds: string[] }>
    ) => {
      const project = state.entities[action.payload.projectId];
      if (project) {
        projectsAdapter.updateOne(state, {
          id: action.payload.projectId,
          changes: {
            backlogTaskIds: action.payload.newOrderedIds,
          },
        });
      }
    },

    // Move project task to regular list
    moveProjectTaskToRegularListAuto: (
      state,
      action: PayloadAction<{ projectId: string; taskId: string }>
    ) => {
      const project = state.entities[action.payload.projectId];
      if (project) {
        // Remove from backlog, add to regular list
        const backlogIds = project.backlogTaskIds?.filter(
          (id: string) => id !== action.payload.taskId
        ) || [];
        const taskIds = [...(project.taskIds || []), action.payload.taskId];
        
        projectsAdapter.updateOne(state, {
          id: action.payload.projectId,
          changes: {
            taskIds,
            backlogTaskIds: backlogIds,
          },
        });
      }
    },
  },
});

export const {
  loadProjects,
  addProject,
  addProjects,
  updateProject,
  updateProjects,
  deleteProject,
  deleteProjects,
  archiveProject,
  unarchiveProject,
  updateProjectOrder,
  moveProjectTaskToBacklogList,
  moveProjectTaskToRegularListAuto,
} = projectSlice.actions;

// Export entity adapter selectors
export const projectSelectors = projectsAdapter.getSelectors();

export default projectSlice.reducer;
