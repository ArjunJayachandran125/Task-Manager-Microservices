import Joi from 'joi';

export const createTaskCheck = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    status: Joi.string().valid('Pending', 'Completed').default('Pending'),
});

export const updateTaskCheck = Joi.object({
    title: Joi.string(),
    description: Joi.string(),
    status: Joi.string().valid('Pending', 'Completed'),
});