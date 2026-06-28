import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getTodoById, createTodo, updateTodo, deleteTodo } from '../services/api';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { FiArrowLeft, FiTrash2, FiSave, FiCheckCircle, FiCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TodoDetailsPage = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    completed: false,
    priority: 'Medium',
    category: '',
    tags: '',
    notes: '',
    dueDate: ''
  });

  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTodo(id);
    }
  }, [id]);

  const fetchTodo = async (todoId) => {
    try {
      setLoading(true);
      const res = await getTodoById(todoId);
      const todo = res.data;
      setFormData({
        title: todo.title || '',
        description: todo.description || '',
        completed: todo.completed || false,
        priority: todo.priority || 'Medium',
        category: todo.category || '',
        tags: todo.tags ? todo.tags.join(', ') : '',
        notes: todo.notes || '',
        dueDate: todo.dueDate || ''
      });
    } catch (error) {
      toast.error('Failed to load todo details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        ...formData,
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : []
      };

      if (id) {
        await updateTodo(id, payload);
        toast.success('Task updated successfully!');
      } else {
        await createTodo(payload);
        toast.success('Task created successfully!');
      }
      navigate('/');
    } catch (error) {
      toast.error('Failed to save task');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTodo(id);
        toast.success('Task deleted successfully');
        navigate('/');
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
  };

  const toggleComplete = async () => {
    if (id) {
      try {
        const payload = { completed: !formData.completed };
        await updateTodo(id, payload);
        setFormData(prev => ({ ...prev, completed: payload.completed }));
        toast.success(payload.completed ? 'Marked as completed' : 'Marked as pending');
      } catch (error) {
        toast.error('Failed to update status');
      }
    } else {
      setFormData(prev => ({ ...prev, completed: !prev.completed }));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
        <p className="mt-4 text-slate-500 font-medium">Loading task...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
      >
        <FiArrowLeft className="mr-2" /> Back
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h1 className="text-2xl font-bold text-slate-800">
            {id ? 'Edit Task' : 'Create New Task'}
          </h1>
          <div className="flex items-center gap-3">
            {id && (
              <Button variant="danger" onClick={handleDelete} className="px-3">
                <FiTrash2 />
              </Button>
            )}
            <button 
              type="button" 
              onClick={toggleComplete}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                formData.completed 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {formData.completed ? <FiCheckCircle className="mr-2" /> : <FiCircle className="mr-2" />}
              {formData.completed ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Task Title <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Add more details about this task..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Work, Personal, Shopping"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tags (comma separated)</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. urgent, frontend, api"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="2"
              placeholder="Any additional notes..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
            ></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? <Spinner size="sm" /> : <FiSave className="mr-2" />}
              {id ? 'Save Changes' : 'Create Task'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoDetailsPage;
