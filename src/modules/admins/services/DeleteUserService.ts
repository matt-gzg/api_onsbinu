import AppError from "@shared/errors/AppError";
import { UsersRepository } from "../typeorm/repositories/UsersRepository";

interface IRequest {
    id: string;
}

export default class DeleteUserService{
    public async execute({ id }: IRequest): Promise<void> {
        const user = await UsersRepository.findById(id);
        if (!user) {
            throw new AppError('Admin not found.');
        }
        await UsersRepository.remove(user);
    }
}