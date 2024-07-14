import * as Joi from "joi";
export default {
    createUser: Joi.object({
        password: Joi.string().required(),
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        phoneNumber: Joi.string().required(),
        role: Joi.number().optional(),
    }),
    updateUser: Joi.object({
        password: Joi.string().optional(),
        firstName: Joi.string().optional(),
        lastName: Joi.string().optional(),
        phoneNumber: Joi.string().optional(),
        role: Joi.number().optional(),
        isActive: Joi.bool().optional()
    }),
    
    login: Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
    }),
};
