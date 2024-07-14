import { Column, Table, DataType, BelongsTo } from "sequelize-typescript";
import { hashSync, genSaltSync, compareSync } from "bcryptjs";
import { BaseModel } from "../base/base.model";
@Table({
    tableName: "users",
    timestamps: true,
})
export default class User extends BaseModel<User> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    userName!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    fullName!: string | null;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    email!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    avatar!: string | null;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    gender!: string | null;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    dateOfBirth!: Date | null;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    phoneNumber!: string | null;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        set(value: string) {
            const salt = genSaltSync(8);
            const hashedPassword = hashSync(value, salt);
            this.setDataValue("password", hashedPassword);
        },
    })
    password!: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    isActive!: boolean;

    @BelongsTo(() => User, "updatedBy")
    updatedByUser!: User;

    generateHash(password: string): string {
        return hashSync(password, genSaltSync(8));
    }

    validPassword(password: string): boolean {
        return compareSync(password, this.password);
    }
}
