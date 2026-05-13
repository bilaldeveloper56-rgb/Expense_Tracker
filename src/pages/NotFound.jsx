import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <h1 className="text-6xl font-bold text-blue-600 mb-3">
        404
      </h1>

      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h2>

      <p className="text-gray-500 mb-6 max-w-sm">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <div className="flex gap-3">
        
        <Link
          to="/"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Go Home
        </Link>

        <button
          onClick={() => window.history.back()}
          className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
        >
          Go Back
        </button>

      </div>

    </div>
  );
}