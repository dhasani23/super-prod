import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemText, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTags, useProjects } from '../../hooks';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Sidebar Component
 * Navigation drawer with projects and tags
 */
export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { activeProjects } = useProjects();
  const { allTags } = useTags();

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 250 }} role="presentation">
        <List>
          <ListItem>
            <ListItemText primary="Projects" />
          </ListItem>
          {activeProjects.map((project) => (
            <ListItem key={project.id} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(`/project/${project.id}/tasks`);
                  onClose();
                }}
              >
                <ListItemText primary={project.title} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <List>
          <ListItem>
            <ListItemText primary="Tags" />
          </ListItem>
          {allTags.map((tag) => (
            <ListItem key={tag.id} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(`/tag/${tag.id}/tasks`);
                  onClose();
                }}
              >
                <ListItemText primary={tag.title} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
