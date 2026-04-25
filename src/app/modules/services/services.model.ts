import mongoose, { Schema } from "mongoose";
import { IService } from "./services.interface";

const serviceSchema = new Schema<IService>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String },
        features: { type: [String], default: [] },
        isDeleted: { type: Boolean, default: false }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Indexes for fast queries
serviceSchema.index({ isDeleted: 1, createdAt: 1 }); // Fetching live services ordered identically mostly
serviceSchema.index({ title: "text", description: "text" }); // Text searches

export const ServiceModel = mongoose.model<IService>("Service", serviceSchema);
