import React, { useState } from 'react'
import { ApiDelivery } from '@/src/Data/sources/remote/api/ApiDelivery';
import { RegisterAuthUseCase } from '../../../Domain/useCases/auth/RegisterAuth';
// import * as ImagePicker from 'expo-image-picker';
import { SaveUserLocalUseCase } from '@/src/Domain/useCases/userLocal/SaveUserLocal';
import { useUserLocal } from '../../hooks/useUserLocal';


const RegisterViewModel = () => {


  const [errorMessage, setErrorMessage] = useState('');
  const [values, setValues] = useState({
    name: '',
    lastname: '',
    email: '',
    // image: '',
    password: '',
    confirmPassword: '',

  });

  const { user, getUserSession } = useUserLocal();
  const [loading,setLoading] =useState(false);
  // const [file, setFile] = useState<ImagePicker.ImagePickerAsset | null>(null);

  /* const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1

    });
  
    if (!result.canceled) {
      onChange('image',result.assets[0].uri);
      setFile(result.assets[0]);
    }
  }

  const takePhoto = async() =>{
     let result = await ImagePicker.launchCameraAsync({
       mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1

    });

        if (!result.canceled) {
      onChange('image',result.assets[0].uri);
      setFile(result.assets[0]);
    }
  }
 */

  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value })
  }

  const register = async () => {

    if (isValidForm()) {
      setLoading(true);
      const response = await RegisterAuthUseCase(values);
      setLoading(false);
      console.log('RESULT: ' + JSON.stringify(response));
      if (response.success) {
        await SaveUserLocalUseCase(response.data);
        getUserSession();
      }
      else{
        setErrorMessage(response.message);
      }


    }



  }

  const isValidForm = (): boolean => {

    if (values.name === '') {
      setErrorMessage('Ingresa tu nombre ')
      return false;
    }
    if (values.lastname === '') {
      setErrorMessage('Ingresa tus apellidos ')
      return false;
    }

    if (values.email === '') {
      setErrorMessage('Ingresa tu correo electrónico ')
      return false;
    }

    if (values.password === '') {
      setErrorMessage('Ingresa tu contraseña ')
      return false;
    }

    if (values.confirmPassword === '') {
      setErrorMessage('Confirma tu contraseña')
      return false;
    }

    if (values.password !== values.confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden');
      return false;
    }




    return true;



  }

  return {
    ...values,
    onChange, register, errorMessage,user,getUserSession,loading
  }

}


export default RegisterViewModel;