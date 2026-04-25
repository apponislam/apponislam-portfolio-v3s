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

// Indexes for fast queries
blogSchema.index({ isDeleted: 1, isPublished: 1, createdAt: -1 }); // Fast loading of live blogs feed
blogSchema.index({ slug: 1 }); // Fast fetching of singular active post
blogSchema.index({ tags: 1 }); // Fast categorizing/filtering by tags
blogSchema.index({ title: "text", content: "text", tags: "text" }); // Deep text searching on full blogs

export const BlogModel = mongoose.model<IBlog>("Blog", blogSchema);
