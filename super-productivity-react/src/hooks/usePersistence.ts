import { useEffect, useCallback } from 'react';
import { useAppSelector } from '../store';
import PersistenceService from '../services/persistence.service';

/**
 * Custom hook for persistence operations
 * Provides methods to save and load data from IndexedDB
 */
export const usePersistence = () => {
  const projects = useAppSelector((state) => state.projects);
  const tasks = useAppSelector((state) => state.tasks);
  const tags = useAppSelector((state) => state.tags);
  const config = useAppSelector((state) => state.config);
  const workContext = useAppSelector((state) => state.workContext);

  // Load initial data on mount
  useEffect(() => {
    PersistenceService.loadInitialData();
  }, []);

  // Auto-save when data changes (debounced in real implementation)
  const saveAll = useCallback(async () => {
    try {
      await Promise.all([
        PersistenceService.saveProjects(
          projects.ids.map((id) => projects.entities[id])
        ),
        PersistenceService.saveTasks(
          tasks.ids.map((id) => tasks.entities[id])
        ),
        PersistenceService.saveTags(
          tags.ids.map((id) => tags.entities[id])
        ),
        PersistenceService.saveConfig(config),
        PersistenceService.saveWorkContext(workContext),
      ]);
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }, [projects, tasks, tags, config, workContext]);

  const loadData = useCallback(async () => {
    await PersistenceService.loadInitialData();
  }, []);

  return {
    saveAll,
    loadData,
    saveProjects: PersistenceService.saveProjects,
    saveTasks: PersistenceService.saveTasks,
    saveTags: PersistenceService.saveTags,
    saveConfig: PersistenceService.saveConfig,
  };
};

export default usePersistence;
