export interface IEducation {
    _id?: string;

    degree: string;
    institution: string;
    startDate: Date;
    endDate?: Date;
    isCurrent?: boolean;
    description?: string;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
