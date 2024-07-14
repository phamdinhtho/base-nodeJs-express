import express, { Application } from "express";
import "reflect-metadata";
import cors from "cors";
import bodyParser from "body-parser";
import fileUpload from "express-fileupload";
import expressPinoLogger from "express-pino-logger";
import { attachControllers } from "@decorators/express";
import errorMiddleware from "./middlewares/error.middleware";
import logger from "./configs/logger.config";
import UserController from "./modules/user/user.controller";
import constants from "./utils/constants";
import { getMessages } from "./locales/index";

class App {
    public app: Application;

    constructor() {
        this.app = express();
        this.connectToTheDatabase();
        this.initializeMiddlewares();
        this.initializeControllers();
        this.initializeErrorHandling();
    }

    public listen() {
        const port = process.env.PORT || 3003;
        this.app.listen(port, () => {
            console.log(`App listening on the port ${port}`);
        });
    }

    private initializeMiddlewares() {
        this.app.use(cors());
        this.app.use(bodyParser.json());
        this.app.use(
            fileUpload({
                limits: { fileSize: 50 * 1024 * 1024 },
            }),
        );
        this.app.use(
            expressPinoLogger({
                logger,
                autoLogging: true,
            }),
        );
        this.app.use(express.static("src"));
        this.app.all("*", (req, res, next) => {
            req.headers.language = req.headers.language || constants.DEFAULT_LANGUAGE;
            next();
        });
        this.app.use(getMessages);
    }

    private initializeErrorHandling() {
        this.app.use(errorMiddleware);
    }

    private initializeControllers() {
        const router = express.Router();
        attachControllers(router, [UserController]);
        this.app.use("/api", router, (err, req, res, next) => {
            if (err) {
                const statusCode = err.status || 500;
                const message = req.messages[err.message] || err.message;
                return res.status(statusCode).send({
                    status: statusCode,
                    message,
                    ...(err?.sysError ? { sysError: err.sysError } : {}),
                });
            }
            next();
        });
    }

    private async connectToTheDatabase() {}
}

export default App;
