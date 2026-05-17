import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-50 p-6 dark:bg-surface-950">
      <div className="text-center">
        <h1 className="text-8xl font-extrabold text-primary-600 dark:text-primary-400">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-surface-900 dark:text-white">Page Not Found</h2>
        <p className="mt-2 text-surface-500 dark:text-surface-400">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button icon={<Home className="h-4 w-4" />}>Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
