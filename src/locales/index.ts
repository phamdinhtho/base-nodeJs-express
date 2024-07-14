import * as IExpress from "../interfaces/express.interface";
import * as vi from "./vi.json";
import * as en from "./en.json";
import constants from "../utils/constants";

const getMessages = (request: IExpress.Request, response: IExpress.Response, next: IExpress.NextFunction) => {
    const code = request.headers?.language || constants.DEFAULT_LANGUAGE;
    switch (code) {
        case "en-US":
            request.messages = en;
            break;
        default:
            request.messages = vi;
    }
    next();
};

const getLocaleMessages = (code: string) => {
    switch (code) {
        case "en-US":
            return en;
        default:
            return vi;
    }
};

export default getLocaleMessages;
export { getMessages };
