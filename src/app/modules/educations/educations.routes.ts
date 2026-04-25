import express from "express";
import { educationControllers } from "./educations.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { educationValidations } from "./educations.validations";
import auth from "../../middlewares/auth";
import authorize from "../../middlewares/authorized";

const router = express.Router();

router.post("/", auth, authorize(["admin", "superadmin"]), validateRequest(educationValidations.createEducationZodSchema), educationControllers.createEducation);
router.get("/", educationControllers.getAllEducations);
router.get("/:id", educationControllers.getEducationById);
router.patch("/:id", auth, authorize(["admin", "superadmin"]), validateRequest(educationValidations.updateEducationZodSchema), educationControllers.updateEducation);
router.delete("/:id", auth, authorize(["admin", "superadmin"]), educationControllers.softDeleteEducation);

export const educationRoutes = router;
