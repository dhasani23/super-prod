import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  setActiveWorkContext,
  setActiveProject,
  setActiveTag,
  clearActiveWorkContext,
} from '../store/slices/workContextSlice';
import {
  selectWorkContext,
  selectActiveWorkContextId,
  selectActiveWorkContextType,
} from '../store/selectors/workContextSelectors';

/**
 * Custom hook for work context operations
 * Replaces Angular WorkContextService
 */
export const useWorkContext = () => {
  const dispatch = useAppDispatch();
  const workContext = useAppSelector(selectWorkContext);
  const activeId = useAppSelector(selectActiveWorkContextId);
  const activeType = useAppSelector(selectActiveWorkContextType);

  const setContext = useCallback(
    (id: string, type: 'PROJECT' | 'TAG') => {
      dispatch(setActiveWorkContext({ id, type }));
    },
    [dispatch]
  );

  const switchToProject = useCallback(
    (projectId: string) => {
      dispatch(setActiveProject(projectId));
    },
    [dispatch]
  );

  const switchToTag = useCallback(
    (tagId: string) => {
      dispatch(setActiveTag(tagId));
    },
    [dispatch]
  );

  const clearContext = useCallback(() => {
    dispatch(clearActiveWorkContext());
  }, [dispatch]);

  return {
    workContext,
    activeId,
    activeType,
    setContext,
    switchToProject,
    switchToTag,
    clearContext,
  };
};

export default useWorkContext;
