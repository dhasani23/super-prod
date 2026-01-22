import { useParams } from 'react-router-dom';

/**
 * Tag Task Page Component
 * Displays tasks for a specific tag
 */
function TagTaskPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="tag-task-page">
      <h1>Tag Tasks: {id}</h1>
      <p>Tag task list - to be implemented</p>
    </div>
  );
}

export default TagTaskPage;
