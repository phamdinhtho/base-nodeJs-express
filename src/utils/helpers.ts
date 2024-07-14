const CryptoJS = require("crypto-js");
import * as jwt from "jsonwebtoken";
import constants from "./constants";
const possible = ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz", "0123456789", "!@#$%^&*"];


export const randomCode = (length: number) => {
    const strArray = new Array(length);
    for (let i = 0; i < strArray.length; i++) {
        strArray[i] = possible[2].charAt(Math.floor(Math.random() * possible[2].length));
    }
    return strArray.join("");
};

export const crypto = (message, key) => {
    const encryptedKey = CryptoJS.HmacSHA1(message, key);
    return CryptoJS.enc.Base64.stringify(encryptedKey);
};

export const createLoginToken = (id: string) =>
    jwt.sign(
        {
            userId: id,
        },
        constants.JWT_SECRET,
        {
            expiresIn: 3000,
        },
    );

export const getErrorsJoi = (error) => {
    const details = [];
    if (error) {
        error.details.forEach((ele) => {
            details.push({
                key: ele.context.key,
                message: ele.message,
            });
        });
    }
    return details;
};

export const createAccessToken = (user: any) => {
    const secret = constants.JWT_SECRET;
    const dataStoredInToken: any = {
        userId: user.id,
    };
    return jwt.sign(dataStoredInToken, secret, {});
}
