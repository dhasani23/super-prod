import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Eager-loaded pages
import ProjectTaskPage from '../pages/ProjectTaskPage';
import TagTaskPage from '../pages/TagTaskPage';

// Lazy-loaded pages (code splitting)
const ConfigPage = lazy(() => import('../pages/ConfigPage'));
const SearchPage = lazy(() => import('../pages/SearchPage'));

// Loading fallback
const LoadingFallback = () => <div>Loading...</div>;

/**
 * Main Router Configuration
 * Mirrors Angular app.routes.ts structure
 */
export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Config route */}
          <Route
            path="/config"
            element={
              <ProtectedRoute checkFocusOverlay>
                <ConfigPage />
              </ProtectedRoute>
            }
          />

          {/* Search route */}
          <Route
            path="/search"
            element={
              <ProtectedRoute checkFocusOverlay>
                <SearchPage />
              </ProtectedRoute>
            }
          />

          {/* Tag routes */}
          <Route
            path="/tag/:id/tasks"
            element={
              <ProtectedRoute requireValidTagId checkFocusOverlay>
                <TagTaskPage />
              </ProtectedRoute>
            }
          />

          {/* Project routes */}
          <Route
            path="/project/:id/tasks"
            element={
              <ProtectedRoute requireValidProjectId checkFocusOverlay>
                <ProjectTaskPage />
              </ProtectedRoute>
            }
          />

          {/* Default route */}
          <Route path="/" element={<Navigate to="/tag/TODAY/tasks" replace />} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;
