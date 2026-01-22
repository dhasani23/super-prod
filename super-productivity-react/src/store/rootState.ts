// Root state interface for Redux store
// Mirrors the NgRx RootState structure from Angular

export interface RootState {
  tasks: TaskState;
  projects: ProjectState;
  tags: TagState;
  config: ConfigState;
  workContext: WorkContextState;
  notes: NoteState;
  layout: LayoutState;
  boards: BoardsState;
  planner: PlannerState;
  appState: AppState;
  timeTracking: TimeTrackingState;
  menuTree: MenuTreeState;
}

// Placeholder interfaces - will be filled in during model migration
export interface TaskState {
  ids: string[];
  entities: Record<string, any>;
  currentTaskId: string | null;
}

export interface ProjectState {
  ids: string[];
  entities: Record<string, any>;
}

export interface TagState {
  ids: string[];
  entities: Record<string, any>;
}

export interface ConfigState {
  // Will be populated from global-config.model.ts
  [key: string]: any;
}

export interface WorkContextState {
  activeId: string | null;
  activeType: 'PROJECT' | 'TAG' | null;
}

export interface NoteState {
  ids: string[];
  entities: Record<string, any>;
}

export interface LayoutState {
  showSideNav: boolean;
  showRightPanel: boolean;
  [key: string]: any;
}

export interface BoardsState {
  [key: string]: any;
}

export interface PlannerState {
  [key: string]: any;
}

export interface AppState {
  [key: string]: any;
}

export interface TimeTrackingState {
  currentTime: number;
  isTracking: boolean;
  [key: string]: any;
}

export interface MenuTreeState {
  [key: string]: any;
}
