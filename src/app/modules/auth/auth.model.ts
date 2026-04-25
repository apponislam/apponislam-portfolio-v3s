import { Schema, model } from "mongoose";
import { IUser } from "./auth.interface";

const userSchema = new Schema<IUser>(
    {
        fullName: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: { type: String, enum: ["superadmin", "admin", "user"], default: "user" },
        isActive: { type: Boolean, default: true },
        isEmailVerified: { type: Boolean, default: false },
        verificationToken: { type: String },
        verificationExpiry: { type: Date },
        lastLogin: { type: Date },
        resetPasswordOtp: { type: String },
        resetPasswordOtpExpiry: { type: Date },
        resetPasswordToken: { type: String },
        resetPasswordTokenExpiry: { type: Date },
        pendingEmail: { type: String },
        emailVerificationToken: { type: String },
        emailVerificationExpiry: { type: Date },
    },
    { timestamps: true }
);

// Indexes for fast queries
userSchema.index({ email: 1 }); // Ensuring optimized email authentication lookup
userSchema.index({ role: 1, isActive: 1 }); // Backend admin sorting and fetching active staff
userSchema.index({ createdAt: -1 }); // Sorting recent registrations

export const UserModel = model<IUser>("User", userSchema);
