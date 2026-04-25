import { z } from "zod";

const createServiceZodSchema = z.object({
    body: z.object({
        title: z.string({ message: "Title is required" }),
        description: z.string({ message: "Description is required" }),
        icon: z.string().optional(),
        features: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }),
});

const updateServiceZodSchema = z.object({
    body: z.object({
        title: z.string({ message: "Title is required" }),
        description: z.string({ message: "Description is required" }),
        icon: z.string().optional(),
        features: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const serviceValidations = {
    createServiceZodSchema,
    updateServiceZodSchema,
};
