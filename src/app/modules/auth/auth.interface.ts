export interface IUser {
    _id?: string;
    fullName: string;
    email: string;
    password?: string;
    role: "superadmin" | "admin" | "user";
    isActive: boolean;
    isEmailVerified: boolean;
    verificationToken?: string;
    verificationExpiry?: Date;
    lastLogin?: Date;
    resetPasswordOtp?: string;
    resetPasswordOtpExpiry?: Date;
    resetPasswordToken?: string;
    resetPasswordTokenExpiry?: Date;
    pendingEmail?: string;
    emailVerificationToken?: string;
    emailVerificationExpiry?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}
