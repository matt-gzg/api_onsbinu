import { NextFunction, Request, Response } from "express";
import ListUserService from "../services/ListUserService";
import CreateUserService from "../services/CreateUserService";
import DeleteUserService from "../services/DeleteUserService";
import ShowUserService from "../services/ShowUserService";

export default class UsersController {

    public async index(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const listUsers = new ListUserService();
            const users = await listUsers.execute();
            return response.json(users);
        }
        catch (err) {
            next(err);
        }
    }

    public async show(request: Request, response: Response, next: NextFunction): Promise<Response | void>{
        try {
            const { id } = request.params
            const showUser = new ShowUserService()
            const user = await showUser.execute({id})
            return response.json(user)
        } catch(err) {
            next(err)
        }
    }

    public async create(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const { name, email, password, usertype } = request.body;
            const createUser = new CreateUserService();
            const user = await createUser.execute({ name, email, password, usertype });
            return response.json(user);
        }
        catch (err) {
            next(err);
        }
    }

    public async delete(request: Request, response: Response, next: NextFunction): Promise<Response | void>{
        try {
            const { id } = request.params
            const deleteUser = new DeleteUserService()
            deleteUser.execute( { id } )
            return response.json([])
        } catch(err) {
            next(err)
        }
    }
}