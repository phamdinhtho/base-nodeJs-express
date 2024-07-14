import * as express from "express";

interface Request extends express.Request {
    user: any;
    messages: any;
}

interface Response extends express.Response {}
interface NextFunction extends express.NextFunction {}   

export { Request, Response, NextFunction };
