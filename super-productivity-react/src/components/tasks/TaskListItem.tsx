import React from 'react';
import {
  ListItem,
  ListItemButton,
  ListItemText,
  Checkbox,
  IconButton,
  ListItemSecondaryAction,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useTasks } from '../../hooks';

interface TaskListItemProps {
  task: any;
  onClick?: () => void;
}

/**
 * Task List Item Component
 * Single task item with checkbox and actions
 */
export const TaskListItem: React.FC<TaskListItemProps> = ({ task, onClick }) => {
  const { toggleDone, startTask } = useTasks();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleDone(task.id);
  };

  const handleStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    startTask(task.id);
  };

  return (
    <ListItem disablePadding>
      <ListItemButton onClick={onClick}>
        <Checkbox
          edge="start"
          checked={task.isDone || false}
          onClick={handleToggle}
        />
        <ListItemText
          primary={task.title}
          secondary={task.timeEstimate ? `${task.timeEstimate}m` : null}
          sx={{ textDecoration: task.isDone ? 'line-through' : 'none' }}
        />
        <ListItemSecondaryAction>
          <IconButton edge="end" onClick={handleStart} size="small">
            <PlayArrowIcon />
          </IconButton>
        </ListItemSecondaryAction>
      </ListItemButton>
    </ListItem>
  );
};

export default TaskListItem;
