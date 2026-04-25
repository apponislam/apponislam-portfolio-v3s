import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        fullName: z.string({ message: "Full name is required" }),
        email: z.string({ message: "Email is required" }).email(),
        password: z.string({ message: "Password is required" }).min(6),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string({ message: "Email is required" }).email(),
        password: z.string({ message: "Password is required" }),
    }),
});

export const changePasswordSchema = z.object({
    body: z.object({
        currentPassword: z.string({ message: "Current password is required" }),
        newPassword: z.string({ message: "New password is required" }).min(6),
    }),
});

export const updateProfileSchema = z.object({
    body: z.object({
        fullName: z.string().optional(),
    }),
});

export const updateEmailSchema = z.object({
    body: z.object({
        newEmail: z.string({ message: "New email is required" }).email(),
        password: z.string({ message: "Password is required" }),
    }),
});

export const resendEmailUpdateSchema = z.object({
    body: z.object({
        password: z.string({ message: "Password is required" }),
    }),
});

export const resendVerificationSchema = z.object({
    body: z.object({
        email: z.string({ message: "Email is required" }).email(),
    }),
});

export const authValidations = {
    registerSchema,
    loginSchema,
    changePasswordSchema,
    updateProfileSchema,
    updateEmailSchema,
    resendEmailUpdateSchema,
    resendVerificationSchema,
};
