export interface IService {
    _id?: string;

    title: string;
    description: string;
    icon?: string;
    features?: string[];
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
