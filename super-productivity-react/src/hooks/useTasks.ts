import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  addTask,
  updateTask,
  deleteTask,
  setCurrentTask,
  startTask,
  pauseTask,
  toggleTaskDone,
  loadTasks,
} from '../store/slices/taskSlice';
import {
  selectAllTasksFromRoot,
  selectCurrentTask,
  selectTasksByProjectId,
  selectTasksByTagId,
  selectDoneTasks,
  selectUndoneTasks,
} from '../store/selectors/taskSelectors';

/**
 * Custom hook for task operations
 * Replaces Angular TaskService
 */
export const useTasks = () => {
  const dispatch = useAppDispatch();
  const allTasks = useAppSelector(selectAllTasksFromRoot);
  const currentTask = useAppSelector(selectCurrentTask);
  const doneTasks = useAppSelector(selectDoneTasks);
  const undoneTasks = useAppSelector(selectUndoneTasks);

  const createTask = useCallback(
    (task: any) => {
      dispatch(addTask(task));
    },
    [dispatch]
  );

  const updateTaskById = useCallback(
    (id: string, changes: any) => {
      dispatch(updateTask({ id, changes }));
    },
    [dispatch]
  );

  const removeTask = useCallback(
    (id: string) => {
      dispatch(deleteTask(id));
    },
    [dispatch]
  );

  const startTaskById = useCallback(
    (id: string) => {
      dispatch(startTask(id));
    },
    [dispatch]
  );

  const pauseTaskById = useCallback(
    (id: string) => {
      dispatch(pauseTask(id));
    },
    [dispatch]
  );

  const toggleDone = useCallback(
    (id: string) => {
      dispatch(toggleTaskDone(id));
    },
    [dispatch]
  );

  const setActive = useCallback(
    (id: string | null) => {
      dispatch(setCurrentTask(id));
    },
    [dispatch]
  );

  const loadAllTasks = useCallback(() => {
    // Load from persistence
  }, [dispatch]);

  return {
    allTasks,
    currentTask,
    doneTasks,
    undoneTasks,
    createTask,
    updateTask: updateTaskById,
    removeTask,
    startTask: startTaskById,
    pauseTask: pauseTaskById,
    toggleDone,
    setCurrentTask: setActive,
    loadTasks: loadAllTasks,
  };
};

/**
 * Hook for tasks filtered by project
 */
export const useTasksByProject = (projectId: string) => {
  const tasks = useAppSelector((state) => selectTasksByProjectId(projectId)(state));
  return tasks;
};

/**
 * Hook for tasks filtered by tag
 */
export const useTasksByTag = (tagId: string) => {
  const tasks = useAppSelector((state) => selectTasksByTagId(tagId)(state));
  return tasks;
};

export default useTasks;
