import { hash } from "bcryptjs";
import AppError from "@shared/errors/AppError";
import User, { UserType } from "../typeorm/entities/User";
import { UsersRepository } from "../typeorm/repositories/UsersRepository";

interface IRequest {
    name: string;
    email: string;
    password: string;
    usertype: UserType;
}

export default class CreateUserService {
    public async execute({ name, email, password, usertype }: IRequest): Promise<User> {
        const emailExists = await UsersRepository.findByEmail(email);
        if (emailExists) {
            throw new AppError('Email address already used.');
        }
        const hashedPassword = await hash(password, 8);
        const user = UsersRepository.create({
            name,
            email,
            password: hashedPassword,
            usertype
        });
        await UsersRepository.save(user);
        return user;
    }
}