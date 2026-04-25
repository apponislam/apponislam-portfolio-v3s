import mongoose, { Schema } from "mongoose";
import { IExperience } from "./experiences.interface";

const experienceSchema = new Schema<IExperience>(
    {
        title: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        isCurrent: { type: Boolean, default: false },
        description: { type: String, required: true },
        technologies: { type: [String], default: [] },
        isDeleted: { type: Boolean, default: false }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Indexes for fast queries
experienceSchema.index({ isDeleted: 1, startDate: -1 }); // Sorting correct chronological job history order
experienceSchema.index({ company: 1 }); // Exact company filtering
experienceSchema.index({ isCurrent: 1 }); // Pulling current job specifically
experienceSchema.index({ title: "text", company: "text" }); // Quick resume textual search capabilities

export const ExperienceModel = mongoose.model<IExperience>("Experience", experienceSchema);
