import React from 'react';
import { Link } from 'react-router-dom';
import Badge from './ui/Badge';
import { FiCalendar, FiChevronRight } from 'react-icons/fi';
import { format } from 'date-fns';

const TodoCard = ({ todo }) => {
  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'red';
      case 'medium': return 'yellow';
      case 'low': return 'green';
      default: return 'slate';
    }
  };

  const getCategoryColor = (category) => {
    const colors = ['blue', 'purple', 'pink', 'indigo', 'slate'];
    // Simple hash to consistently assign a color based on category name
    const index = category ? category.charCodeAt(0) % colors.length : 4;
    return colors[index];
  };

  return (
    <div className={`card p-5 hover:shadow-md transition-shadow group ${todo.completed ? 'opacity-70 bg-slate-50' : 'bg-white'}`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className={`text-lg font-semibold ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
          {todo.title}
        </h3>
        <Badge color={getPriorityColor(todo.priority)}>
          {todo.priority}
        </Badge>
      </div>
      
      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
        {todo.description || 'No description provided.'}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {todo.category && (
          <Badge color={getCategoryColor(todo.category)}>
            {todo.category}
          </Badge>
        )}
        {todo.tags && todo.tags.map((tag, idx) => (
          <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center text-xs text-slate-500">
          <FiCalendar className="mr-1.5" />
          {todo.dueDate ? format(new Date(todo.dueDate), 'MMM dd, yyyy') : 'No due date'}
        </div>
        
        <Link 
          to={`/todo?id=${todo.id}`} 
          className="inline-flex items-center text-sm font-medium text-primary hover:text-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          View Details <FiChevronRight className="ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default TodoCard;
