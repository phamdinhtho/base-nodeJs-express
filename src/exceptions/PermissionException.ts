import HttpException from "./HttpException";

class PermissionException extends HttpException {
    constructor() {
        super(403, "You don't have permission!");
    }
}

export default PermissionException;
