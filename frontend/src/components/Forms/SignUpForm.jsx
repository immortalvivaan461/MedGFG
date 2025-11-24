import React, { useState } from "react";

import PatientForm from "./PatientForm";
import PharmacyForm from "./PharmacyForm";
import DoctorForm from "./DoctorForm";
import HospitalForm from "./HospitalForm";

export default function SignUpForm() {
  const [activeTab, setActiveTab] = useState("patient");
  const [isAnimating, setIsAnimating] = useState(false);

  const tabs = [
    { label: "Patient", key: "patient" },
    { label: "Pharmacy", key: "pharmacy" },
    { label: "Doctor", key: "doctor" },
    { label: "Hospital", key: "hospital" },
  ];

  const handleTabChange = (tabKey) => {
    if (tabKey === activeTab) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveTab(tabKey);
      setIsAnimating(false);
    }, 200); // duration of fade-out before switching
  };

  const renderForm = () => {
    switch (activeTab) {
      case "patient":
        return <PatientForm />;
      case "pharmacy":
        return <PharmacyForm />;
      case "doctor":
        return <DoctorForm />;
      case "hospital":
        return <HospitalForm />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-3xl md:my-16 md:mx-14 mx-4 shadow-lg">
      {/* Header */}
      <div className="text-center tracking-widest py-8">
        <h1 className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold text-gray-800">
          Create an Account
        </h1>
        <p className="text-gray-500 text-lg font-medium">
          Join our community to manage your health
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center border-b border-gray-300 mb-3">
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-8">
          {tabs.map((tab) => (
            <div key={tab.key} className="relative overflow-hidden">
              <button
                onClick={() => handleTabChange(tab.key)}
                className={`relative px-2 sm:px-3 md:px-5 py-2 sm:py-3 text-sm sm:text-base font-bold transition-all duration-300
                  ${activeTab === tab.key
                    ? "text-black"
                    : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black rounded-full"></span>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Form Renderer with Animation */}
      <div
        className={`pb-6 bg-white rounded-b-3xl transform transition-all duration-300 ease-in-out
          ${isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
      >
        {renderForm()}
      </div>
    </div>
  );
}
