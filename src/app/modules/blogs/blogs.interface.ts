export interface IBlog {
    _id?: string;

    title: string;
    slug: string;
    content: string;
    coverImage?: string;
    tags?: string[];
    isPublished?: boolean;
    publishedAt?: Date;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
