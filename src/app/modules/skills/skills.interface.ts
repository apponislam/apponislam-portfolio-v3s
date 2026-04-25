export interface ISkill {
    _id?: string;

    name: string;
    category: "Frontend" | "Backend" | "Database" | "Tools" | "Soft Skills";
    icon?: string;
    proficiency: number;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
