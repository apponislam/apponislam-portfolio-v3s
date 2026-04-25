import { IEducation } from "./educations.interface";
import { EducationModel } from "./educations.model";

const createEducation = async (payload: IEducation) => {
    const result = await EducationModel.create(payload);
    return result;
};

const getAllEducations = async () => {
    const result = await EducationModel.find({ isDeleted: false }).sort({ createdAt: -1 });
    return result;
};

const getEducationById = async (id: string) => {
    const result = await EducationModel.findById(id);
    return result;
};

const updateEducation = async (id: string, payload: Partial<IEducation>) => {
    const result = await EducationModel.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const softDeleteEducation = async (id: string) => {
    const result = await EducationModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    return result;
};

const permanentDeleteEducation = async (id: string) => {
    const result = await EducationModel.findByIdAndDelete(id);
    return result;
};

export const educationServices = {
    createEducation,
    getAllEducations,
    getEducationById,
    updateEducation,
    softDeleteEducation,
    permanentDeleteEducation,
};
