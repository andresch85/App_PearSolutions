
import { AxiosError } from "axios";
import { User } from "../../Domain/entities/User";
import { AuthRepository } from '../../Domain/repositories/AuthRepository';
import { ApiDelivery } from "../sources/remote/api/ApiDelivery";
import { ResponseApiDelivery } from "../sources/remote/models/ResponseApiDelivery";
import AsyncStorage from "@react-native-async-storage/async-storage";


export class AuthRepositoryImpl implements AuthRepository {

    async register(user: User): Promise<ResponseApiDelivery> {
        try {

            const response = await ApiDelivery.post<ResponseApiDelivery>('/users/create', user);

            return Promise.resolve(response.data);


        } catch (error) {
            let e = (error as AxiosError);
            console.log('ERROR: ' + JSON.stringify(e.response?.data));
            const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
            return Promise.resolve(apiError)
        }
    }


    async login(email: string, password: string): Promise<ResponseApiDelivery> {
        try {

            const response = await ApiDelivery.post<ResponseApiDelivery>('/users/login', {
                email: email,
                password: password
            });
////nuevo codigo
            console.log('🔐 Login response:', JSON.stringify(response.data));
            // 🔐 Guardar el token
            const token = response.data.data?.session_token; // Ajusta esto si el token está en otra parte
            console.log('🔑 Token recibido:', token);
            if (token) {
                await AsyncStorage.setItem('token', token);
                console.log('📦 Token guardado en AsyncStorage:', token);
            } else {
                console.warn('⚠️ Token no encontrado en la respuesta del login');
            }


//******************** */

            return Promise.resolve(response.data);



        } catch (error) {
            let e = (error as AxiosError);
            console.log('ERROR: ' + JSON.stringify(e.response?.data));
            const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
            return Promise.resolve(apiError)
        }
    }

}
