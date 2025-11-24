// src/hoc/PublicLayout.jsx
import React from "react";
import Navbar from "../components/UI/Navbar";
import Footer from "../components/UI/Footer";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-15 pb-8 border">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
