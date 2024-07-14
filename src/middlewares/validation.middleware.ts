import * as express from "express";
import { getErrorsJoi } from "../utils/helpers";
import HttpException from "../exceptions/HttpException";

function validationMiddleware<T>(schema: any): express.RequestHandler {
    return async (req, res, next) => {
        try {
            await schema.validateAsync(req.body);
            next();
        } catch (error) {
            const details = getErrorsJoi(error);
            next(new HttpException(400, details.toString()));
        }
    };
}

export default validationMiddleware;
