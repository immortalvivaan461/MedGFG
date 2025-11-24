import React, { useState } from "react";
import axios from "axios";

export default function PatientForm() {
  //Taking Input using useState at once
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    gender: "Male",
    age: "",
    agree: false,
  });

  //other useStates
  const [loading, setLoading] = useState(false); //Loader
  const [otpSent, setOtpSent] = useState(false); //OtpSender
  const [status, setStatus] = useState(null); //form Statues

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  // STEP 1: Send OTP
  const handleSendOtp = async () => {
    if (!formData.email || !formData.phone) {
      alert("Please enter email and phone first!");
      return;
    }
    try {
      setLoading(true);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/signup`,
        {
          role: "patient",
          email: formData.email,
          phone: formData.phone,
          fullname: formData.fullname,
          gender: formData.gender,
          age: formData.age,
          password: formData.password,
        }
      );
      setOtpSent(true);
      alert(data.message || "OTP sent successfully!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setStatus("mismatch");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/verify-otp`,
        {
          role: "patient",
          email: formData.email,
          otp: formData.otp,
        }
      );

      alert(data.message || "Account verified successfully!");
      setStatus("success");
      setFormData({
        fullname: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        otp: "",
        gender: "Male",
        age: "",
        agree: false,
      });
      setOtpSent(false);
    } catch (error) {
      console.error(error);
      setStatus("error");
      alert(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
      <form onSubmit={handleVerifyOtp} className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Full Name
          </label>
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
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Phone Number
          </label>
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

        {/* Email + OTP */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Email
          </label>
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
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {otpSent ? "Resend" : "Send OTP"}
            </button>
          </div>
        </div>

        {/* OTP Input */}
        {otpSent && (
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Enter OTP
            </label>
            <input
              type="text"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="6-digit OTP"
              maxLength={6}
              required
              className="w-full border border-gray-300 rounded-lg p-3 text-center tracking-widest focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        )}

        {/* Passwords */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="********"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        {/* Gender + Age */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Gender
            </label>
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
              Age
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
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
          <label>
            I agree to the{" "}
            <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
              Terms & Privacy Policy
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!otpSent || loading}
          className={`w-full py-3 rounded-xl text-white text-lg font-semibold transition-all duration-300 ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Verifying..." : "Verify & Create Account"}
        </button>

        {/* Feedback */}
        {status === "success" && (
          <p className="mt-4 text-green-600 text-center">
            ✅ Account verified successfully!
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-red-600 text-center">
            ❌ OTP verification failed.
          </p>
        )}
        {status === "mismatch" && (
          <p className="mt-4 text-red-600 text-center">
            ⚠️ Passwords do not match!
          </p>
        )}
      </form>
    </div>
  );
}
