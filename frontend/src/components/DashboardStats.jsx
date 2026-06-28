import React from 'react';
import { FiCheckCircle, FiClock, FiAlertCircle, FiList } from 'react-icons/fi';

const DashboardStats = ({ todos }) => {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  
  // Calculate overdue: not completed and dueDate is in the past
  const now = new Date();
  now.setHours(0, 0, 0, 0); // Start of today
  const overdue = todos.filter(t => {
    if (t.completed || !t.dueDate) return false;
    const dueDate = new Date(t.dueDate);
    return dueDate < now;
  }).length;

  const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const statCards = [
    { title: 'Total Tasks', value: total, icon: FiList, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { title: 'Completed', value: completed, icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Pending', value: pending, icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { title: 'Overdue', value: overdue, icon: FiAlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-full ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="card p-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-700">Overall Progress</span>
          <span className="text-sm font-bold text-primary">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-primary h-2.5 rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
