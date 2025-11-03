import { Router } from "express";
import { celebrate, Joi, Segments } from "celebrate";
import UsersController from "../controllers/UsersController";

const usersRouter = Router();
const usersController = new UsersController();

usersRouter.get('/', async (req, res, next) => {
    try {
        await usersController.index(req, res, next);
    }
    catch (err) {
        next(err);
    }
});

usersRouter.post('/',
    celebrate({
        [Segments.BODY]: {
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
        }
    }),
    async (req, res, next) => {
        try {
            await usersController.create(req, res, next);
        }
        catch (err) {
            next(err);
        }
    });

usersRouter.delete('/:id',
    celebrate({
        [Segments.PARAMS]: {
            id: Joi.string().uuid().required(),
        }
    }),
    async (req, res, next) => {
        try {
            await usersController.delete(req, res, next);
        }
        catch (err) {
            next(err);
        }
    });

export default usersRouter;