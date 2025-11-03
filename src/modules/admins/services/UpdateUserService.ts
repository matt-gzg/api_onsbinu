import { UserType } from "../typeorm/entities/User";

interface IRequest{
    id: string
    name: string;
    email: string;
    password: string;
    usertype: UserType; //n sei se isso pode ser editavel ou nao
}

export default class UpdateUserService{
    //vo deixa sem por enquanto
}