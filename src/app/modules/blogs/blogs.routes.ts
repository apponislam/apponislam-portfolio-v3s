import express from "express";
import { blogControllers } from "./blogs.controllers";
import validateRequest from "../../middlewares/validateRequest";
import { blogValidations } from "./blogs.validations";

const router = express.Router();

router.post("/", validateRequest(blogValidations.createBlogZodSchema), blogControllers.createBlog);
router.get("/", blogControllers.getAllBlogs);
router.get("/:id", blogControllers.getBlogById);
router.patch("/:id", validateRequest(blogValidations.updateBlogZodSchema), blogControllers.updateBlog);
router.delete("/:id", blogControllers.softDeleteBlog);

export const blogRoutes = router;
