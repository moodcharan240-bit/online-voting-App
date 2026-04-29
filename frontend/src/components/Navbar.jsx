import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Vote, LogOut, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary-600 p-2 rounded-lg">
              <Vote className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">VoteCast</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link to="/results" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium transition-colors">
              <BarChart3 className="h-4 w-4" />
              <span>Results</span>
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-200">
                {user.isAdmin && (
                  <Link to="/admin" className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors">Admin Panel</Link>
                )}
                <Link to="/vote" className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors">Vote</Link>
                <span className="text-sm font-medium text-slate-700">Hello, {user.name}</span>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-slate-200">
                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-primary-700 transition-all active:scale-95">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
