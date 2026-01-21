import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
       
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        
        {/* Left - Logo */}
        <div className="flex-1">
          <Link
            to="/"
            className="text-xl font-semibold text-gray-900"
          >
            CA Monk
          </Link>
        </div>

        {/* Center - Menu */}
        <div className="flex flex-1 justify-center">
          <ul className="flex items-center gap-10 text-sm font-medium text-gray-700">
            <li className="cursor-pointer hover:text-black">Tools</li>
            <li className="cursor-pointer hover:text-black">Practice</li>
            <li className="cursor-pointer hover:text-black">Events</li>
            <li className="cursor-pointer hover:text-black">Job Board</li>
            <li className="cursor-pointer hover:text-black">Points</li>
          </ul>
        </div>

        {/* Right - Profile */}
        <div className="flex-1 flex justify-end">
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">
            Profile
          </button>
        </div>

      </div>
    </nav>
  );
}
