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

export const ServiceModel = mongoose.model<IService>("Service", serviceSchema);
