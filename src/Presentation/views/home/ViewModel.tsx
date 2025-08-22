import React, { useState, useEffect, useContext} from 'react'
import { LoginAuthUseCase } from '@/src/Domain/useCases/auth/LoginAuth';
import { SaveUserLocalUseCase } from '@/src/Domain/useCases/userLocal/SaveUserLocal';
import { GetUserLocalUseCase } from '@/src/Domain/useCases/userLocal/GetUserLocal';
import { useUserLocal } from '../../hooks/useUserLocal';
import { UserContext } from '../../context/UserContext';

const HomeViewModel = () => {

    const [errorMessage, setErrorMessage] = useState('');
    //Capturar datos del inputText
    const [values, setValues] = useState({
        email: '',
        password: '',
    });

    //const {user,getUserSession} = useUserLocal();
    const { user, saveUserSession} = useContext (UserContext);
    console.log('USUARIO SESION: ' + JSON.stringify(user));

   /*  useEffect(() => {
       GetUserSession();
    }, [])

    const GetUserSession = async ()=>{
        const user = await GetUserUseCase();
        console.log('USUARIO SESION: ' + JSON.stringify(user));
    }
     */

    const onChange = (property: string, value: any) => {
        setValues({ ...values, [property]: value });
    }

    const login = async () => {
        if (isValidForm()) {
            const response = await LoginAuthUseCase(values.email, values.password);
            console.log('RESPONSE: ' + JSON.stringify(response));
            if(!response.success){
               setErrorMessage(response.message); 
            }
            else{
               saveUserSession(response.data);
            }

        }

    }

    const isValidForm = (): boolean => {

        if (values.email === '') {
            setErrorMessage('Ingresa el correo electrónico');
            return false;
        }
        if (values.password === ' ') {
            setErrorMessage('Ingresa la contraseña');
            return false;
        }

        return true;

    }

    return {
        ...values,
        user,
        onChange,
        login,
        errorMessage
    }
}


export default HomeViewModel;