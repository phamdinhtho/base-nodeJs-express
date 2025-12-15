export interface IBaseEntity {
    id: number | string;
    createdAt?: Date;
    updatedAt?: Date;
    createdBy?: number | string;
    updatedBy?: number | string;
}
