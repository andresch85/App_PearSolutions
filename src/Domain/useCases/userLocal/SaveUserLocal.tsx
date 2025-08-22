import { UserLocalRepositoryImpl } from "@/src/Data/repositories/UserLocalRepository";
import { User } from "../../entities/User";


const {save} = new UserLocalRepositoryImpl();

export const SaveUserLocalUseCase = async (user: User)=>{
    return await save(user);
}