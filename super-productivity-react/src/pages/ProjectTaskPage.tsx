import { useParams } from 'react-router-dom';

/**
 * Project Task Page Component
 * Displays tasks for a specific project
 */
function ProjectTaskPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="project-task-page">
      <h1>Project Tasks: {id}</h1>
      <p>Project task list - to be implemented</p>
    </div>
  );
}

export default ProjectTaskPage;
