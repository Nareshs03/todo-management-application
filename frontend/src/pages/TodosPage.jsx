import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTodos } from '../services/api';
import DashboardStats from '../components/DashboardStats';
import TodoCard from '../components/TodoCard';
import TodoFilters from '../components/TodoFilters';
import Spinner from '../components/ui/Spinner';
import Button from '../components/ui/Button';
import { FiPlus, FiInbox, FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TodosPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sort: 'newest'
  });

  const fetchTodos = async (currentFilters) => {
    try {
      setLoading(true);
      const response = await getTodos(currentFilters);
      setTodos(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError('Failed to load tasks. Please try again later.');
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTodos(filters);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [filters]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
        <p className="mt-4 text-slate-500 font-medium">Loading your tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <FiAlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong</h2>
        <p className="text-slate-600 mb-6">{error}</p>
        <Button onClick={() => fetchTodos(filters)}>Try Again</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Tasks</h1>
          <p className="text-slate-500 mt-1">Manage your day efficiently</p>
        </div>
        <Link to="/todo">
          <Button className="w-full sm:w-auto">
            <FiPlus className="mr-2" /> Add New Task
          </Button>
        </Link>
      </div>

      <DashboardStats todos={todos} />

      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">All Tasks</h2>
        <TodoFilters filters={filters} setFilters={setFilters} />
      </div>

      {todos.length === 0 ? (
        <div className="card p-12 flex flex-col items-center justify-center text-center border-dashed border-2 border-slate-300">
          <div className="bg-slate-100 p-4 rounded-full mb-4">
            <FiInbox className="w-12 h-12 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">No tasks found</h3>
          <p className="text-slate-500 max-w-sm mb-6">
            You don't have any tasks right now. Get started by creating a new one!
          </p>
          <Link to="/todo">
            <Button>
              <FiPlus className="mr-2" /> Create First Task
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todos.map(todo => (
            <TodoCard key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodosPage;
