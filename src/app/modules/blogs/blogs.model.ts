import mongoose, { Schema } from "mongoose";
import { IBlog } from "./blogs.interface";

const blogSchema = new Schema<IBlog>(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        content: { type: String, required: true },
        coverImage: { type: String },
        tags: { type: [String], default: [] },
        isPublished: { type: Boolean, default: false },
        publishedAt: { type: Date },
        isDeleted: { type: Boolean, default: false }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

export const BlogModel = mongoose.model<IBlog>("Blog", blogSchema);
