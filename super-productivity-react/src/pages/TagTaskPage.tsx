import { useParams } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import TaskList from '../components/tasks/TaskList';
import { useTasksByTag, useTag } from '../hooks';

/**
 * Tag Task Page Component
 * Displays tasks for a specific tag
 */
function TagTaskPage() {
  const { id } = useParams<{ id: string }>();
  const { tag } = useTag(id || '');
  const tasks = useTasksByTag(id || '');

  return (
    <MainLayout>
      <TaskList tasks={tasks} title={tag?.title || 'Tasks'} />
    </MainLayout>
  );
}

export default TagTaskPage;
