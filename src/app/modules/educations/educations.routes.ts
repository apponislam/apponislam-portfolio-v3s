import express from "express";
import { educationControllers } from "./educations.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { educationValidations } from "./educations.validations";

const router = express.Router();

router.post("/", validateRequest(educationValidations.createEducationZodSchema), educationControllers.createEducation);
router.get("/", educationControllers.getAllEducations);
router.get("/:id", educationControllers.getEducationById);
router.patch("/:id", validateRequest(educationValidations.updateEducationZodSchema), educationControllers.updateEducation);
router.delete("/:id", educationControllers.softDeleteEducation);

export const educationRoutes = router;
