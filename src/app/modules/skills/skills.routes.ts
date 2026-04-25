import express from "express";
import { skillControllers } from "./skills.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { skillValidations } from "./skills.validations";

const router = express.Router();

router.post("/", validateRequest(skillValidations.createSkillZodSchema), skillControllers.createSkill);
router.get("/", skillControllers.getAllSkills);
router.get("/:id", skillControllers.getSkillById);
router.patch("/:id", validateRequest(skillValidations.updateSkillZodSchema), skillControllers.updateSkill);
router.delete("/:id", skillControllers.softDeleteSkill);

export const skillRoutes = router;
