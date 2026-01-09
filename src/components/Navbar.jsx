
import { Link } from 'react-router-dom';

const Navbar = ({ isLoggedIn, onLogin, onLogout, currentUser }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">HobbyConnect</Link>
        
        <div className="space-x-4 hidden md:flex">
          <Link to="/" className="hover:text-blue-200">Home</Link>
          <Link to="/forums" className="hover:text-blue-200">Forums</Link>
          <Link to="/blogs" className="hover:text-blue-200">Blogs</Link>
          <Link to="/tutorials" className="hover:text-blue-200">Tutorials</Link>
          <Link to="/events" className="hover:text-blue-200">Events</Link>
        </div>
        
        <div>
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Link to="/profile" className="flex items-center">
                <img 
                  src="/api/placeholder/40/40" 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full mr-2"
                />
                <span>{currentUser?.username}</span>
              </Link>
              <button 
                onClick={onLogout}
                className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-2">
              <button 
                onClick={onLogin}
                className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800"
              >
                Login
              </button>
              <button className="bg-green-600 px-4 py-2 rounded hover:bg-green-700">
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;