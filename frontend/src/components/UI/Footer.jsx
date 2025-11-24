import React from "react";
import { NavLink } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-3xl font-bold mb-3">Medicare</h2>
          <p className="text-gray-100 leading-relaxed text-sm">
            Your trusted partner in digital healthcare, <br />
            available anytime, anywhere.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 tracking-wide">Contact Info</h3>
          <p className="text-gray-100 text-sm leading-relaxed">
            JhangirPuri, New Delhi, 110033 <br />
            +91 7800879801 <br />
            iamvivaan461@gmail.com
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 tracking-wide">Quick Links</h3>
          <ul className="space-y-2 text-gray-100 text-sm">
            <li>
              <NavLink
                to="/"
                className="hover:underline hover:text-gray-200 transition"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/features"
                className="hover:underline hover:text-gray-200 transition"
              >
                Features
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className="hover:underline hover:text-gray-200 transition"
              >
                Contact Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/privacy"
                className="hover:underline hover:text-gray-200 transition"
              >
                Privacy Policy
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-lg font-semibold mb-3 tracking-wide">Follow Us</h3>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="bg-[#1877F2] p-2.5 rounded-md hover:scale-110 transition-transform duration-300"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-2.5 rounded-md hover:scale-110 transition-transform duration-300"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="bg-[#0077B5] p-2.5 rounded-md hover:scale-110 transition-transform duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              className="bg-black p-2.5 rounded-md hover:scale-110 transition-transform duration-300"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 pt-6 border-t border-white/30 text-center text-gray-100 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold">Medicare</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
