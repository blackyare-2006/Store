import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";


function Header() {
  // Get cart items from Redux
  const numberOfitem = useSelector((state) => state.cart.items);

  // Mobile menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    
    <header className="fixed top-0 left-0 w-full bg-cyan-600 z-50 shadow-md">
              {/* Top Bar */}
      <div className="flex justify-between items-center px-4 lg:px-10 py-3">
        

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl lg:text-4xl font-bold hover:text-cyan-100">
            <span className="text-white">BOOK</span>-HAVEN
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-10 font-semibold text-white items-center">
          <Link to="/">Home</Link>
          <Link to="/product">Our BOOKS</Link>
          <Link to="/About">About</Link>
          <Link to="/Contant">Contact Us</Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex gap-2">
          <button className="bg-indigo-700 text-white px-5 py-1 rounded-md">
            Login
          </button>
          <button className="bg-indigo-700 text-white px-5 py-1 rounded-md">
            Sign Up
          </button>
        </div>

        {/* Right Icons & Mobile Menu Button */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link to="/Cart" className="relative">
            <FaShoppingCart className="text-2xl lg:text-3xl text-white" />
            {numberOfitem.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {numberOfitem.length}
              </span>
            )}
          </Link>

          {/* Hamburger Button (Mobile) */}
          <button
            className="lg:hidden text-white text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-cyan-700 text-white flex flex-col items-center gap-4 py-4">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/product" onClick={() => setMenuOpen(false)}>Our BOOKS</Link>
          <Link to="/About" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/Contant" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          <button className="bg-indigo-700 px-6 py-1 rounded-md">Login</button>
          <button className="bg-indigo-700 px-6 py-1 rounded-md">Sign Up</button>
        </div>




      )}


      
    </header>
    
  );
}

export default Header;
