import mongoose from "mongoose";

const otpTempSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    role: { type: String, required: true },
    otp: { type: String, required: true },
    otpExpires: { type: Date, required: true },
    data: { type: Object }, // stores partial signup data temporarily
}, { timestamps: true });

export default mongoose.model("OtpTemp", otpTempSchema);
