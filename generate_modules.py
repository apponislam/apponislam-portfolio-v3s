import os

modules_dir = os.path.join(os.path.dirname(__file__), 'src', 'app', 'modules')

modules = [
  {
    "name": "skills", "nameSingle": "skill", "NameCapitalized": "Skill", "NamePluralCapitalized": "Skills",
    "schemaFields": '''
        name: { type: String, required: true },
        category: { type: String, enum: ["Frontend", "Backend", "Database", "Tools", "Soft Skills"], required: true },
        icon: { type: String },
        proficiency: { type: Number, required: true, min: 1, max: 100 },
        isDeleted: { type: Boolean, default: false }''',
    "interfaceFields": '''
    name: string;
    category: "Frontend" | "Backend" | "Database" | "Tools" | "Soft Skills";
    icon?: string;
    proficiency: number;
    isDeleted?: boolean;''',
    "zodFields": '''
        name: z.string({ required_error: "Name is required" }),
        category: z.enum(["Frontend", "Backend", "Database", "Tools", "Soft Skills"], { required_error: "Category is required" }),
        icon: z.string().optional(),
        proficiency: z.number().min(1).max(100),
        isDeleted: z.boolean().optional(),'''
  },
  {
    "name": "experiences", "nameSingle": "experience", "NameCapitalized": "Experience", "NamePluralCapitalized": "Experiences",
    "schemaFields": '''
        title: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        isCurrent: { type: Boolean, default: false },
        description: { type: String, required: true },
        technologies: { type: [String], default: [] },
        isDeleted: { type: Boolean, default: false }''',
    "interfaceFields": '''
    title: string;
    company: string;
    location?: string;
    startDate: Date;
    endDate?: Date;
    isCurrent?: boolean;
    description: string;
    technologies?: string[];
    isDeleted?: boolean;''',
    "zodFields": '''
        title: z.string({ required_error: "Title is required" }),
        company: z.string({ required_error: "Company is required" }),
        location: z.string().optional(),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string({ required_error: "Description is required" }),
        technologies: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),'''
  },
  {
    "name": "educations", "nameSingle": "education", "NameCapitalized": "Education", "NamePluralCapitalized": "Educations",
    "schemaFields": '''
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        isCurrent: { type: Boolean, default: false },
        description: { type: String },
        isDeleted: { type: Boolean, default: false }''',
    "interfaceFields": '''
    degree: string;
    institution: string;
    startDate: Date;
    endDate?: Date;
    isCurrent?: boolean;
    description?: string;
    isDeleted?: boolean;''',
    "zodFields": '''
        degree: z.string({ required_error: "Degree is required" }),
        institution: z.string({ required_error: "Institution is required" }),
        startDate: z.string().or(z.date()),
        endDate: z.string().or(z.date()).optional(),
        isCurrent: z.boolean().optional(),
        description: z.string().optional(),
        isDeleted: z.boolean().optional(),'''
  },
  {
    "name": "blogs", "nameSingle": "blog", "NameCapitalized": "Blog", "NamePluralCapitalized": "Blogs",
    "schemaFields": '''
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        content: { type: String, required: true },
        coverImage: { type: String },
        tags: { type: [String], default: [] },
        isPublished: { type: Boolean, default: false },
        publishedAt: { type: Date },
        isDeleted: { type: Boolean, default: false }''',
    "interfaceFields": '''
    title: string;
    slug: string;
    content: string;
    coverImage?: string;
    tags?: string[];
    isPublished?: boolean;
    publishedAt?: Date;
    isDeleted?: boolean;''',
    "zodFields": '''
        title: z.string({ required_error: "Title is required" }),
        slug: z.string({ required_error: "Slug is required" }),
        content: z.string({ required_error: "Content is required" }),
        coverImage: z.string().optional(),
        tags: z.array(z.string()).optional(),
        isPublished: z.boolean().optional(),
        publishedAt: z.string().or(z.date()).optional(),
        isDeleted: z.boolean().optional(),'''
  },
  {
    "name": "services", "nameSingle": "service", "NameCapitalized": "Service", "NamePluralCapitalized": "Services",
    "schemaFields": '''
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String },
        features: { type: [String], default: [] },
        isDeleted: { type: Boolean, default: false }''',
    "interfaceFields": '''
    title: string;
    description: string;
    icon?: string;
    features?: string[];
    isDeleted?: boolean;''',
    "zodFields": '''
        title: z.string({ required_error: "Title is required" }),
        description: z.string({ required_error: "Description is required" }),
        icon: z.string().optional(),
        features: z.array(z.string()).optional(),
        isDeleted: z.boolean().optional(),'''
  }
]

for mod in modules:
    dir_path = os.path.join(modules_dir, mod["name"])
    os.makedirs(dir_path, exist_ok=True)

    # 1. Interface
    intf = f'''export interface I{mod["NameCapitalized"]} {{
    _id?: string;
{mod["interfaceFields"]}
    createdAt?: Date;
    updatedAt?: Date;
}}
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.interface.ts'), 'w') as f: f.write(intf)

    # 2. Model
    model = f'''import mongoose, {{ Schema }} from "mongoose";
import {{ I{mod["NameCapitalized"]} }} from "./{mod["name"]}.interface";

const {mod["nameSingle"]}Schema = new Schema<I{mod["NameCapitalized"]}>(
    {{{mod["schemaFields"]}
    }},
    {{
        timestamps: true,
        versionKey: false,
    }}
);

export const {mod["NameCapitalized"]}Model = mongoose.model<I{mod["NameCapitalized"]}>("{mod["NameCapitalized"]}", {mod["nameSingle"]}Schema);
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.model.ts'), 'w') as f: f.write(model)

    # 3. Validations
    val = f'''import {{ z }} from "zod";

const create{mod["NameCapitalized"]}ZodSchema = z.object({{
    body: z.object({{{mod["zodFields"]}
    }}),
}});

const update{mod["NameCapitalized"]}ZodSchema = z.object({{
    body: z.object({{{mod["zodFields"]}
    }}).partial(),
}});

export const {mod["nameSingle"]}Validations = {{
    create{mod["NameCapitalized"]}ZodSchema,
    update{mod["NameCapitalized"]}ZodSchema,
}};
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.validations.ts'), 'w') as f: f.write(val)

    # 4. Services
    srv = f'''import {{ I{mod["NameCapitalized"]} }} from "./{mod["name"]}.interface";
import {{ {mod["NameCapitalized"]}Model }} from "./{mod["name"]}.model";

const create{mod["NameCapitalized"]} = async (payload: I{mod["NameCapitalized"]}) => {{
    const result = await {mod["NameCapitalized"]}Model.create(payload);
    return result;
}};

const getAll{mod["NamePluralCapitalized"]} = async () => {{
    const result = await {mod["NameCapitalized"]}Model.find({{ isDeleted: false }}).sort({{ createdAt: -1 }});
    return result;
}};

const get{mod["NameCapitalized"]}ById = async (id: string) => {{
    const result = await {mod["NameCapitalized"]}Model.findById(id);
    return result;
}};

const update{mod["NameCapitalized"]} = async (id: string, payload: Partial<I{mod["NameCapitalized"]}>) => {{
    const result = await {mod["NameCapitalized"]}Model.findByIdAndUpdate(id, payload, {{ new: true }});
    return result;
}};

const softDelete{mod["NameCapitalized"]} = async (id: string) => {{
    const result = await {mod["NameCapitalized"]}Model.findByIdAndUpdate(id, {{ isDeleted: true }}, {{ new: true }});
    return result;
}};

const permanentDelete{mod["NameCapitalized"]} = async (id: string) => {{
    const result = await {mod["NameCapitalized"]}Model.findByIdAndDelete(id);
    return result;
}};

export const {mod["nameSingle"]}Services = {{
    create{mod["NameCapitalized"]},
    getAll{mod["NamePluralCapitalized"]},
    get{mod["NameCapitalized"]}ById,
    update{mod["NameCapitalized"]},
    softDelete{mod["NameCapitalized"]},
    permanentDelete{mod["NameCapitalized"]},
}};
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.services.ts'), 'w') as f: f.write(srv)

    # 5. Controllers
    ctrl = f'''import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import {{ Request, Response }} from "express";
import {{ {mod["nameSingle"]}Services }} from "./{mod["name"]}.services";

const create{mod["NameCapitalized"]} = catchAsync(async (req: Request, res: Response) => {{
    const result = await {mod["nameSingle"]}Services.create{mod["NameCapitalized"]}(req.body);

    sendResponse(res, {{
        statusCode: httpStatus.CREATED,
        success: true,
        message: "{mod["NameCapitalized"]} created successfully",
        data: result,
    }});
}});

const getAll{mod["NamePluralCapitalized"]} = catchAsync(async (req: Request, res: Response) => {{
    const result = await {mod["nameSingle"]}Services.getAll{mod["NamePluralCapitalized"]}();

    sendResponse(res, {{
        statusCode: httpStatus.OK,
        success: true,
        message: "{mod["NamePluralCapitalized"]} retrieved successfully",
        data: result,
    }});
}});

const get{mod["NameCapitalized"]}ById = catchAsync(async (req: Request, res: Response) => {{
    const {{ id }} = req.params;
    const result = await {mod["nameSingle"]}Services.get{mod["NameCapitalized"]}ById(id);

    sendResponse(res, {{
        statusCode: httpStatus.OK,
        success: true,
        message: "{mod["NameCapitalized"]} retrieved successfully",
        data: result,
    }});
}});

const update{mod["NameCapitalized"]} = catchAsync(async (req: Request, res: Response) => {{
    const {{ id }} = req.params;
    const result = await {mod["nameSingle"]}Services.update{mod["NameCapitalized"]}(id, req.body);

    sendResponse(res, {{
        statusCode: httpStatus.OK,
        success: true,
        message: "{mod["NameCapitalized"]} updated successfully",
        data: result,
    }});
}});

const softDelete{mod["NameCapitalized"]} = catchAsync(async (req: Request, res: Response) => {{
    const {{ id }} = req.params;
    const result = await {mod["nameSingle"]}Services.softDelete{mod["NameCapitalized"]}(id);

    sendResponse(res, {{
        statusCode: httpStatus.OK,
        success: true,
        message: "{mod["NameCapitalized"]} deleted successfully",
        data: result,
    }});
}});

export const {mod["nameSingle"]}Controllers = {{
    create{mod["NameCapitalized"]},
    getAll{mod["NamePluralCapitalized"]},
    get{mod["NameCapitalized"]}ById,
    update{mod["NameCapitalized"]},
    softDelete{mod["NameCapitalized"]},
}};
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.controllers.ts'), 'w') as f: f.write(ctrl)

    # 6. Routes
    rots = f'''import express from "express";
import {{ {mod["nameSingle"]}Controllers }} from "./{mod["name"]}.controllers";
import validateRequest from "../../middlewares/validateRequest";
import {{ {mod["nameSingle"]}Validations }} from "./{mod["name"]}.validations";

const router = express.Router();

router.post("/", validateRequest({mod["nameSingle"]}Validations.create{mod["NameCapitalized"]}ZodSchema), {mod["nameSingle"]}Controllers.create{mod["NameCapitalized"]});
router.get("/", {mod["nameSingle"]}Controllers.getAll{mod["NamePluralCapitalized"]});
router.get("/:id", {mod["nameSingle"]}Controllers.get{mod["NameCapitalized"]}ById);
router.patch("/:id", validateRequest({mod["nameSingle"]}Validations.update{mod["NameCapitalized"]}ZodSchema), {mod["nameSingle"]}Controllers.update{mod["NameCapitalized"]});
router.delete("/:id", {mod["nameSingle"]}Controllers.softDelete{mod["NameCapitalized"]});

export const {mod["nameSingle"]}Routes = router;
'''
    with open(os.path.join(dir_path, f'{mod["name"]}.routes.ts'), 'w') as f: f.write(rots)

print("All modules generated successfully!")
