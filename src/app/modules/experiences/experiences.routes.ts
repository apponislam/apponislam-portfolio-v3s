import express from "express";
import { experienceControllers } from "./experiences.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { experienceValidations } from "./experiences.validations";
import auth from "../../middlewares/auth";
import authorize from "../../middlewares/authorized";

const router = express.Router();

router.post("/", auth, authorize(["admin", "superadmin"]), validateRequest(experienceValidations.createExperienceZodSchema), experienceControllers.createExperience);
router.get("/", experienceControllers.getAllExperiences);
router.get("/:id", experienceControllers.getExperienceById);
router.patch("/:id", auth, authorize(["admin", "superadmin"]), validateRequest(experienceValidations.updateExperienceZodSchema), experienceControllers.updateExperience);
router.delete("/:id", auth, authorize(["admin", "superadmin"]), experienceControllers.softDeleteExperience);

export const experienceRoutes = router;
