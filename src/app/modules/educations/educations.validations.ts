import { z } from "zod";

const createEducationZodSchema = z.object({
    body: z.object({
        degree: z.string({ message: "Degree is required" }),
        institution: z.string({ message: "Institution is required" }),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string().optional(),
        isDeleted: z.boolean().optional(),
    }),
});

const updateEducationZodSchema = z.object({
    body: z.object({
        degree: z.string({ message: "Degree is required" }),
        institution: z.string({ message: "Institution is required" }),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string().optional(),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const educationValidations = {
    createEducationZodSchema,
    updateEducationZodSchema,
};
