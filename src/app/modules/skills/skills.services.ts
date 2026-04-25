import { ISkill } from "./skills.interface";
import { SkillModel } from "./skills.model";

const createSkill = async (payload: ISkill) => {
    const result = await SkillModel.create(payload);
    return result;
};

const getAllSkills = async () => {
    const result = await SkillModel.find({ isDeleted: false }).sort({ createdAt: -1 });
    return result;
};

const getSkillById = async (id: string) => {
    const result = await SkillModel.findById(id);
    return result;
};

const updateSkill = async (id: string, payload: Partial<ISkill>) => {
    const result = await SkillModel.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const softDeleteSkill = async (id: string) => {
    const result = await SkillModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    return result;
};

const permanentDeleteSkill = async (id: string) => {
    const result = await SkillModel.findByIdAndDelete(id);
    return result;
};

export const skillServices = {
    createSkill,
    getAllSkills,
    getSkillById,
    updateSkill,
    softDeleteSkill,
    permanentDeleteSkill,
};
