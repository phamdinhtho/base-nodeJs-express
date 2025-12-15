import { Request, Response } from "express";
import { Controller, Get, Post, Put, Delete, Params, Body, Req, Res } from "@decorators/express";

import UserService from "./user.service";
import HttpResponseMiddleware from "../../middlewares/response.middleware";
import { IBaseListQuery } from "../../shared/interfaces/crud.interface";

@Controller("/user")
export default class UserController {
    private service = new UserService();

    /** ===================== LIST ===================== */
    @Get("/")
    public async list(@Req() req: Request, @Res() response: Response) {
        const query = req.query as unknown as IBaseListQuery;
        const result = await this.service.list(query);

        return HttpResponseMiddleware.success(response, result);
    }

    /** ===================== GET ONE ===================== */
    @Get("/:id")
    public async getOne(@Params("id") id: string, @Res() response: Response) {
        const user = await this.service.getById(id);
        return HttpResponseMiddleware.success(response, user);
    }

    /** ===================== CREATE ===================== */
    @Post("/")
    public async createOne(@Body() body: any, @Res() response: Response) {
        const user = await this.service.createOne(body);
        return HttpResponseMiddleware.success(response, user, 201);
    }

    /** ===================== UPDATE ===================== */
    @Put("/:id")
    public async updateOne(@Params("id") id: string, @Body() body: any, @Res() response: Response) {
        const user = await this.service.updateOne(id, body);
        return HttpResponseMiddleware.success(response, user);
    }

    /** ===================== DELETE ===================== */
    @Delete("/:id")
    public async deleteOne(@Params("id") id: string, @Res() response: Response) {
        const success = await this.service.deleteOne(id);
        return HttpResponseMiddleware.success(response, { success });
    }
}
