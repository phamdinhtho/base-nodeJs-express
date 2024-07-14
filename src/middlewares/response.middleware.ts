import { Response } from 'express';

interface HttpResponseBody {
    status: number;
    message: string;
    data?: any;
}

class HttpResponseMiddleware {
    public static success(response: Response, data: any, status = 200): Response {
        const responseBody: HttpResponseBody = {
            status,
            message: "Successfully",
            data: data
        };
        return response.status(status).send(responseBody);
    }
    public static error(response: Response, message: string, status = 500, data?: any): Response {
        const responseBody: HttpResponseBody = {
            status,
            message,
            data
        };
        return response.status(status).send(responseBody);
    }
}

export default HttpResponseMiddleware;
