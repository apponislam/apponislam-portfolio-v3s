import { IService } from "./services.interface";
import { ServiceModel } from "./services.model";

const createService = async (payload: IService) => {
    const result = await ServiceModel.create(payload);
    return result;
};

const getAllServices = async () => {
    const result = await ServiceModel.find({ isDeleted: false }).sort({ createdAt: -1 });
    return result;
};

const getServiceById = async (id: string) => {
    const result = await ServiceModel.findById(id);
    return result;
};

const updateService = async (id: string, payload: Partial<IService>) => {
    const result = await ServiceModel.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const softDeleteService = async (id: string) => {
    const result = await ServiceModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    return result;
};

const permanentDeleteService = async (id: string) => {
    const result = await ServiceModel.findByIdAndDelete(id);
    return result;
};

export const serviceServices = {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    softDeleteService,
    permanentDeleteService,
};
