import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="text-xl font-bold text-green-600">
          SmartRecipe
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-green-600 transition">
            Home
          </Link>
          <Link to="/favorites" className="hover:text-green-600 transition">
            Favorites
          </Link>
          <Link to="/about" className="hover:text-green-600 transition">
            About
          </Link>
        </div>

        {/* RIGHT ACTION */}
        <button className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-700 transition">
          Login
        </button>
      </div>
    </nav>
  );
}