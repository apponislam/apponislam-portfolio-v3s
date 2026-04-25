import express from "express";
import { experienceControllers } from "./experiences.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { experienceValidations } from "./experiences.validations";

const router = express.Router();

router.post("/", validateRequest(experienceValidations.createExperienceZodSchema), experienceControllers.createExperience);
router.get("/", experienceControllers.getAllExperiences);
router.get("/:id", experienceControllers.getExperienceById);
router.patch("/:id", validateRequest(experienceValidations.updateExperienceZodSchema), experienceControllers.updateExperience);
router.delete("/:id", experienceControllers.softDeleteExperience);

export const experienceRoutes = router;
