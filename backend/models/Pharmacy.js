import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema({
    pharmacyName: { type: String, required: true },
    ownerName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    pharmacyLicense: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true },
    
    otp: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Pharmacy", pharmacySchema);
