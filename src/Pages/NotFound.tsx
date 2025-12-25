import { Link } from "react-router-dom";

export const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center">
    <h1 className="text-5xl font-bold mb-4">404</h1>
    <Link to="/" className="text-indigo-600 transition hover:underline hover:text-indigo-700">Back to Home</Link>
  </div>
);