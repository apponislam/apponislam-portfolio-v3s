import express from "express";
import { skillControllers } from "./skills.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { skillValidations } from "./skills.validations";
import auth from "../../middlewares/auth";
import authorize from "../../middlewares/authorized";

const router = express.Router();

router.post("/", auth, authorize(["admin", "superadmin"]), validateRequest(skillValidations.createSkillZodSchema), skillControllers.createSkill);
router.get("/", skillControllers.getAllSkills);
router.get("/:id", skillControllers.getSkillById);
router.patch("/:id", auth, authorize(["admin", "superadmin"]), validateRequest(skillValidations.updateSkillZodSchema), skillControllers.updateSkill);
router.delete("/:id", auth, authorize(["admin", "superadmin"]), skillControllers.softDeleteSkill);

export const skillRoutes = router;
