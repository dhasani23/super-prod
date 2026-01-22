import { saveToDb, loadFromDb, loadAllFromDb } from './database.service';
import { store } from '../store';
import { loadProjects } from '../store/slices/projectSlice';
import { loadTasks } from '../store/slices/taskSlice';
import { loadTags } from '../store/slices/tagSlice';
import { loadNotes } from '../store/slices/noteSlice';
import { loadConfig } from '../store/slices/configSlice';

/**
 * Persistence Service
 * Handles saving and loading app state to/from IndexedDB
 * Replaces Angular's PersistenceService
 */
export class PersistenceService {
  /**
   * Load initial data from IndexedDB and populate Redux store
   */
  static async loadInitialData(): Promise<void> {
    try {
      // Load all features
      const [projects, tasks, tags, notes, config] = await Promise.all([
        loadAllFromDb('projects'),
        loadAllFromDb('tasks'),
        loadAllFromDb('tags'),
        loadAllFromDb('notes'),
        loadFromDb('config', 'global'),
      ]);

      // Dispatch to Redux store
      const dispatch = store.dispatch;
      
      if (projects?.length) {
        dispatch(loadProjects(projects));
      }
      
      if (tasks?.length) {
        dispatch(loadTasks(tasks));
      }
      
      if (tags?.length) {
        dispatch(loadTags(tags));
      }
      
      if (notes?.length) {
        dispatch(loadNotes(notes));
      }
      
      if (config) {
        dispatch(loadConfig(config));
      }

      console.log('Initial data loaded successfully');
    } catch (error) {
      console.error('Failed to load initial data:', error);
    }
  }

  /**
   * Save specific feature data to IndexedDB
   */
  static async saveProjects(projects: any[]): Promise<void> {
    try {
      for (const project of projects) {
        await saveToDb('projects', project.id, project);
      }
    } catch (error) {
      console.error('Failed to save projects:', error);
      throw error;
    }
  }

  static async saveTasks(tasks: any[]): Promise<void> {
    try {
      for (const task of tasks) {
        await saveToDb('tasks', task.id, task);
      }
    } catch (error) {
      console.error('Failed to save tasks:', error);
      throw error;
    }
  }

  static async saveTags(tags: any[]): Promise<void> {
    try {
      for (const tag of tags) {
        await saveToDb('tags', tag.id, tag);
      }
    } catch (error) {
      console.error('Failed to save tags:', error);
      throw error;
    }
  }

  static async saveConfig(config: any): Promise<void> {
    try {
      await saveToDb('config', 'global', config);
    } catch (error) {
      console.error('Failed to save config:', error);
      throw error;
    }
  }

  static async saveWorkContext(workContext: any): Promise<void> {
    try {
      await saveToDb('workContext', 'current', workContext);
    } catch (error) {
      console.error('Failed to save work context:', error);
      throw error;
    }
  }
}

export default PersistenceService;
