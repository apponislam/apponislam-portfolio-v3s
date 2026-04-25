import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { Request, Response } from "express";
import { blogServices } from "./blogs.services";

const createBlog = catchAsync(async (req: Request, res: Response) => {
    const result = await blogServices.createBlog(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Blog created successfully",
        data: result,
    });
});

const getAllBlogs = catchAsync(async (req: Request, res: Response) => {
    const result = await blogServices.getAllBlogs();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Blogs retrieved successfully",
        data: result,
    });
});

const getBlogById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await blogServices.getBlogById(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Blog retrieved successfully",
        data: result,
    });
});

const updateBlog = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await blogServices.updateBlog(id, req.body);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Blog updated successfully",
        data: result,
    });
});

const softDeleteBlog = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await blogServices.softDeleteBlog(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Blog deleted successfully",
        data: result,
    });
});

export const blogControllers = {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    softDeleteBlog,
};
