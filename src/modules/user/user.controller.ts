import { Request, Response, NextFunction } from "express";
import {
    Request as RequestDecorator,
    Response as ResponseDecorator,
    Next,
    Controller,
    Get,
    Post,
    Params,
} from "@decorators/express";
import UserService from "./user.service";
import HttpResponseMiddleware from "../../middlewares/response.middleware";

@Controller("/user")
export default class UserController {
    private userService = new UserService();

    @Get("/")
    public async getUsers(
        @RequestDecorator() request: Request,
        @ResponseDecorator() response: Response,
        next: NextFunction,
    ) {
        const users = await this.userService.getUsers({});
        return HttpResponseMiddleware.success(response, users);
    }

    @Get("/:id")
    public async getUser(
        @RequestDecorator() request: Request,
        @ResponseDecorator() response: Response,
        @Next() next: NextFunction,
        @Params("id") id: string,
    ) {
        try {
            const user = await this.userService.getUserById(+id);
            return HttpResponseMiddleware.success(response, user);
        } catch (err) {
            next(err);
        }
    }

    @Post("/")
    public async create(
        @RequestDecorator() request: Request,
        @ResponseDecorator() response: Response,
        next: NextFunction,
    ) {
        try {
            // const newUser = await this.userService.create(req.body, "");
            // return HttpResponseMiddleware.success(response, newUser);
        } catch (err) {
            next(err);
        }
    }
}
