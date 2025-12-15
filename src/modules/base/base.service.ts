import { FindAndCountOptions, Model, ModelStatic, Op } from "sequelize";
import { IBaseService } from "../../shared/interfaces/base-service.interface";
import CustomClientException from "../../exceptions/CustomClientException";
import { IBaseListQuery } from "../../shared/interfaces/crud.interface";

export abstract class BaseCrudService<T extends Model> implements IBaseService<any> {
    public repository: ModelStatic<T>;

    constructor(model: ModelStatic<T>) {
        this.repository = model;
    }

    public async list(query: IBaseListQuery) {
        const {
            page,
            pageSize,
            search,
            sortField = "createdAt",
            sortOrder = "DESC",
            filters = {},
            include,
            attributes,
            paranoid = true,
            group,
            having,
        } = query;

        const where: any = { ...filters };

        if (search && this.buildSearchConditions) {
            where[Op.or] = this.buildSearchConditions(search);
        }

        const options: FindAndCountOptions = {
            where,
            limit: pageSize || undefined,
            offset: (page - 1) * pageSize || undefined,
            order: [[sortField, sortOrder]],
            distinct: true,
            include: include || undefined,
            attributes: attributes || undefined,
            paranoid,
            group,
            having,
        };

        const { rows, count } = await this.repository.findAndCountAll(options);

        return {
            data: rows.map((r) => r.toJSON()),
            totalItems: count,
            page,
            pageSize,
        };
    }

    public async getById(id: number | string) {
        const entity = await this.repository.findByPk(id);
        return entity?.toJSON() || null;
    }

    public async createOne(data: Partial<T>) {
        try {
            const entity = await this.repository.create(data as any);
            return entity.toJSON();
        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                throw new CustomClientException(`Mã đã tồn tại trong hệ thống: ${error.errors[0].value}`);
            } else {
                throw error;
            }
        }
    }

    public async updateOne(id: number | string, data: Partial<T>) {
        const entity = await this.repository.findByPk(id);
        if (!entity) return null;

        await entity.update(data as any);
        return entity.toJSON();
    }

    public async deleteOne(id: number | string) {
        const deleted = await this.repository.destroy({
            where: { id } as any,
        });
        return deleted > 0;
    }

    public async count(filters?: Record<string, any>) {
        return await this.repository.count({
            where: filters,
        });
    }

    public async bulkInsert(entities: Partial<T>[], options?: { chunkSize?: number }) {
        const chunkSize = options?.chunkSize ?? 200;
        const result: T[] = [];

        for (let i = 0; i < entities.length; i += chunkSize) {
            const chunk = entities.slice(i, i + chunkSize);
            const rows = await this.repository.bulkCreate(chunk as any[]);
            result.push(...rows);
        }

        return result.map((r) => r.toJSON() as any);
    }

    public async softDelete(id: number | string) {
        const result = await this.repository.update({ deletedAt: new Date() }, { where: { id } } as any);
        return result[0] > 0;
    }

    public async restore(id: number | string) {
        const result = await this.repository.update({ deletedAt: null }, { where: { id } } as any);
        return result[0] > 0;
    }

    public async executeQuery(query: string, options?: any) {
        return await this.repository.sequelize?.query(query, options);
    }

    protected searchableFields(): string[] {
        return [];
    }

    protected buildSearchConditions(keyword: string) {
        return this.searchableFields().map((field) => ({
            [field]: { [Op.iLike]: `%${keyword}%` },
        }));
    }
}
