import React, { useEffect,useState } from 'react'
import { GetUserLocalUseCase } from '@/src/Domain/useCases/userLocal/GetUserLocal';
import { User } from '@/src/Domain/entities/User';


export const useUserLocal = () => {

    const [user, setUser] = useState<User>()

    useEffect(() => {
        getUserSession();
    }, [])



    const getUserSession = async () => {
        const user = await GetUserLocalUseCase();
        setUser(user);
        console.log('USUARIO SESION: ' + JSON.stringify(user));
    }

    return {user,getUserSession}

}
