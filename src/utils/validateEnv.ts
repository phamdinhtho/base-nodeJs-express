import { cleanEnv, str, num } from "envalid";

export default () => {
    cleanEnv(process.env, {
        PORT: num(),
    });
};
