import React, { useState, useEffect } from 'react';
import TaskForm from '../TaskForm/TaskForm';
import TaskList from '../TaskList/TaskList';
import { taskAPI } from '../Services/api';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getAllTasks();
      setTasks(response.data);
      setError('');
    } catch (error) {
      setError('Failed to fetch tasks');
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await taskAPI.createTask(taskData);
      await fetchTasks();
      setShowForm(false);
      setError('');
    } catch (error) {
      setError('Failed to create task');
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await taskAPI.updateTask(editingTask._id, taskData);
      await fetchTasks();
      setEditingTask(null);
      setError('');
    } catch (error) {
      setError('Failed to update task');
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(taskId);
        await fetchTasks();
        setError('');
      } catch (error) {
        setError('Failed to delete task');
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(false);
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  const cancelCreate = () => {
    setShowForm(false);
  };

  return (
    <div className="home">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary"
          disabled={showForm}
        >
          Add New Task
        </button>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="main-content">
        <div className="content-section">
          {showForm && (
            <TaskForm
              key="create-form" 
              onSave={handleCreateTask}
              onCancel={cancelCreate}
              isEditing={false}
            />
          )}

          {editingTask && (
            <TaskForm
              key={editingTask._id} 
              task={editingTask}
              onSave={handleUpdateTask}
              onCancel={cancelEdit}
              isEditing={true}
            />
          )}

          {!showForm && !editingTask && (
            <TaskList
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={handleDeleteTask}
              loading={loading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;