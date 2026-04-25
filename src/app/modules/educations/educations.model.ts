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

export const EducationModel = mongoose.model<IEducation>("Education", educationSchema);
