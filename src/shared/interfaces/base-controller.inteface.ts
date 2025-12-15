export interface IBaseController<T, ListParams = any, OneParams = any> {
    list(params: ListParams): Promise<{
        totalItems: number;
        page?: number | undefined;
        pageSize?: number | undefined;
        data: T[];
    }>;

    getOne(id: number | string, params?: OneParams): Promise<T | null>;

    create(data: any): Promise<T>;

    update(id: number | string, data: any): Promise<T>;

    delete(id: number | string): Promise<{
        success: boolean;
    }>;
}
