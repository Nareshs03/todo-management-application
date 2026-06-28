import { Outlet, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { FiCheckSquare } from 'react-icons/fi';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/todos" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <FiCheckSquare className="w-8 h-8" />
            <span className="text-xl font-bold tracking-tight text-slate-800">TaskMaster</span>
          </Link>
          <nav>
            {/* Future nav links could go here */}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} TaskMaster. Built for excellence.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
