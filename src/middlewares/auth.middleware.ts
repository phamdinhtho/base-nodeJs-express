import { NextFunction, Response } from "express";
import * as jwt from "jsonwebtoken";
import constants from "../utils/constants";
import AuthenticationTokenMissingException from "../exceptions/AuthenticationTokenMissingException";
import WrongAuthenticationTokenException from "../exceptions/WrongAuthenticationTokenException";
import DataStoredInToken from "../interfaces/dataStoredInToken";
import RequestWithUser from "../interfaces/requestWithUser.interface";
import UserService from "../modules/user/user.service";

async function authMiddleware(request: RequestWithUser, response: Response, next: NextFunction) {
    if (request.headers.authorization) {
        const token: any = request.headers.authorization?.replace("Bearer ", "");
        try {
            const verificationResponse = jwt.verify(token, constants.JWT_SECRET) as DataStoredInToken;
            const id = verificationResponse.userId;
            const user = await new UserService().repository.findByPk(id);
            if (user) {
                request.user = user?.toJSON() as any;
                next();
            } else {
                next(new WrongAuthenticationTokenException());
            }
        } catch (error) {
            next(new WrongAuthenticationTokenException());
        }
    } else {
        next(new AuthenticationTokenMissingException());
    }
}

export default authMiddleware;
