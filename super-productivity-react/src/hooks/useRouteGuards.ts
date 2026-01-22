import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppSelector } from '../store';
import { selectActiveWorkContextId } from '../store/selectors/workContextSelectors';

/**
 * Route guard hook: Active Work Context Guard
 * Ensures a work context (project or tag) is active
 * Redirects to default start page if not
 */
export const useActiveWorkContextGuard = () => {
  const navigate = useNavigate();
  const activeContextId = useAppSelector(selectActiveWorkContextId);

  useEffect(() => {
    if (!activeContextId) {
      // TODO: Implement default start page redirect
      console.warn('No active work context, should redirect to default page');
    }
  }, [activeContextId, navigate]);

  return { hasActiveContext: !!activeContextId };
};

/**
 * Route guard hook: Valid Project ID Guard
 * Validates that the project ID in route params exists
 */
export const useValidProjectIdGuard = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const projects = useAppSelector((state) => state.projects);

  useEffect(() => {
    if (id && !projects.entities[id]) {
      console.warn(`Invalid project ID: ${id}, redirecting...`);
      navigate('/');
    }
  }, [id, projects.entities, navigate]);

  return { isValid: !id || !!projects.entities[id] };
};

/**
 * Route guard hook: Valid Tag ID Guard
 * Validates that the tag ID in route params exists
 */
export const useValidTagIdGuard = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const tags = useAppSelector((state) => state.tags);

  useEffect(() => {
    if (id && !tags.entities[id]) {
      console.warn(`Invalid tag ID: ${id}, redirecting...`);
      navigate('/');
    }
  }, [id, tags.entities, navigate]);

  return { isValid: !id || !!tags.entities[id] };
};

/**
 * Route guard hook: Focus Overlay Open Guard
 * Checks if focus overlay is active and handles accordingly
 */
export const useFocusOverlayGuard = () => {
  // TODO: Implement when focus mode feature is migrated
  const isFocusOverlayOpen = false; // Will be from Redux state

  return { canActivate: !isFocusOverlayOpen };
};

export default {
  useActiveWorkContextGuard,
  useValidProjectIdGuard,
  useValidTagIdGuard,
  useFocusOverlayGuard,
};
