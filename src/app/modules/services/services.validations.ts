import { z } from "zod";

const createServiceZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        description: z.string({ required_error: "Description is required" }),
        icon: z.string().optional(),
        features: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }),
});

const updateServiceZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        description: z.string({ required_error: "Description is required" }),
        icon: z.string().optional(),
        features: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const serviceValidations = {
    createServiceZodSchema,
    updateServiceZodSchema,
};
