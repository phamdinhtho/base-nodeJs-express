import * as express from "express";

import { AuthService } from "./auth.service";
import { UserService } from "../user/user.service";
import constants from "../../utils/constants";
import validationMiddleware from "../../middlewares/validation.middleware";
import validator from "./auth.validator";
import HttpResponseMiddleware from "../../middlewares/response.middleware";

// @Controller('/auth')
class AuthenticationController {
    public router = express.Router();
    private readonly authService = new AuthService();
    private readonly userService = new UserService();

    // @Post('/login')
    // @Use(validationMiddleware(validator.login))
    // private async loggingIn(request: express.Request, response: express.Response, next: express.NextFunction) {
    //     try {
    //         const data: any = request.body;
    //         const result: any = await this.authService.loggingIn(data);

    //         if (Object.keys(result).length === 0) {
    //             return HttpResponseMiddleware.error(response, "Invalid parameters", 400);
    //         }
    //         result.password = undefined;
    //         return HttpResponseMiddleware.success(response, result);
    //     } catch (err) {
    //         next(err);
    //     }
    // }

    // @Post('/register')
    // @Use(validationMiddleware(validator.createUser))
    // private async registration(request: express.Request, response: express.Response, next: express.NextFunction) {
    //     try {
    //         const userData: any = request.body;
    //         const userExisted: any = await this.userService.getUser({ userName: userData.userName });

    //         if (userExisted && !userExisted.isDelete) {
    //             if (userExisted.isActive) {
    //                 return HttpResponseMiddleware.error(response, "User already exists", 400);
    //             } else {
    //                 return HttpResponseMiddleware.error(response, "User is locked", 400);
    //             }
    //         } else {
    //             const user = await this.authService.register(userData);
    //             if (Object.keys(user).length === 0) {
    //                 return HttpResponseMiddleware.error(response, "Error registering user", 500);
    //             }
    //             return HttpResponseMiddleware.success(response, user, constants.HTTP.STATUS.CREATED);
    //         }
    //     } catch (err) {
    //         next(err);
    //     }
    // }
}

export default AuthenticationController;
