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

export const SkillModel = mongoose.model<ISkill>("Skill", skillSchema);
