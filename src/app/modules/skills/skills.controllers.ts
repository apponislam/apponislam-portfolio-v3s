import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { Request, Response } from "express";
import { skillServices } from "./skills.services";

const createSkill = catchAsync(async (req: Request, res: Response) => {
    const result = await skillServices.createSkill(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Skill created successfully",
        data: result,
    });
});

const getAllSkills = catchAsync(async (req: Request, res: Response) => {
    const result = await skillServices.getAllSkills();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Skills retrieved successfully",
        data: result,
    });
});

const getSkillById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await skillServices.getSkillById(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Skill retrieved successfully",
        data: result,
    });
});

const updateSkill = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await skillServices.updateSkill(id, req.body);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Skill updated successfully",
        data: result,
    });
});

const softDeleteSkill = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await skillServices.softDeleteSkill(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Skill deleted successfully",
        data: result,
    });
});

export const skillControllers = {
    createSkill,
    getAllSkills,
    getSkillById,
    updateSkill,
    softDeleteSkill,
};
