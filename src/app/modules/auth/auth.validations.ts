import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        fullName: z.string({ required_error: "Full name is required" }),
        email: z.string({ required_error: "Email is required" }).email(),
        password: z.string({ required_error: "Password is required" }).min(6),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string({ required_error: "Email is required" }).email(),
        password: z.string({ required_error: "Password is required" }),
    }),
});

export const changePasswordSchema = z.object({
    body: z.object({
        currentPassword: z.string({ required_error: "Current password is required" }),
        newPassword: z.string({ required_error: "New password is required" }).min(6),
    }),
});

export const updateProfileSchema = z.object({
    body: z.object({
        fullName: z.string().optional(),
    }),
});

export const updateEmailSchema = z.object({
    body: z.object({
        newEmail: z.string({ required_error: "New email is required" }).email(),
        password: z.string({ required_error: "Password is required" }),
    }),
});

export const resendEmailUpdateSchema = z.object({
    body: z.object({
        password: z.string({ required_error: "Password is required" }),
    }),
});

export const resendVerificationSchema = z.object({
    body: z.object({
        email: z.string({ required_error: "Email is required" }).email(),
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
