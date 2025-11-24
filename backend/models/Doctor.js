import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    medicalLicense: { type: String, required: true },
    specialization: { type: String },
    experience: { type: Number },
    clinicName: { type: String },
    gender: { type: String },
    age: { type: Number },

    otp: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);

