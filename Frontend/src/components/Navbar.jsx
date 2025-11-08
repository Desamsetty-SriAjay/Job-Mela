import React, { useState } from 'react';
import { Link, NavLink } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className='min-h-16 bg-black px-4 sm:px-6 py-4 text-white border-b border-gray-700'>
      <div className='max-w-7xl mx-auto w-full flex justify-between items-center'>
        {/* Logo */}
        <div className='flex items-center'>
          <p className='text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-violet-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(167,139,250,0.7)] hover:drop-shadow-[0_0_25px_rgba(167,139,250,0.9)] transition-all duration-300 hover:scale-105'>
            Job Mela
          </p>
        </div>

        {/* Desktop Navigation - hidden on mobile */}
        <div className='hidden md:flex items-center gap-6 lg:gap-8'>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `transition-all duration-300 font-medium hover:text-white px-3 py-2 rounded-lg ${
                isActive 
                  ? 'text-white bg-gray-800' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            Home
          </NavLink>
          
          <NavLink 
            to="/resume-analyzer" 
            className={({ isActive }) => 
              `transition-all duration-300 font-medium hover:text-white px-3 py-2 rounded-lg ${
                isActive 
                  ? 'text-white bg-gray-800' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            Resume Analyzer
          </NavLink>
          
          <NavLink 
            to="/jobs" 
            className={({ isActive }) => 
              `transition-all duration-300 font-medium hover:text-white px-3 py-2 rounded-lg ${
                isActive 
                  ? 'text-white bg-gray-800' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            Jobs
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink 
                to="/postjob"
                className={({ isActive }) => 
                  `transition-all duration-300 font-medium hover:text-white px-3 py-2 rounded-lg ${
                    isActive 
                      ? 'text-white bg-gray-800' 
                      : 'text-gray-300 hover:bg-gray-800'
                  }`
                }
              >
                Post Job
              </NavLink>
              
              <NavLink 
                to="/my-applications"
                className={({ isActive }) => 
                  `transition-all duration-300 font-medium hover:text-white px-3 py-2 rounded-lg ${
                    isActive 
                      ? 'text-white bg-gray-800' 
                      : 'text-gray-300 hover:bg-gray-800'
                  }`
                }
              >
                My Applications
              </NavLink>
            </>
          )}

          {/* Conditional rendering based on auth status */}
          {isAuthenticated ? (
            <div className="flex items-center">
              <button 
                onClick={handleLogout}
                className='px-4 py-2 bg-red-600 font-semibold rounded-lg text-white hover:bg-red-700 transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-red-400 shadow-lg hover:shadow-xl text-sm lg:text-base'
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className='px-4 py-2 bg-white font-semibold rounded-lg text-black hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-gray-300 shadow-lg hover:shadow-xl text-sm lg:text-base'>
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className='md:hidden flex items-center'>
          <button 
            onClick={toggleMenu}
            className='p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors duration-200'
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <span className='text-white text-xl font-bold'>✕</span>
            ) : (
              <span className='text-white text-xl font-bold'>☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - shown when menu is open */}
      {isMenuOpen && (
        <div className='md:hidden bg-black border-t border-gray-700 mt-4 py-4 px-4 rounded-lg'>
          <div className='flex flex-col gap-4'>
            <NavLink 
              to="/" 
              onClick={closeMenu}
              className={({ isActive }) => 
                `transition-all duration-300 font-medium hover:text-white px-3 py-3 rounded-lg ${
                  isActive 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/resume-analyzer" 
              onClick={closeMenu}
              className={({ isActive }) => 
                `transition-all duration-300 font-medium hover:text-white px-3 py-3 rounded-lg ${
                  isActive 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              Resume Analyzer
            </NavLink>
            
            <NavLink 
              to="/jobs" 
              onClick={closeMenu}
              className={({ isActive }) => 
                `transition-all duration-300 font-medium hover:text-white px-3 py-3 rounded-lg ${
                  isActive 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              Jobs
            </NavLink>

            {isAuthenticated && (
              <>
                <NavLink 
                  to="/postjob"
                  onClick={closeMenu}
                  className={({ isActive }) => 
                    `transition-all duration-300 font-medium hover:text-white px-3 py-3 rounded-lg ${
                      isActive 
                        ? 'text-white bg-gray-800' 
                        : 'text-gray-300 hover:bg-gray-800'
                    }`
                  }
                >
                  Post Job
                </NavLink>
                
                <NavLink 
                  to="/my-applications"
                  onClick={closeMenu}
                  className={({ isActive }) => 
                    `transition-all duration-300 font-medium hover:text-white px-3 py-3 rounded-lg ${
                      isActive 
                        ? 'text-white bg-gray-800' 
                        : 'text-gray-300 hover:bg-gray-800'
                    }`
                  }
                >
                  My Applications
                </NavLink>
              </>
            )}

            {/* Mobile Auth Buttons */}
            <div className='pt-2 border-t border-gray-700'>
              {isAuthenticated ? (
                <button 
                  onClick={() => {
                    handleLogout();
                    closeMenu();
                  }}
                  className='w-full px-4 py-3 bg-red-600 font-semibold rounded-lg text-white hover:bg-red-700 transition-all duration-300 border-2 border-transparent hover:border-red-400 shadow-lg hover:shadow-xl'
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" onClick={closeMenu} className="block">
                  <button className='w-full px-4 py-3 bg-white font-semibold rounded-lg text-black hover:bg-gray-100 transition-all duration-300 border-2 border-transparent hover:border-gray-300 shadow-lg hover:shadow-xl'>
                    Login
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;