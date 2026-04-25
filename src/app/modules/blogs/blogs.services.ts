import { IBlog } from "./blogs.interface";
import { BlogModel } from "./blogs.model";

const createBlog = async (payload: IBlog) => {
    const result = await BlogModel.create(payload);
    return result;
};

const getAllBlogs = async () => {
    const result = await BlogModel.find({ isDeleted: false }).sort({ createdAt: -1 });
    return result;
};

const getBlogById = async (id: string) => {
    const result = await BlogModel.findById(id);
    return result;
};

const updateBlog = async (id: string, payload: Partial<IBlog>) => {
    const result = await BlogModel.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const softDeleteBlog = async (id: string) => {
    const result = await BlogModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    return result;
};

const permanentDeleteBlog = async (id: string) => {
    const result = await BlogModel.findByIdAndDelete(id);
    return result;
};

export const blogServices = {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    softDeleteBlog,
    permanentDeleteBlog,
};
