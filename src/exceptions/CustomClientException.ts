class CustomClientException extends Error {
    public status: number;
    public message: string;

    constructor(message: string) {
        super(message);
        this.status = 409;
        this.message = message;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export default CustomClientException;
