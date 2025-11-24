import React from "react";
import { NavLink } from "react-router-dom";
import SignUpForm from "../components/Forms/SignUpForm";

export default function SignupPage() {
  return (
    <section>
      <div className="flex flex-col lg:flex-row">

        {/* Left Section (Hidden on tablets & mobiles) */}
        <div className="hidden lg:flex w-1/2 px-6 flex-col justify-center items-center bg-white">
          <h1 className="text-[clamp(1.8rem,4vw+0.5rem,3.8rem)] font-bold mb-4 px-1 text-center">
            Connected Healthcare. Anytime. Anywhere.
          </h1>

          <img
            src="https://res.cloudinary.com/dfqqacmzv/image/upload/v1761982307/Flux_Dev_Create_a_highly_realistic_professional_healthcare_sce_3_pn2qys.jpg"
            alt="Login_Featuring_IMG"
            className="w-[70%] rounded-4xl"
          />

          <p className="text-base md:text-lg text-center px-6">
            Your health deserves convenience, trust, and personalized care.
            Access top doctors, order medicines, and manage your health records
            all in one place.
          </p>

          <div className="flex gap-3 py-8">
            <NavLink
              to="/login"
              className="flex justify-center items-center px-4 py-1.5 border border-blue-600 text-blue-600 rounded-3xl text-xl font-medium hover:bg-blue-600 hover:text-white transition"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className="flex justify-center items-center px-4 py-1.5 bg-blue-600 text-white rounded-3xl text-xl font-medium hover:bg-blue-700 transition"
            >
              Get Started
            </NavLink>
          </div>
        </div>

        {/* Right Section (Form — full width on tablet & mobile) */}
        <div className="w-full lg:w-1/2">
          <SignUpForm />
        </div>
      </div>
    </section>
  );
}
