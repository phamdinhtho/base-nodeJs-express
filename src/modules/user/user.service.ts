import { models } from "../../database/sequelize";
import { BaseCrudService } from "../base/base.service";
import User from "./user.model";

export default class UserService extends BaseCrudService<User> {
    constructor() {
        super(models.User);
    }
    async getUserById(id: number) {
        const user = await this.repository.findByPk(id);
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    }

    async getUsers(queryParams: any) {
        const users = await this.repository.findAll(queryParams);
        return users;
    }

    async create(userProfile: any, hashedPassword: string) {
        const user = await this.repository.create({
            ...userProfile,
            password: hashedPassword,
        });
        return user;
    }

    async updateUser(userId: number, data: any) {
        const userData = await this.repository.update(data, { where: { id: userId } });
        return userData;
    }
}
