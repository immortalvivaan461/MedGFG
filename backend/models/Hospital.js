import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    hospitalName: { type: String, required: true },
    adminName: { type: String },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    licenseNo: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true },
    bedCapacity: { type: Number },
    
    otp: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Hospital", hospitalSchema);

