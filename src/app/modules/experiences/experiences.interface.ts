export interface IExperience {
    _id?: string;

    title: string;
    company: string;
    location?: string;
    startDate: Date;
    endDate?: Date;
    isCurrent?: boolean;
    description: string;
    technologies?: string[];
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
