import AppError from "@shared/errors/AppError";
import User from "../typeorm/entities/User";
import { UsersRepository } from "../typeorm/repositories/UsersRepository";

interface IRequest{
    id: string
}

export default class ShowUserService{
    public async execute({id}: IRequest): Promise<User | void>{
        const user = await UsersRepository.findById(id)
        if(!user){
            throw new AppError('User not found.')
        }
        return user
    }
}