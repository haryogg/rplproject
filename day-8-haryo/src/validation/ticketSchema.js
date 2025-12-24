import Joi from "joi";

export const createTicketSchema = Joi.object ({
    title: Joi.string().min(3).required(),
    description: Joi.string().allow("").optional(),
    priority: Joi.string().valid("low", "medium", "high").optional()
});