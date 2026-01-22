import React from 'react';
import { Navigate } from 'react-router-dom';
import {
  useValidProjectIdGuard,
  useValidTagIdGuard,
  useFocusOverlayGuard,
} from '../hooks/useRouteGuards';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireValidProjectId?: boolean;
  requireValidTagId?: boolean;
  checkFocusOverlay?: boolean;
}

/**
 * Protected Route Component
 * Applies route guards to protect routes based on conditions
 * Replaces Angular CanActivate guards
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireValidProjectId = false,
  requireValidTagId = false,
  checkFocusOverlay = false,
}) => {
  const projectGuard = useValidProjectIdGuard();
  const tagGuard = useValidTagIdGuard();
  const focusGuard = useFocusOverlayGuard();

  // Check project ID validity
  if (requireValidProjectId && !projectGuard.isValid) {
    return <Navigate to="/" replace />;
  }

  // Check tag ID validity
  if (requireValidTagId && !tagGuard.isValid) {
    return <Navigate to="/" replace />;
  }

  // Check focus overlay (if applicable)
  if (checkFocusOverlay && !focusGuard.canActivate) {
    // Don't navigate, just prevent rendering
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
