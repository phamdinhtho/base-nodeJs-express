import { Sequelize } from "sequelize-typescript";
import * as dbConfig from "../configs/db.config.json";

import User from "../modules/user/user.model";

const env = /*process.env.environment ||*/ "development";
const config = dbConfig[env];
const sequelize = new Sequelize({
    database: config.database,
    username: config.username,
    password: config.password,
    host: config.host,
    port: config.port,
    dialect: config.dialect as "postgres" | "mysql",
    logging: config.logging,
    models: [User],
});

sequelize
    .authenticate()
    .then(() => console.log(`Connected to Database, port: ${config.port}`))
    .catch((err) => console.log(err));

const models: any = sequelize.models;

export { sequelize, models };
