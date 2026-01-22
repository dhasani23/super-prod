// React/Redux version - simplified action filtering without Angular dependency injection

/**
 * NOTE: In React/Redux Toolkit, we don't use RxJS observables for actions.
 * Action filtering and middleware should be implemented using Redux middleware.
 * 
 * For React version:
 * - Use Redux middleware to filter actions based on meta.isRemote
 * - Use createListenerMiddleware from Redux Toolkit for side effects
 * - Implement action filtering in middleware layer
 */

export interface ActionWithMeta {
  type: string;
  payload?: any;
  meta?: {
    isRemote?: boolean;
    [key: string]: any;
  };
}

/**
 * Helper to check if action is local (not from remote sync)
 */
export const isLocalAction = (action: ActionWithMeta): boolean => {
  return !action.meta?.isRemote;
};

/**
 * Helper to check if action is remote (from sync operations)
 */
export const isRemoteAction = (action: ActionWithMeta): boolean => {
  return !!action.meta?.isRemote;
};
