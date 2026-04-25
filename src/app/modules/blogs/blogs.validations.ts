import { z } from "zod";

const createBlogZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        slug: z.string({ required_error: "Slug is required" }),
        content: z.string({ required_error: "Content is required" }),
        coverImage: z.string().optional(),
        tags: z.array(z.string()).optional(),
        isPublished: z.boolean().optional(),
        publishedAt: z.string().or(z.date()).optional(),
        isDeleted: z.boolean().optional(),
    }),
});

const updateBlogZodSchema = z.object({
    body: z.object({
        title: z.string({ required_error: "Title is required" }),
        slug: z.string({ required_error: "Slug is required" }),
        content: z.string({ required_error: "Content is required" }),
        coverImage: z.string().optional(),
        tags: z.array(z.string()).optional(),
        isPublished: z.boolean().optional(),
        publishedAt: z.string().or(z.date()).optional(),
        isDeleted: z.boolean().optional(),
    }).partial(),
});

export const blogValidations = {
    createBlogZodSchema,
    updateBlogZodSchema,
};
