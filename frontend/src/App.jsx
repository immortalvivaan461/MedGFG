// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import PublicLayout from "./hoc/PublicLayout";
import DashboardLayout from "./hoc/DashboardLayout";

import {
  LandingPage,
  LoginPage,
  SignupPage,
  FeaturesPage,
  AboutUs,
  OurMission,
  Contact,
  PetientDashboard,
  DoctorDashboard,
  PharmacyDashboard,
  HospitalDashboard,
} from "./Pages";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/mission" element={<OurMission />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="patient" element={<PetientDashboard />} />
        <Route path="doctor" element={<DoctorDashboard />} />
        <Route path="pharmacy" element={<PharmacyDashboard />} />
        <Route path="hospital" element={<HospitalDashboard />} />
      </Route>

      <Route path="*" element={<h2 className="p-6">Page is Under Progress</h2>} />
    </Routes>
  );
}

export default App;
