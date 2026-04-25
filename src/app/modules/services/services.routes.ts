import express from "express";
import { serviceControllers } from "./services.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { serviceValidations } from "./services.validations";

const router = express.Router();

router.post("/", validateRequest(serviceValidations.createServiceZodSchema), serviceControllers.createService);
router.get("/", serviceControllers.getAllServices);
router.get("/:id", serviceControllers.getServiceById);
router.patch("/:id", validateRequest(serviceValidations.updateServiceZodSchema), serviceControllers.updateService);
router.delete("/:id", serviceControllers.softDeleteService);

export const serviceRoutes = router;
