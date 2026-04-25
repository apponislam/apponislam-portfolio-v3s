import express from "express";
import { blogControllers } from "./blogs.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { blogValidations } from "./blogs.validations";
import auth from "../../middlewares/auth";
import authorize from "../../middlewares/authorized";

const router = express.Router();

router.post("/", auth, authorize(["admin", "superadmin"]), validateRequest(blogValidations.createBlogZodSchema), blogControllers.createBlog);
router.get("/", blogControllers.getAllBlogs);
router.get("/:id", blogControllers.getBlogById);
router.patch("/:id", auth, authorize(["admin", "superadmin"]), validateRequest(blogValidations.updateBlogZodSchema), blogControllers.updateBlog);
router.delete("/:id", auth, authorize(["admin", "superadmin"]), blogControllers.softDeleteBlog);

export const blogRoutes = router;
