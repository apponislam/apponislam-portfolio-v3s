import { z } from "zod";

const createSkillZodSchema = z.object({
    body: z.object({
        name: z.string({ message: "Name is required" }),
        category: z.enum(["Frontend", "Backend", "Database", "Tools", "Soft Skills"], { message: "Category is required" }),
        icon: z.string().optional(),
        proficiency: z.number().min(1).max(100),
        isDeleted: z.boolean().optional(),
    }),
});

const updateSkillZodSchema = z.object({
    body: z.object({
        name: z.string({ message: "Name is required" }),
        category: z.enum(["Frontend", "Backend", "Database", "Tools", "Soft Skills"], { message: "Category is required" }),
        icon: z.string().optional(),
        proficiency: z.number().min(1).max(100),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const skillValidations = {
    createSkillZodSchema,
    updateSkillZodSchema,
};
