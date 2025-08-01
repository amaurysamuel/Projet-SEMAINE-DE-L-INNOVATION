import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Search, Leaf } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Leaf className="h-8 w-8 text-green-600 mr-2" />
              <div>
                <span className="font-bold text-xl text-blue-900">TUI</span>
                <span className="font-bold text-xl text-green-600 ml-1">GTG</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`text-sm font-medium hover:text-green-600 transition-colors ${location.pathname === '/' ? 'text-green-600' : 'text-gray-700'}`}>
              Home
            </Link>
            <Link to="/destinations" className={`text-sm font-medium hover:text-green-600 transition-colors ${location.pathname.includes('/destinations') ? 'text-green-600' : 'text-gray-700'}`}>
              Destinations
            </Link>
            <Link to="/eco-travel" className={`text-sm font-medium hover:text-green-600 transition-colors ${location.pathname === '/eco-travel' ? 'text-green-600' : 'text-gray-700'}`}>
              Eco Travel
            </Link>
            <Link to="/chatbot" className={`text-sm font-medium hover:text-green-600 transition-colors ${location.pathname === '/chatbot' ? 'text-green-600' : 'text-gray-700'}`}>
              Trip Planner
            </Link>
            <Link to="/about" className={`text-sm font-medium hover:text-green-600 transition-colors ${location.pathname === '/about' ? 'text-green-600' : 'text-gray-700'}`}>
              About GTG
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-green-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link 
              to={user ? "/profile" : "/login"} 
              className="flex items-center space-x-1 px-4 py-2 bg-blue-900 text-white rounded-full hover:bg-blue-800 transition-colors"
            >
              <User className="h-4 w-4" />
              <span>{user ? 'My Account' : 'Login'}</span>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 pb-6 bg-white">
            <div className="flex flex-col space-y-4">
              <Link to="/" className={`text-base font-medium px-4 py-2 ${location.pathname === '/' ? 'text-green-600' : 'text-gray-700'}`}>
                Home
              </Link>
              <Link to="/destinations" className={`text-base font-medium px-4 py-2 ${location.pathname.includes('/destinations') ? 'text-green-600' : 'text-gray-700'}`}>
                Destinations
              </Link>
              <Link to="/eco-travel" className={`text-base font-medium px-4 py-2 ${location.pathname === '/eco-travel' ? 'text-green-600' : 'text-gray-700'}`}>
                Eco Travel
              </Link>
              <Link to="/chatbot" className={`text-base font-medium px-4 py-2 ${location.pathname === '/chatbot' ? 'text-green-600' : 'text-gray-700'}`}>
                Trip Planner
              </Link>
              <Link to="/about" className={`text-base font-medium px-4 py-2 ${location.pathname === '/about' ? 'text-green-600' : 'text-gray-700'}`}>
                About GTG
              </Link>
              <Link to={user ? "/profile" : "/login"} className="text-base font-medium px-4 py-2 text-gray-700">
                {user ? 'My Account' : 'Login'}
              </Link>
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-700">
                <Search className="h-5 w-5" />
                <span>Search</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;