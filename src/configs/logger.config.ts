import pino from "pino";
import path from "path";

const logger = pino({
    nestedKey: 'payload',
}, pino.destination(path.join(__dirname, "../logs/logger.log")));

export default logger;
