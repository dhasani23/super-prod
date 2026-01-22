import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  addTag,
  updateTag,
  deleteTag,
  loadTags,
} from '../store/slices/tagSlice';
import {
  selectAllTagsFromRoot,
  selectTagById,
  selectCurrentTag,
} from '../store/selectors/tagSelectors';

/**
 * Custom hook for tag operations
 * Replaces Angular TagService
 */
export const useTags = () => {
  const dispatch = useAppDispatch();
  const allTags = useAppSelector(selectAllTagsFromRoot);
  const currentTag = useAppSelector(selectCurrentTag);

  const createTag = useCallback(
    (tag: any) => {
      dispatch(addTag(tag));
    },
    [dispatch]
  );

  const updateTagById = useCallback(
    (id: string, changes: any) => {
      dispatch(updateTag({ id, changes }));
    },
    [dispatch]
  );

  const removeTag = useCallback(
    (id: string) => {
      dispatch(deleteTag(id));
    },
    [dispatch]
  );

  const loadAllTags = useCallback(() => {
    // Load from persistence
  }, [dispatch]);

  return {
    allTags,
    currentTag,
    createTag,
    updateTag: updateTagById,
    removeTag,
    loadTags: loadAllTags,
  };
};

/**
 * Hook for single tag by ID
 */
export const useTag = (id: string) => {
  const tag = useAppSelector((state) => selectTagById(id)(state));
  const dispatch = useAppDispatch();

  const update = useCallback(
    (changes: any) => {
      dispatch(updateTag({ id, changes }));
    },
    [dispatch, id]
  );

  return { tag, update };
};

export default useTags;
