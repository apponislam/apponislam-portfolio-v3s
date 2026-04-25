import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { Request, Response } from "express";
import { experienceServices } from "./experiences.services";

const createExperience = catchAsync(async (req: Request, res: Response) => {
    const result = await experienceServices.createExperience(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Experience created successfully",
        data: result,
    });
});

const getAllExperiences = catchAsync(async (req: Request, res: Response) => {
    const result = await experienceServices.getAllExperiences();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Experiences retrieved successfully",
        data: result,
    });
});

const getExperienceById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await experienceServices.getExperienceById(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Experience retrieved successfully",
        data: result,
    });
});

const updateExperience = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await experienceServices.updateExperience(id, req.body);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Experience updated successfully",
        data: result,
    });
});

const softDeleteExperience = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await experienceServices.softDeleteExperience(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Experience deleted successfully",
        data: result,
    });
});

export const experienceControllers = {
    createExperience,
    getAllExperiences,
    getExperienceById,
    updateExperience,
    softDeleteExperience,
};
