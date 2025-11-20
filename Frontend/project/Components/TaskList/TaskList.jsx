import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete, loading }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: 'status-pending', text: 'Pending' },
      'in-progress': { class: 'status-in-progress', text: 'In Progress' },
      completed: { class: 'status-completed', text: 'Completed' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks found. Create your first task!</div>;
  }

  return (
    <div className="task-list">
      <h2>Tasks ({tasks.length})</h2>
      <div className="tasks-grid">
        {tasks.map(task => (
          <div key={task._id} className="task-card">
            <div className="task-header">
              <h3 className="task-title">{task.title}</h3>
              {getStatusBadge(task.status)}
            </div>
            
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
            
            <div className="task-meta">
              <small>Created: {formatDate(task.createdAt)}</small>
              {task.updatedAt !== task.createdAt && (
                <small>Updated: {formatDate(task.updatedAt)}</small>
              )}
            </div>

            <div className="task-actions">
              <button 
                onClick={() => onEdit(task)}
                className="btn-edit"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(task._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;