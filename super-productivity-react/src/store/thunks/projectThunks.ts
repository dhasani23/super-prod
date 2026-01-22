import { createAsyncThunk } from '@reduxjs/toolkit';
import { saveToDb, loadAllFromDb } from '../../services/database.service';

// Async thunk for loading projects from IndexedDB
export const loadProjectsAsync = createAsyncThunk(
  'projects/loadAsync',
  async () => {
    try {
      const projects = await loadAllFromDb('projects');
      return projects || [];
    } catch (error) {
      console.error('Failed to load projects:', error);
      return [];
    }
  }
);

// Async thunk for saving project to IndexedDB
export const saveProjectAsync = createAsyncThunk(
  'projects/saveAsync',
  async (project: any) => {
    try {
      await saveToDb('projects', project.id, project);
      return project;
    } catch (error) {
      console.error('Failed to save project:', error);
      throw error;
    }
  }
);

// Async thunk for archiving project
export const archiveProjectAsync = createAsyncThunk(
  'projects/archiveAsync',
  async (projectId: string, { getState }) => {
    try {
      const state: any = getState();
      const project = state.projects.entities[projectId];
      const updatedProject = { ...project, isArchived: true };
      await saveToDb('projects', projectId, updatedProject);
      return projectId;
    } catch (error) {
      console.error('Failed to archive project:', error);
      throw error;
    }
  }
);
