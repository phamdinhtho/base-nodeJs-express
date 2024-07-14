import { Model, Column, DataType } from 'sequelize-typescript';
import { Sequelize } from 'sequelize';

export class BaseModel<T> extends Model<T> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;
    
    @Column({
        type: DataType.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    })
    createdAt!: Date;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    updatedAt!: Date | null;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    createdBy!: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: true,
    })
    updatedBy!: number | null;
}