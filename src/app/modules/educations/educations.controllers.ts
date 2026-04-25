import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { Request, Response } from "express";
import { educationServices } from "./educations.services";

const createEducation = catchAsync(async (req: Request, res: Response) => {
    const result = await educationServices.createEducation(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Education created successfully",
        data: result,
    });
});

const getAllEducations = catchAsync(async (req: Request, res: Response) => {
    const result = await educationServices.getAllEducations();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Educations retrieved successfully",
        data: result,
    });
});

const getEducationById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await educationServices.getEducationById(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Education retrieved successfully",
        data: result,
    });
});

const updateEducation = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await educationServices.updateEducation(id, req.body);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Education updated successfully",
        data: result,
    });
});

const softDeleteEducation = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await educationServices.softDeleteEducation(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Education deleted successfully",
        data: result,
    });
});

export const educationControllers = {
    createEducation,
    getAllEducations,
    getEducationById,
    updateEducation,
    softDeleteEducation,
};
