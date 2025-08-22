import { AuthRepositoryImpl } from "@/src/Data/repositories/AuthRepository";


const { login } = new AuthRepositoryImpl();

export const LoginAuthUseCase = async (email: string, password: string) => {
    return await login(email, password);
}