// src/components/UI/DashboardFooter.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function DashboardFooter() {
    return (
        <footer className="bg-white border-t py-3 px-4 flex items-center justify-between text-sm text-gray-600">
            <div>© 2025 MediCare</div>
            <div className="flex items-center gap-4">
                <Link to="/help" className="hover:underline">Help</Link>
                <Link to="/terms" className="hover:underline">Terms</Link>
                <Link to="/report" className="hover:underline">Report Issue</Link>
            </div>
        </footer>
    );
}
