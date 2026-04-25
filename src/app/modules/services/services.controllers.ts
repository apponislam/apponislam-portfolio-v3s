import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { Request, Response } from "express";
import { serviceServices } from "./services.services";

const createService = catchAsync(async (req: Request, res: Response) => {
    const result = await serviceServices.createService(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Service created successfully",
        data: result,
    });
});

const getAllServices = catchAsync(async (req: Request, res: Response) => {
    const result = await serviceServices.getAllServices();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Services retrieved successfully",
        data: result,
    });
});

const getServiceById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await serviceServices.getServiceById(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Service retrieved successfully",
        data: result,
    });
});

const updateService = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await serviceServices.updateService(id, req.body);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Service updated successfully",
        data: result,
    });
});

const softDeleteService = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await serviceServices.softDeleteService(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Service deleted successfully",
        data: result,
    });
});

export const serviceControllers = {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    softDeleteService,
};
