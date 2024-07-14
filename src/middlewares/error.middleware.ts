import { NextFunction, Request, Response } from "express";
import { Request as RequestDecorator, Response as ResponseDecorator, Next } from '@decorators/express';
import HttpException from "../exceptions/HttpException";
import constants from "../utils/constants";
import logger from "../configs/logger.config";

interface HttpResponseBody {
    status: number;
    message: string;
    sysError?: any;
}

function errorMiddleware(error: HttpException, request: Request, response: Response, next: NextFunction) {
    const status = error.status || 500;
    const responseBody: HttpResponseBody = {
        status,
        message: "unsuccessfully",
        sysError: {
            errorParams: {
                code: mapStatusToMessage(status),
                message: error?.message || "Something went wrong",
                field: error?.param || "",
            },
        },
    };
    logger.error(`[${request.method}] ${request.path} >> StatusCode:: ${status}, Message:: ${error?.message}`);
    response.status(status).send(responseBody);
}

const mapStatusToMessage = (status: number) => {
    return constants.HTTP.STATUS_CODE[status] || "Unknown";
};

export default errorMiddleware;
