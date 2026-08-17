import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Page Not Found');

  return (
    <section className="py-32 flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center space-y-5">
        <div className="text-7xl font-black bg-gradient-to-br from-sky-500 to-indigo-300 bg-clip-text text-transparent font-mono">
          404
        </div>
        <h1 className="text-2xl font-bold text-navy-900">Page Not Found</h1>
        <p className="text-navy-900/50 text-sm">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-400 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
