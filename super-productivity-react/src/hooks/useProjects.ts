import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  addProject,
  updateProject,
  deleteProject,
  archiveProject,
  unarchiveProject,
  loadProjects,
} from '../store/slices/projectSlice';
import {
  selectAllProjectsFromRoot,
  selectNonArchivedProjects,
  selectProjectById,
  selectCurrentProject,
} from '../store/selectors/projectSelectors';
import { saveProjectAsync, loadProjectsAsync } from '../store/thunks/projectThunks';

/**
 * Custom hook for project operations
 * Replaces Angular ProjectService
 */
export const useProjects = () => {
  const dispatch = useAppDispatch();
  const allProjects = useAppSelector(selectAllProjectsFromRoot);
  const activeProjects = useAppSelector(selectNonArchivedProjects);
  const currentProject = useAppSelector(selectCurrentProject);

  const createProject = useCallback(
    async (project: any) => {
      dispatch(addProject(project));
      await dispatch(saveProjectAsync(project));
    },
    [dispatch]
  );

  const updateProjectById = useCallback(
    async (id: string, changes: any) => {
      dispatch(updateProject({ id, changes }));
      const project = { id, ...changes };
      await dispatch(saveProjectAsync(project));
    },
    [dispatch]
  );

  const removeProject = useCallback(
    (id: string) => {
      dispatch(deleteProject(id));
    },
    [dispatch]
  );

  const archiveProjectById = useCallback(
    (id: string) => {
      dispatch(archiveProject(id));
    },
    [dispatch]
  );

  const unarchiveProjectById = useCallback(
    (id: string) => {
      dispatch(unarchiveProject(id));
    },
    [dispatch]
  );

  const loadAllProjects = useCallback(async () => {
    await dispatch(loadProjectsAsync());
  }, [dispatch]);

  return {
    allProjects,
    activeProjects,
    currentProject,
    createProject,
    updateProject: updateProjectById,
    removeProject,
    archiveProject: archiveProjectById,
    unarchiveProject: unarchiveProjectById,
    loadProjects: loadAllProjects,
  };
};

/**
 * Hook for single project by ID
 */
export const useProject = (id: string) => {
  const project = useAppSelector((state) => selectProjectById(id)(state));
  const dispatch = useAppDispatch();

  const update = useCallback(
    (changes: any) => {
      dispatch(updateProject({ id, changes }));
    },
    [dispatch, id]
  );

  return { project, update };
};

export default useProjects;
