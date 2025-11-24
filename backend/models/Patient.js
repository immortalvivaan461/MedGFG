import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
    {
        fullname: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        gender: { type: String, enum: ["Male", "Female", "Other"], default: "Male" },
        age: { type: Number },
        role: { type: String, default: "patient" },

        otp: { type: String },
        otpExpires: { type: Date },
        isVerified: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
