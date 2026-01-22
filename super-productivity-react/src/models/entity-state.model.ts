// Entity state type for normalized data structures
// Replaces @ngrx/entity EntityState in React version

export interface EntityState<T> {
  ids: string[];
  entities: Record<string, T>;
}

export function createEntityState<T>(): EntityState<T> {
  return {
    ids: [],
    entities: {},
  };
}
