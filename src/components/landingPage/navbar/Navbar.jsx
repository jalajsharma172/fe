import React, { useState, useEffect } from 'react';
import earthIcon from "../../../assets/earth.svg";
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext-simple.jsx';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, isRegistered, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/heatmap", label: "Heatmap" },
    { to: "/data", label: "Data" },
    { to: "/about", label: "About" },
    ...(isAuthenticated && isRegistered ? [{ to: "/dashboard", label: "Dashboard" }] : [])
  ];

  const getStartedLink = () => {
    if (isAuthenticated && isRegistered) {
      return "/dashboard";
    } else if (isAuthenticated && !isRegistered) {
      return "/registration";
    } else {
      return "/auth";
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-2 bg-black/80 backdrop-blur-md border-b border-white/10' 
        : 'py-4 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={earthIcon} 
              alt="EchoNet" 
              className="w-8 h-8 object-contain filter invert transition-transform group-hover:scale-110" 
            />
            <span className="text-white font-bold text-xl lg:text-2xl">EchoNet</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'bg-white/20 text-white font-semibold'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link
                  to={getStartedLink()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-6 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  {isRegistered ? 'Dashboard' : 'Complete Setup'}
                </Link>
                <button
                  onClick={logout}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="bg-white text-black font-semibold py-2 px-6 rounded-full hover:bg-gray-200 transition-colors"
              >
                Connect Wallet
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white mt-1 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white mt-1 transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === link.to
                      ? 'bg-white/20 text-white font-semibold'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Auth Button */}
              <div className="pt-2 border-t border-white/10 mt-2">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <Link
                      to={getStartedLink()}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg text-center"
                    >
                      {isRegistered ? 'Dashboard' : 'Complete Setup'}
                    </Link>
                    <button
                      onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                      className="block w-full text-white/80 py-2 px-4 text-left hover:text-white"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full bg-white text-black font-semibold py-3 px-4 rounded-lg text-center"
                  >
                    Connect Wallet
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;