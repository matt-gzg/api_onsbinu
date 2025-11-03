import { AppDataSource } from "@shared/typeorm/data-source"
import User, { UserType } from "../entities/User";

export const UsersRepository = AppDataSource.getRepository(User).extend({
    async findByName(name: string): Promise<User | null> {
        const user = await this.findOne({ where: { name } });
        return user;
    },

    async findById(id: string): Promise<User | null> {
        const user = await this.findOne({ where: { id } });
        return user;
    },

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.findOne({ where: { email } });
        return user;
    },

    async findByIdWithProfile(id: string): Promise<User | null> {
        const user = await this.findOne({ where: { id }, relations: ['profile'] });
        return user;
    },

    async findByType(usertype: UserType): Promise<User[] | null> {
        const users = await this.find({ where: { usertype }, relations: ['profile'] });
        return users;
    }
})
