import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "About Us", path: "/about" },
    { name: "Our Mission", path: "/mission" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-5 py-3">

          {/* Logo */}
          <Link to="/" className="text-xl font-semibold">
            <span className="text-blue-600">Medi</span>Care
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-7 max-[950px]:space-x-3">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium hover:text-blue-600 transition ${
                    isActive ? "text-blue-600" : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* Login */}
            <div className="flex gap-2">
              <Link
                to="/login"
                className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-2xl text-sm font-medium hover:bg-blue-600 hover:text-white transition"
              >
                Login
              </Link>

              {/* Get Started */}
              <Link
                to="/signup"
                className="px-4 py-1.5 bg-blue-600 text-white rounded-2xl text-sm font-medium hover:bg-blue-700 transition"
              >
                Get Started
              </Link>
            </div>
           
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute top-0 right-0 h-full w-64 bg-white shadow-lg p-6 flex flex-col space-y-5 transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button onClick={() => setMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium py-2 ${
                    isActive ? "text-blue-600" : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* Login & Get Started */}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-center hover:bg-blue-600 hover:text-white transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-center hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
