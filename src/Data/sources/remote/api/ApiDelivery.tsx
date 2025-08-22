import axios from 'axios';
import { User } from '../../../../Domain/entities/User';
import { LocalStorage } from '../../local/LocalStorage';

import AsyncStorage from '@react-native-async-storage/async-storage';

const ApiDelivery = axios.create({
    baseURL: 'http://10.189.195.44:3000/api',
    headers: {
        'Content-type': 'application/json'
    }
})

// const ApiDeliveryForImage = axios.create({
//     baseURL: 'http://10.189.195.231:3000/api',
//     headers: {
//         'Content-type': 'multipart/form-data',
//         'accept': 'application/json',
//     }
// });

// INTERCEPTORS

ApiDelivery.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            config.headers!['Authorization'] = token; // Ya contiene "JWT ..."
        } else {
            console.warn('⚠️ No se encontró token en AsyncStorage');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ApiDelivery.interceptors.request.use(
//     async(config) => {
//         const data = await LocalStorage().getItem('user');
//         if (data) {
//             const user: User = JSON.parse(data as any);
//             config.headers!['Authorization'] = user?.session_token!
//         }
//         return config;
//     }
// );

// ApiDeliveryForImage.interceptors.request.use(
//     async(config) => {
//         const data = await LocalStorage().getItem('user');
//         if (data) {
//             const user: User = JSON.parse(data as any);
//             config.headers!['Authorization'] = user?.session_token!
//         }
//         return config;
//     }
// );

export { ApiDelivery }