// src/components/UI/DashboardTopbar.jsx
import React from "react";

export default function DashboardTopbar({ onToggleSidebar }) {
    return (
        <header className="h-16 flex items-center justify-between px-4 bg-white border-b">
            <div className="flex items-center gap-3">
                {/* Hamburger - visible on small screens */}
                <button
                    aria-label="Toggle sidebar"
                    onClick={onToggleSidebar}
                    className="p-2 rounded-md hover:bg-gray-100 lg:hidden"
                >
                    {/* hamburger */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>

                {/* Logo */}
                <div className="flex items-center gap-2 text-blue-600 font-semibold">
                    <span className="text-xl">+</span>
                    <span className="text-lg">MediCare</span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Notification */}
                <button className="p-2 rounded-md hover:bg-gray-100">
                    <svg className="w-5 h-5 text-sky-600" viewBox="0 0 24 24" fill="none">
                        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2z" fill="currentColor" />
                        <path d="M18 16v-5c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 10-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="currentColor" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
