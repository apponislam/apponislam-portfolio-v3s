import mongoose, { Schema } from "mongoose";
import { ISkill } from "./skills.interface";

const skillSchema = new Schema<ISkill>(
    {
        name: { type: String, required: true },
        category: { type: String, enum: ["Frontend", "Backend", "Database", "Tools", "Soft Skills"], required: true },
        icon: { type: String },
        proficiency: { type: Number, required: true, min: 1, max: 100 },
        isDeleted: { type: Boolean, default: false }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Indexes for fast queries
skillSchema.index({ isDeleted: 1, category: 1, proficiency: -1 }); // Fetch standard categories heavily ordered by ability
skillSchema.index({ category: 1 }); // Filtering specific skill category
skillSchema.index({ proficiency: -1 }); // Ordering by scale
skillSchema.index({ name: "text" }); // Quick searching

export const SkillModel = mongoose.model<ISkill>("Skill", skillSchema);
