import React, { useState } from "react";
import axios from "axios";

export default function HospitalForm() {
    const [formData, setFormData] = useState({
        hospitalName: "",
        adminName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        otp: "",
        licenseNo: "",
        address: "",
        pincode: "",
        bedCapacity: "",
        agree: false,
    });

    const [loading, setLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [status, setStatus] = useState(null);

    // Handle input change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    };

    // STEP 1: Send OTP
    const handleSendOtp = async () => {
        if (!formData.email || !formData.phone) {
            alert("Please fill email and phone first!");
            return;
        }

        try {
            setLoading(true);
            const { data } = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/signup`,
                {
                    role: "hospital",
                    email: formData.email,
                    phone: formData.phone,
                    hospitalName: formData.hospitalName,
                    adminName: formData.adminName,
                    licenseNo: formData.licenseNo,
                    address: formData.address,
                    pincode: formData.pincode,
                    bedCapacity: formData.bedCapacity,
                    password: formData.password,
                }
            );
            setOtpSent(true);
            alert(data.message || "OTP sent successfully!");
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Failed to send OTP.");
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
                `${import.meta.env.VITE_API_URL}/auth/verify-otp`,
                {
                    role: "hospital",
                    email: formData.email,
                    otp: formData.otp,
                }
            );

            alert(data.message || "Account verified!");
            setStatus("success");
            setFormData({
                hospitalName: "",
                adminName: "",
                phone: "",
                email: "",
                password: "",
                confirmPassword: "",
                otp: "",
                licenseNo: "",
                address: "",
                pincode: "",
                bedCapacity: "",
                agree: false,
            });
            setOtpSent(false);
        } catch (error) {
            console.error(error);
            setStatus("error");
            alert(error.response?.data?.message || "OTP verification failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
            <form onSubmit={handleVerifyOtp} className="space-y-5">
                {/* Hospital Name */}
                <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                        Hospital Name
                    </label>
                    <input
                        type="text"
                        name="hospitalName"
                        value={formData.hospitalName}
                        onChange={handleChange}
                        placeholder="Enter hospital name"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                </div>

                {/* Admin Name */}
                <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                        Admin Name
                    </label>
                    <input
                        type="text"
                        name="adminName"
                        value={formData.adminName}
                        onChange={handleChange}
                        placeholder="Enter admin name"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                </div>

                {/* Phone (Full Width) */}
                <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                        Phone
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

                {/* Email + Send OTP (styled like two parts of same field) */}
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

                {/* OTP input (visible after sending) */}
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

                {/* Password + Confirm Password */}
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

                {/* License No */}
                <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                        License No
                    </label>
                    <input
                        type="text"
                        name="licenseNo"
                        value={formData.licenseNo}
                        onChange={handleChange}
                        placeholder="Enter license number"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                </div>

                {/* Address */}
                <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                        Address
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter address"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                </div>

                {/* Pincode + Bed Capacity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1">
                            Pincode
                        </label>
                        <input
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            placeholder="Enter pincode"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1">
                            Bed Capacity
                        </label>
                        <input
                            type="number"
                            name="bedCapacity"
                            value={formData.bedCapacity}
                            onChange={handleChange}
                            placeholder="No. of beds"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                        />
                    </div>
                </div>

                {/* Terms Checkbox */}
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

                {/* Submit Button */}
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

                {/* Feedback Messages */}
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
