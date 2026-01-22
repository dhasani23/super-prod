import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Task } from '../../models/task.model';

// Entity adapter for normalized task state management
const tasksAdapter = createEntityAdapter<Task>({
  sortComparer: false,
});

// Initial state using entity adapter plus additional task-specific state
const initialState = tasksAdapter.getInitialState({
  currentTaskId: null as string | null,
  selectedTaskIds: [] as string[],
});

// Task slice with comprehensive task management operations
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Load tasks
    loadTasks: (state, action: PayloadAction<any[]>) => {
      tasksAdapter.setAll(state, action.payload);
    },

    // Add single task
    addTask: (state, action: PayloadAction<any>) => {
      tasksAdapter.addOne(state, action.payload);
    },

    // Add multiple tasks
    addTasks: (state, action: PayloadAction<any[]>) => {
      tasksAdapter.addMany(state, action.payload);
    },

    // Update task
    updateTask: (state, action: PayloadAction<{ id: string; changes: any }>) => {
      tasksAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload.changes,
      });
    },

    // Update multiple tasks
    updateTasks: (state, action: PayloadAction<Array<{ id: string; changes: any }>>) => {
      tasksAdapter.updateMany(state, action.payload);
    },

    // Delete task
    deleteTask: (state, action: PayloadAction<string>) => {
      tasksAdapter.removeOne(state, action.payload);
      if (state.currentTaskId === action.payload) {
        state.currentTaskId = null;
      }
    },

    // Delete multiple tasks
    deleteTasks: (state, action: PayloadAction<string[]>) => {
      tasksAdapter.removeMany(state, action.payload);
    },

    // Add subtask
    addSubTask: (state, action: PayloadAction<{ parentId: string; subTask: any }>) => {
      const parentTask = state.entities[action.payload.parentId];
      if (parentTask) {
        const subTaskIds = parentTask.subTaskIds || [];
        tasksAdapter.updateOne(state, {
          id: action.payload.parentId,
          changes: {
            subTaskIds: [...subTaskIds, action.payload.subTask.id],
          },
        });
        tasksAdapter.addOne(state, action.payload.subTask);
      }
    },

    // Remove subtask
    removeSubTask: (state, action: PayloadAction<{ parentId: string; subTaskId: string }>) => {
      const parentTask = state.entities[action.payload.parentId];
      if (parentTask) {
        const subTaskIds = (parentTask.subTaskIds || []).filter(
          (id: string) => id !== action.payload.subTaskId
        );
        tasksAdapter.updateOne(state, {
          id: action.payload.parentId,
          changes: { subTaskIds },
        });
        tasksAdapter.removeOne(state, action.payload.subTaskId);
      }
    },

    // Move task
    moveTask: (state, action: PayloadAction<any>) => {
      // Implementation depends on exact move semantics
      const { taskId, targetProjectId, targetTagId, newOrder } = action.payload;
      const task = state.entities[taskId];
      if (task) {
        tasksAdapter.updateOne(state, {
          id: taskId,
          changes: {
            projectId: targetProjectId,
            tagIds: targetTagId ? [targetTagId] : task.tagIds,
          },
        });
      }
    },

    // Set current task (for time tracking)
    setCurrentTask: (state, action: PayloadAction<string | null>) => {
      state.currentTaskId = action.payload;
    },

    // Start task
    startTask: (state, action: PayloadAction<string>) => {
      state.currentTaskId = action.payload;
      const task = state.entities[action.payload];
      if (task) {
        tasksAdapter.updateOne(state, {
          id: action.payload,
          changes: {
            timeSpentOnDay: task.timeSpentOnDay || {},
            isDone: false,
          },
        });
      }
    },

    // Pause task
    pauseTask: (state, action: PayloadAction<string>) => {
      if (state.currentTaskId === action.payload) {
        state.currentTaskId = null;
      }
    },

    // Update time spent on task
    updateTimeSpent: (state, action: PayloadAction<{ id: string; timeSpent: number }>) => {
      const task = state.entities[action.payload.id];
      if (task) {
        tasksAdapter.updateOne(state, {
          id: action.payload.id,
          changes: {
            timeSpent: (task.timeSpent || 0) + action.payload.timeSpent,
          },
        });
      }
    },

    // Toggle task done status
    toggleTaskDone: (state, action: PayloadAction<string>) => {
      const task = state.entities[action.payload];
      if (task) {
        tasksAdapter.updateOne(state, {
          id: action.payload,
          changes: {
            isDone: !task.isDone,
          },
        });
      }
    },

    // Update task order
    updateTaskOrder: (state, action: PayloadAction<{ projectId: string; taskIds: string[] }>) => {
      // Update task ordering for a project
      // Implementation depends on exact Angular behavior
    },
  },
});

export const {
  loadTasks,
  addTask,
  addTasks,
  updateTask,
  updateTasks,
  deleteTask,
  deleteTasks,
  addSubTask,
  removeSubTask,
  moveTask,
  setCurrentTask,
  startTask,
  pauseTask,
  updateTimeSpent,
  toggleTaskDone,
  updateTaskOrder,
} = taskSlice.actions;

// Export entity adapter selectors
export const taskSelectors = tasksAdapter.getSelectors();

export default taskSlice.reducer;
