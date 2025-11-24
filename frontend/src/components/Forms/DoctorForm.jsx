import React, { useState, useEffect } from "react";
import axios from "axios";

export default function DoctorForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    medicalLicense: "",
    specialization: "",
    experience: "",
    clinicName: "",
    gender: "Male",
    age: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ✅ Send OTP
  const handleSendOtp = async () => {
    if (!formData.email) return alert("Enter email first!");

    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/doctor/send-otp`, {
        email: formData.email,
      });
      setOtpSent(true);
      setOtpTimer(30);
    } catch (error) {
      console.error("OTP Send Error:", error);
      alert("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // ⏳ OTP Countdown
  useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpTimer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    if (formData.password !== formData.confirmPassword) {
      setStatus("mismatch");
      setLoading(false);
      return;
    }

    const otpPattern = /^[0-9]{6}$/;
    if (!otpPattern.test(formData.otp)) {
      setStatus("invalidOtp");
      setLoading(false);
      return;
    }

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/doctor/signup`, formData);
      setStatus("success");
      setFormData({
        fullname: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        otp: "",
        medicalLicense: "",
        specialization: "",
        experience: "",
        clinicName: "",
        gender: "Male",
        age: "",
        agree: false,
      });
      setOtpSent(false);
    } catch (error) {
      console.error("Error creating account:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Full Name</label>
          <input
            type="text"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            maxLength={10}
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Email + OTP Button */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Email</label>
          <div className="flex gap-2">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading || otpTimer > 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
            >
              {otpTimer > 0 ? `Wait ${otpTimer}s` : otpSent ? "Resend" : "Send OTP"}
            </button>
          </div>
        </div>

        {/* OTP */}
        {otpSent && (
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Enter OTP</label>
            <input
              type="text"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              maxLength={6}
              placeholder="6-digit OTP"
              required
              className="w-full border border-gray-300 rounded-lg p-3 text-center tracking-widest focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        )}

        {/* Password + Confirm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Password</label>
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              type="password"
              placeholder="********"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Confirm Password</label>
            <input
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              type="password"
              placeholder="********"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        {/* Medical License */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Medical License Number</label>
          <input
            name="medicalLicense"
            value={formData.medicalLicense}
            onChange={handleChange}
            type="text"
            placeholder="Enter your license number"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Specialization + Experience */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Specialization</label>
            <input
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              type="text"
              placeholder="e.g., Cardiologist"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Experience (in years)</label>
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              type="number"
              min="0"
              placeholder="e.g., 5"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        {/* Clinic */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Clinic / Hospital Name</label>
          <input
            name="clinicName"
            value={formData.clinicName}
            onChange={handleChange}
            type="text"
            placeholder="Enter clinic or hospital name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Gender + Age */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Age <span className="text-gray-500 text-sm">(Optional)</span>
            </label>
            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              type="number"
              placeholder="Enter your age"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-center text-gray-700 text-sm space-x-2">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            required
            className="w-5 h-5 accent-blue-600 cursor-pointer"
          />
          <label className="cursor-pointer">
            I confirm that the information provided is true and I agree to the{" "}
            <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
              Terms & Privacy Policy
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white text-lg font-semibold transition-all duration-300 ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Creating..." : "Create Doctor Account"}
        </button>
      </form>

      {/* Feedback */}
      {status === "success" && (
        <p className="mt-4 text-green-600 text-center animate-fade-in">
          ✅ Doctor account created successfully!
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-red-600 text-center animate-fade-in">
          ❌ Failed to create account. Please try again.
        </p>
      )}
      {status === "mismatch" && (
        <p className="mt-4 text-red-600 text-center animate-fade-in">
          ⚠️ Passwords do not match!
        </p>
      )}
      {status === "invalidOtp" && (
        <p className="mt-4 text-red-600 text-center animate-fade-in">
          ⚠️ Please enter a valid 6-digit OTP.
        </p>
      )}

      <p className="text-center text-gray-600 text-sm mt-5">
        Already have an account?{" "}
        <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
          LogIn
        </span>
      </p>
    </div>
  );
}
