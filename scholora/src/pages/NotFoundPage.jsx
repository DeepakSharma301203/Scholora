import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center">
      <h1 className="text-6xl font-extrabold text-blue-600 md:text-9xl">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-gray-800 md:text-4xl">Page Not Found</h2>
      <p className="mt-4 max-w-md text-gray-600">
        Sorry, we couldn't find the page you’re looking for. It might have been moved, deleted, or maybe you just mistyped the URL.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition-transform hover:scale-105"
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
