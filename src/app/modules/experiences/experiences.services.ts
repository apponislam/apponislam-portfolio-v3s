import { IExperience } from "./experiences.interface";
import { ExperienceModel } from "./experiences.model";

const createExperience = async (payload: IExperience) => {
    const result = await ExperienceModel.create(payload);
    return result;
};

const getAllExperiences = async () => {
    const result = await ExperienceModel.find({ isDeleted: false }).sort({ createdAt: -1 });
    return result;
};

const getExperienceById = async (id: string) => {
    const result = await ExperienceModel.findById(id);
    return result;
};

const updateExperience = async (id: string, payload: Partial<IExperience>) => {
    const result = await ExperienceModel.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const softDeleteExperience = async (id: string) => {
    const result = await ExperienceModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    return result;
};

const permanentDeleteExperience = async (id: string) => {
    const result = await ExperienceModel.findByIdAndDelete(id);
    return result;
};

export const experienceServices = {
    createExperience,
    getAllExperiences,
    getExperienceById,
    updateExperience,
    softDeleteExperience,
    permanentDeleteExperience,
};
