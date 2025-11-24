// src/components/UI/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
    const links = [
        { to: "/dashboard/patient", label: "Dashboard", icon: "🏠" },
        { to: "/dashboard/patient/orders", label: "Order Medicines", icon: "💊" },
        { to: "/dashboard/patient/appointments", label: "Book Appointments", icon: "📅" },
        { to: "/dashboard/patient/nearby", label: "Nearby Hospitals & Pharmacies", icon: "📍" },
        { to: "/dashboard/patient/payments", label: "Payments Records", icon: "💳" },
    ];

    return (
        <>
            {/* overlay */}
            <div
                className={`fixed inset-0 bg-black/40 z-30 lg:hidden transition-opacity ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={onClose}
            />

            <aside
                className={`fixed z-40 top-0 left-0 h-full w-64 bg-white border-r transform transition-transform
                    ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
            >
                <div className="p-4 border-b flex items-center gap-3">
                    <img src="/src/assets/avatar-placeholder.png" alt="User" className="w-12 h-12 rounded-full object-cover" />
                    <div>
                        <div className="font-semibold text-sm">Adam Stark</div>
                        <div className="text-xs text-gray-500">Patient Id: 1242124</div>
                    </div>
                </div>

                <nav className="p-4 space-y-1">
                    {links.map((l) => (
                        <NavLink
                            to={l.to}
                            key={l.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-md text-sm ${isActive ? "bg-sky-50 text-sky-600" : "text-gray-700 hover:bg-gray-50"}`
                            }
                            onClick={() => {
                                if (window.innerWidth < 992 && onClose) onClose();
                            }}
                        >
                            <span className="w-6 text-center">{l.icon}</span>
                            <span>{l.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto p-4 border-t text-sm text-gray-500">
                    © 2025 MediCare
                </div>
            </aside>
        </>
    );
}
