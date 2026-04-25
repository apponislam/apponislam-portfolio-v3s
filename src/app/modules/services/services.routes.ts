import express from "express";
import { serviceControllers } from "./services.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { serviceValidations } from "./services.validations";
import auth from "../../middlewares/auth";
import authorize from "../../middlewares/authorized";

const router = express.Router();

router.post("/", auth, authorize(["admin", "superadmin"]), validateRequest(serviceValidations.createServiceZodSchema), serviceControllers.createService);
router.get("/", serviceControllers.getAllServices);
router.get("/:id", serviceControllers.getServiceById);
router.patch("/:id", auth, authorize(["admin", "superadmin"]), validateRequest(serviceValidations.updateServiceZodSchema), serviceControllers.updateService);
router.delete("/:id", auth, authorize(["admin", "superadmin"]), serviceControllers.softDeleteService);

export const serviceRoutes = router;
