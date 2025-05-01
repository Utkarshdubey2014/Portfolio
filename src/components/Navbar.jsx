import classNames from 'classnames';
import React, { useState, useEffect } from 'react';
import "../css/navbar.css";
import Sun from '../assets/Sun';
import Moon from '../assets/Moon';
import { Spin as Hamburger } from 'hamburger-react';

function Navbar({ setMode, mode }) {
  const [toggleNav, setToggleNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMode = () => {
    setMode(prevMode => prevMode === "light" ? "dark" : "light");
  };

  const closeMobileMenu = () => {
    setToggleNav(false);
  };

  const anchorStyles = classNames(
    "md:p-4 py-2 block text-[17px] font-medium transition-colors duration-200",
    {
      "text-white hover:text-yellow-300": mode === "dark",
      "text-gray-800 hover:text-blue-600": mode === "light",
    }
  );

  const liClass = classNames(
    "px-2 h-fit rounded-md transition-colors duration-200",
    {
      "hover:bg-gray-800": mode === "dark",
      "hover:bg-gray-100": mode === "light",
    }
  );

  const navClass = classNames(
    "fixed w-full z-50 transition-all duration-300",
    {
      "bg-transparent": !scrolled,
      "bg-gray-900 shadow-lg": scrolled && mode === "dark",
      "bg-white shadow-lg": scrolled && mode === "light",
    }
  );

  const mobileMenuClass = classNames(
    "w-full md:flex md:items-center md:w-auto z-50",
    {
      "absolute top-16 left-0 right-0 px-4 sm:px-10 pb-5 md:relative md:top-0 md:px-0 md:pb-0": toggleNav,
      "hidden": !toggleNav,
      "bg-gray-900": toggleNav && mode === "dark",
      "bg-white": toggleNav && mode === "light",
    }
  );

  return (
    <nav className={navClass}>
      <div className="flex items-center justify-between h-[70px] mx-auto max-w-7xl px-4 sm:px-10 md:px-8">
        <div className='logo'>
          <a className={`logo-text ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`} href="/" onClick={closeMobileMenu}>
            Utkarsh Dubey
          </a>
        </div>

        <button 
          onClick={() => setToggleNav(!toggleNav)} 
          className='md:hidden block cursor-pointer focus:outline-none'
          aria-label="Toggle menu"
        >
          <Hamburger color={mode === "dark" ? "white" : "#1f2937"} />
        </button>

        <div className={mobileMenuClass} id="menu">
          <ul className="md:flex md:items-center md:justify-between md:space-x-2">
            {['skills', 'projects', 'education', 'experience', 'certifications', 'contact'].map((item) => (
              <li key={item} className={liClass}>
                <a 
                  className={anchorStyles} 
                  href={`#${item}`}
                  onClick={closeMobileMenu}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
            
            {/* Updated Toggle Button with Hover Effects */}
            <li className="md:ml-4">
              <button 
                onClick={handleToggleMode} 
                className={classNames(
                  "p-2 rounded-full focus:outline-none transition-all duration-300",
                  {
                    "hover:bg-gray-800/20 hover:scale-110": mode === "dark",
                    "hover:bg-gray-200/60 hover:scale-110": mode === "light"
                  }
                )}
                aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
              >
                {mode === "dark" ? (
                  <Sun className="w-6 h-6 text-yellow-400 hover:text-yellow-300 transition-colors duration-300" />
                ) : (
                  <Moon className="w-6 h-6 text-gray-700 hover:text-gray-900 transition-colors duration-300" />
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;