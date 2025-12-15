export interface ICrud<T> {
    getById(id: number | string): Promise<T | null>;
    createOne(data: Partial<T>): Promise<T>;
    updateOne(id: number | string, data: Partial<T>): Promise<T | null>;
    deleteOne(id: number | string): Promise<boolean>;
}

export interface IBaseListQuery {
    page?: number;
    pageSize?: number;
    search?: string;
    sortField?: string;
    sortOrder?: "ASC" | "DESC";
    filters?: Record<string, any>;
    include?: any;
    attributes?: string[];
    paranoid?: boolean;
    group?: any;
    having?: any;
}
