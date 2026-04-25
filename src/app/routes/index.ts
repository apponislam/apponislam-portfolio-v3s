import express from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { feedbackRoutes } from "../modules/feedback/feedback.routes";
import { auditRoutes } from "../modules/audit/audit.routes";
import { contactRoutes } from "../modules/contact/contact.routes";
import { projectRoutes } from "../modules/projects/projects.routes";
import { blogRoutes } from "../modules/blogs/blogs.routes";
import { educationRoutes } from "../modules/educations/educations.routes";
import { experienceRoutes } from "../modules/experiences/experiences.routes";
import { serviceRoutes } from "../modules/services/services.routes";
import { skillRoutes } from "../modules/skills/skills.routes";

const router = express.Router();

const moduleRoutes = [
    {
        path: "/auth",
        route: authRoutes,
    },
    {
        path: "/feedback",
        route: feedbackRoutes,
    },
    {
        path: "/contact",
        route: contactRoutes,
    },
    {
        path: "/projects",
        route: projectRoutes,
    },
    {
        path: "/audit",
        route: auditRoutes,
    },
    {
        path: "/blogs",
        route: blogRoutes,
    },
    {
        path: "/educations",
        route: educationRoutes,
    },
    {
        path: "/experiences",
        route: experienceRoutes,
    },
    {
        path: "/services",
        route: serviceRoutes,
    },
    {
        path: "/skills",
        route: skillRoutes,
    },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
