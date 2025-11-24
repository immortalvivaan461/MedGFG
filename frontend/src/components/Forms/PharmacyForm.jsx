import React, { useState } from "react";
import axios from "axios";

export default function PharmacyForm() {
  const [formData, setFormData] = useState({
    pharmacyName: "",
    ownerName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    pharmacyLicense: "",
    address: "",
    pincode: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Send OTP
  const handleSendOtp = async () => {
    if (!formData.email) return alert("Please enter your email first!");
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/signup`, {
        role: "pharmacy",
        email: formData.email,
        phone: formData.phone,
      });
      setOtpSent(true);
      alert("✅ OTP sent to your email!");
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("❌ Failed to send OTP");
    }
  };

  // Submit form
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
      await axios.post(`${import.meta.env.VITE_API_URL}/verify-otp`, {
        ...formData,
        role: "pharmacy",
      });
      setStatus("success");
      setFormData({
        pharmacyName: "",
        ownerName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        otp: "",
        pharmacyLicense: "",
        address: "",
        pincode: "",
        agree: false,
      });
    } catch (error) {
      console.error("Error creating pharmacy account:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Pharmacy Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Pharmacy Name
          </label>
          <input
            name="pharmacyName"
            value={formData.pharmacyName}
            onChange={handleChange}
            type="text"
            placeholder="Enter pharmacy name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Owner/Manager Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Owner / Manager Name
          </label>
          <input
            name="ownerName"
            value={formData.ownerName}
            onChange={handleChange}
            type="text"
            placeholder="Enter full name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Phone Number
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
            maxLength={10}
            placeholder="Enter phone number"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Email + Send OTP */}
        {/* <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Email Address
          </label>
          <div className="flex gap-2">
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="you@example.com"
              required
              className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <button
              type="button"
              onClick={handleSendOtp}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {otpSent ? "Resend OTP" : "Send OTP"}
            </button>
          </div>
        </div> */}

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Email
          </label>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-400">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="flex-grow p-3 outline-none"
            />
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading}
              className={`px-4 text-white text-sm font-medium transition ${loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {otpSent ? "Resend" : "Send OTP"}
            </button>
          </div>
        </div>

        {/* OTP Field */}
        {/* <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            OTP Verification Code
          </label>
          <input
            name="otp"
            value={formData.otp}
            onChange={handleChange}
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            required
            className="w-full border border-gray-300 rounded-lg p-3 text-center tracking-widest focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div> */}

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
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Confirm Password
            </label>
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

        {/* License */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Pharmacy License Number
          </label>
          <input
            name="pharmacyLicense"
            value={formData.pharmacyLicense}
            onChange={handleChange}
            type="text"
            placeholder="Enter license number"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Address + Pincode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Address
            </label>
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              type="text"
              placeholder="Enter complete address"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Pincode
            </label>
            <input
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter area pincode"
              required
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
          className={`w-full py-3 rounded-xl text-white text-lg font-semibold transition-all duration-300 ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Creating..." : "Create Pharmacy Account"}
        </button>
      </form>

      {/* Feedback */}
      {status === "success" && (
        <p className="mt-4 text-green-600 text-center">✅ Account created successfully!</p>
      )}
      {status === "error" && (
        <p className="mt-4 text-red-600 text-center">❌ Failed to create account.</p>
      )}
      {status === "mismatch" && (
        <p className="mt-4 text-red-600 text-center">⚠️ Passwords do not match!</p>
      )}
      {status === "invalidOtp" && (
        <p className="mt-4 text-red-600 text-center">⚠️ Invalid 6-digit OTP.</p>
      )}

      {/* Footer */}
      <p className="text-center text-gray-600 text-sm mt-5">
        Already have an account?{" "}
        <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
          LogIn
        </span>
      </p>
    </div>
  );
}
