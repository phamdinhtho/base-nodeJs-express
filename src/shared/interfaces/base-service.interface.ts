import { IBaseListQuery, ICrud } from "./crud.interface";

export interface IBaseService<T> extends ICrud<T> {
    list(query: IBaseListQuery): Promise<{
        data: T[];
        totalItems: number;
        page: number;
        pageSize: number;
    }>;

    count(filters?: Record<string, any>): Promise<number>;

    bulkInsert(entities: Partial<T>[], options?: { chunkSize?: number }): Promise<T[]>;

    softDelete(id: number | string): Promise<boolean>;

    restore(id: number | string): Promise<boolean>;

    executeQuery(query: string, options?: any): Promise<any>;
}
