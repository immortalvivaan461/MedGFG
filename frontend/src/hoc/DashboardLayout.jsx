// src/hoc/DashboardLayout.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../components/UI/Sidebar";
import DashboardTopbar from "../components/UI/DashboardTopbar";
import DashboardFooter from "../components/UI/DashboardFooter";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 992);

    useEffect(() => {
        function onResize() {
            if (window.innerWidth >= 992) setSidebarOpen(true);
            else setSidebarOpen(false);
        }
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const closeSidebar = () => setSidebarOpen(false);
    const toggleSidebar = () => setSidebarOpen((s) => !s);

    return (
        <div className="min-h-screen flex bg-gray-50">
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

            <div className={`flex-1 flex flex-col transition-all ${sidebarOpen ? "lg:ml-64" : ""}`}>
                <DashboardTopbar onToggleSidebar={toggleSidebar} />

                <div className="flex-1 p-4">
                    <Outlet />
                </div>

                <DashboardFooter />
            </div>
        </div>
    );
}
