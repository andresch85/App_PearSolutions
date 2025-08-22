import React, { useContext } from 'react'
import { RemoveUserLocalUseCase } from '@/src/Domain/useCases/userLocal/RemoveUserLocal';
import { useUserLocal } from '@/src/Presentation/hooks/useUserLocal';
import { UserContext } from '@/src/Presentation/context/UserContext';


const ProfileInfoViewModel = () => {

    const {user, removeUserSession} = useContext(UserContext);

  

    return {
        removeUserSession,
        user
    }
}

export default ProfileInfoViewModel;
