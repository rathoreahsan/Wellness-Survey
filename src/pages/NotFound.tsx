import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
      <h2 className="text-3xl font-medium text-slate-800 tracking-tight">
        Page Not Found
      </h2>
      <p className="text-slate-600">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 transition-colors font-medium shadow-sm"
      >
        Go to Welcome Page
      </Link>
    </div>
  );
}
