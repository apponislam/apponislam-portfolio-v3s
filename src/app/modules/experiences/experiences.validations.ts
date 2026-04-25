import { z } from "zod";

const createExperienceZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        company: z.string({ required_error: "Company is required" }),
        location: z.string().optional(),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string({ required_error: "Description is required" }),
        technologies: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }),
});

const updateExperienceZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        company: z.string({ required_error: "Company is required" }),
        location: z.string().optional(),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string({ required_error: "Description is required" }),
        technologies: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const experienceValidations = {
    createExperienceZodSchema,
    updateExperienceZodSchema,
};
