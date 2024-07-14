import * as jwt from "jsonwebtoken";
import { randomCode } from "../../utils/helpers";
import { crypto, createAccessToken } from "../../utils/helpers";
import constants from "../../utils/constants";
import { UserService } from "../user/user.service";

export class AuthService {
    private userService = new UserService();

    constructor() {}

    async loggingIn(loginData: any) {
        const { userName } = loginData;
        const query = {
            userName,
            isActive: true,
            isDelete: false
        };
        const user: any = await this.userService.getUser(query);
        const hashedPassword = crypto(constants.PASSWORD_MESSAGE, loginData.password);

        if (!user || user?.password !== hashedPassword) {
            return {};
        }

        const accessToken = createAccessToken(user);

        return {
            ...user,
            accessToken,
        };
    }

    async register(userProfile: any) {
        const randomPassword = randomCode(10).toString();
        const hashedPassword = crypto(constants.PASSWORD_MESSAGE, userProfile.password || randomPassword);
        const user = await this.userService.createUser(userProfile, hashedPassword);
        if(user){
            const token = jwt.sign(
                {
                    userId: user.id,
                },
                constants.JWT_SECRET,
                {
                    expiresIn: 60 * 5,
                },
            );
    
            return { token, ...user };
        }
        
        return {};
    }
}
