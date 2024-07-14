import models from "../../database/sequelize";
import BaseRepository from "../base/base.repository";
export default class UserRepository extends BaseRepository {
    private user = models.User;

    constructor() {
        super(models.User);
    }

    async findByParams(queryParams: any) {
        const result = await this.user.findOne({
            where: {
                ...queryParams,
            },
        });
        return result?.toJSON();
    }
}
