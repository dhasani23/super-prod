import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TaskState } from '../rootState';

// Initial state matching Angular's task state structure
const initialState: TaskState = {
  ids: [],
  entities: {},
  currentTaskId: null,
};

// Task slice using Redux Toolkit
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Task CRUD operations - implementations will be added during migration
    addTask: (state, action: PayloadAction<any>) => {
      // TODO: Implement during task feature migration
    },
    updateTask: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      // TODO: Implement during task feature migration
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      // TODO: Implement during task feature migration
    },
    addSubTask: (state, action: PayloadAction<{ parentId: string; subTask: any }>) => {
      // TODO: Implement during task feature migration
    },
    removeSubTask: (state, action: PayloadAction<{ parentId: string; subTaskId: string }>) => {
      // TODO: Implement during task feature migration
    },
    moveTask: (state, action: PayloadAction<any>) => {
      // TODO: Implement during task feature migration
    },
    setCurrentTask: (state, action: PayloadAction<string | null>) => {
      state.currentTaskId = action.payload;
    },
    startTask: (state, action: PayloadAction<string>) => {
      // TODO: Implement during task feature migration
    },
    pauseTask: (state, action: PayloadAction<string>) => {
      // TODO: Implement during task feature migration
    },
    updateTimeSpent: (state, action: PayloadAction<{ id: string; timeSpent: number }>) => {
      // TODO: Implement during task feature migration
    },
    loadTasks: (state, action: PayloadAction<any[]>) => {
      // TODO: Implement during task feature migration
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  addSubTask,
  removeSubTask,
  moveTask,
  setCurrentTask,
  startTask,
  pauseTask,
  updateTimeSpent,
  loadTasks,
} = taskSlice.actions;

export default taskSlice.reducer;
