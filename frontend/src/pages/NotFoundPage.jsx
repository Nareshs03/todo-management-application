import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-6xl font-bold text-slate-800 mb-4">404</h1>
      <p className="text-xl text-slate-600 mb-8">Oops! The page you are looking for doesn't exist.</p>
      <Link to="/todos">
        <Button size="lg">Go Back Home</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
