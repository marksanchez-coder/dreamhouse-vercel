import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="text-center">
        <p className="section-label">404</p>
        <h1 className="section-title mt-3">Page not found</h1>
        <p className="mt-3 text-ink-400">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn mt-8 inline-flex">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
