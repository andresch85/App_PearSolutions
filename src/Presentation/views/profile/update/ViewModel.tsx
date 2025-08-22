import React, { useState, useContext } from 'react'
import { ApiDelivery } from '@/src/Data/sources/remote/api/ApiDelivery';
import { RegisterAuthUseCase } from '../../../../Domain/useCases/auth/RegisterAuth';

import { SaveUserLocalUseCase } from '@/src/Domain/useCases/userLocal/SaveUserLocal';
import { useUserLocal } from '../../../hooks/useUserLocal';
import { UpdateUserUseCase } from '@/src/Domain/useCases/user/UpdateUser';
import { User } from '@/src/Domain/entities/User';

import { UserContext } from '../../../context/UserContext';
import { ResponseApiDelivery } from '@/src/Data/sources/remote/models/ResponseApiDelivery';
import { ToastAndroid } from 'react-native';



const ProfileUpdateViewModel = (user: User) => {



 const [loading, setLoading] = useState(false);
  const { getUserSession } = useUserLocal();
  const [errorMessage, setErrorMessage] = useState('');
  const {saveUserSession }=useContext(UserContext);
  const [values, setValues] = useState({
    id: user.id,
   name: user.name || '',
  lastname: user.lastname || '',
  email: user.email || '',
});
 



//  Actualiza valores individuales del formulario
  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value })
  }

  const onChangeInfoUpdate = (name: string, lastname: string) => {
    setValues({ ...values, name, lastname })
  }

  // const update = async () => {   
  //   if (!isValidForm()) return;

  //   setLoading(true);
  //   try {
  //     const response = await UpdateUserUseCase(values);
  //     setLoading(false);

  //     console.log('RESULT:', response);

  //     if (response.success) {
  //       saveUserSession(response.data);
  //       ToastAndroid.show('Datos actualizados correctamente', ToastAndroid.SHORT);
  //     } else {
  //       setErrorMessage(response.message);
  //     }
  //   } catch (error) {
  //     setLoading(false);
  //     setErrorMessage('Error al actualizar usuario');
  //     console.error('Update error:', error);
  //   }
  // };

const update = async () => {
  if (isValidForm()) {
    setLoading(true);

    // Construimos el objeto completo de usuario para enviar
    const updatedUser: User = {
      ...user, // copiamos todos los datos actuales
      name: values.name,
      lastname: values.lastname,
      email: values.email,
    };

    const response = await UpdateUserUseCase(updatedUser);
    setLoading(false);

    console.log('RESULT: ' + JSON.stringify(response));
    if (response.success) {
      saveUserSession(response.data);
    } else {
      setErrorMessage(response.message);
    }
  }
}


  // Validación 
  const isValidForm = (): boolean => {
    if (values.name.trim() === '') {
      setErrorMessage('Ingresa tu nombre');
      return false;
    }
    if (values.lastname.trim() === '') {
      setErrorMessage('Ingresa tus apellidos');
      return false;
    }
    return true;
  };

  return {
    ...values,
    onChange,
    update,
    errorMessage,
    user,
    loading,
    onChangeInfoUpdate,
    getUserSession,
  };
};

export default ProfileUpdateViewModel;

//     // if (isValidForm()) {
//     //   setLoading(true);
//       //let response  = {} as ResponseApiDelivery;

     
//       const response = await UpdateUserUseCase(values);
//       setLoading(false);
//       console.log('RESULT: ' + JSON.stringify(response));
//       if (response.success) {
//         saveUserSession(response.data);

        
//       }
//       else {
//         setErrorMessage(response.message);
//       }


//     }



//   }

//   const isValidForm = (): boolean => {

//     if (values.name === '') {
//       setErrorMessage('Ingresa tu nombre ')
//       return false;
//     }
//     if (values.lastname === '') {
//       setErrorMessage('Ingresa tus apellidos ')
//       return false;
//     }





//     return true;



//   }

//   return {
//     ...values,
//     onChange, update, errorMessage, user, loading, onChangeInfoUpdate, getUserSession
//   }

// }


// export default ProfileUpdateViewModel;