import mongoose, { Schema } from "mongoose";
import { IEducation } from "./educations.interface";

const educationSchema = new Schema<IEducation>(
    {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        isCurrent: { type: Boolean, default: false },
        description: { type: String },
        isDeleted: { type: Boolean, default: false }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Indexes for fast queries
educationSchema.index({ isDeleted: 1, startDate: -1 }); // Sorting correct chronological timeline mapping
educationSchema.index({ institution: 1 }); // Specific school mapping
educationSchema.index({ degree: "text", institution: "text" }); // Quick resume textual search capabilities

export const EducationModel = mongoose.model<IEducation>("Education", educationSchema);
