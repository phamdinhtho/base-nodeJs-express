import { Model, Column, DataType } from "sequelize-typescript";
import { Sequelize } from "sequelize";

export class BaseModel<T> extends Model<T> {
    @Column({
        type: DataType.UUID,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.DATE,
        allowNull: false,
        defaultValue: DataType.NOW,
    })
    createdAt!: Date;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    updatedAt!: Date | null;

    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    createdBy!: string;

    @Column({
        type: DataType.UUID,
        allowNull: true,
    })
    updatedBy!: string | null;
}
