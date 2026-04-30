import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl text-slate-900">MERNLearn</span>
            </Link>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/courses" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                Browse Courses
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {userInfo ? (
              <>
                <Link to="/dashboard" className="text-slate-500 hover:text-slate-900 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium">
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  onClick={logoutHandler}
                  className="text-slate-500 hover:text-red-600 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
