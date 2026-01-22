import { useParams } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import TaskList from '../components/tasks/TaskList';
import { useTasksByProject, useProject } from '../hooks';

/**
 * Project Task Page Component
 * Displays tasks for a specific project
 */
function ProjectTaskPage() {
  const { id } = useParams<{ id: string }>();
  const { project } = useProject(id || '');
  const tasks = useTasksByProject(id || '');

  return (
    <MainLayout>
      <TaskList tasks={tasks} title={project?.title || 'Tasks'} />
    </MainLayout>
  );
}

export default ProjectTaskPage;
