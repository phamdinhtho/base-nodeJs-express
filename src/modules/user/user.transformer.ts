import * as _ from "lodash";

export default class UserTransformer {
    mapUser(user: any) {
        user = JSON.parse(JSON.stringify(user));
        delete user.password;
        return {
            ...user
        }
    }
}