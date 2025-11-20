import Joi from 'joi';

export const userSignupCheck = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(5),
}); 

export const userLoginCheck = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(5).required(),
});