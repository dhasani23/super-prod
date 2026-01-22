import React from 'react';
import { List, Paper, Typography, Box } from '@mui/material';
import TaskListItem from './TaskListItem';

interface TaskListProps {
  tasks: any[];
  title?: string;
  onTaskClick?: (taskId: string) => void;
}

/**
 * Task List Component
 * Displays a list of tasks
 */
export const TaskList: React.FC<TaskListProps> = ({ tasks, title, onTaskClick }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">No tasks</Typography>
      </Paper>
    );
  }

  return (
    <Box>
      {title && (
        <Typography variant="h6" sx={{ mb: 2 }}>
          {title}
        </Typography>
      )}
      <Paper>
        <List>
          {tasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onClick={() => onTaskClick?.(task.id)}
            />
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default TaskList;
