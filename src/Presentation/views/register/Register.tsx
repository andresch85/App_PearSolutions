
import { RoundedButton } from '@/src/Presentation/components/RoundedButton';
import React, { useEffect, useState } from 'react'
import { Image, ActivityIndicator, View, Text, ScrollView, ToastAndroid, TouchableOpacity } from 'react-native';
import useViewModel from './ViewModel';
import { CustomTextInput } from '../../components/CustomTextInput';
import styles from './Styles';
import { ModalPickImage } from '../../components/ModalPickImage';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '@/app/App';
import { MyColors } from '../../theme/AppTheme';



interface Props extends StackScreenProps<RootStackParamList, 'RegisterScreen'> { };



export const RegisterScreen = ({ navigation, route }: Props) => {

    const { name, lastname, email, password, confirmPassword, errorMessage, user,loading, onChange, register, } = useViewModel();
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        if (errorMessage != '') {
            ToastAndroid.show(errorMessage, ToastAndroid.LONG);
        }

    }, [errorMessage])

    //Cambio de pantalla
    useEffect(() => {
        if (user?.id !== null && user?.id !== undefined) {
            navigation.replace('UsuarioTabsNavigator');
        }
    }, [user])

    return (
        //Imagen de fondo 
        <View style={styles.container}>

            <Image
                source={require('../../../../assets/imagehome1.png')}
                style={styles.ImageBackground}
            />

            <View style={styles.logoContainer}>
                {/*  <TouchableOpacity onPress={() => setModalVisible(true)}>
                    {
                        image == ''
                            ? <Image
                                source={require('../../../../assets/user_image.png')}
                                style={styles.logoImage}
                            />
                            : <Image
                                source={{ uri: image }}
                                style={styles.logoImage}
                            />
                    }


                </TouchableOpacity>
 */}


            </View>




            <View style={styles.form} >

                <ScrollView>
                    <Text style={styles.formText}>REGISTRARSE</Text>


                    <CustomTextInput
                        placeholder='Nombres'
                        keyboardType='default'
                        image={require('../../../../assets/user.png')}
                        property='name'
                        onChangeText={onChange}
                        value={name}

                    />

                    <CustomTextInput
                        placeholder='Apellidos'
                        keyboardType='default'
                        image={require('../../../../assets/my_user.png')}
                        property='lastname'
                        onChangeText={onChange}
                        value={lastname}

                    />

                    <CustomTextInput
                        placeholder='Correo electrónico'
                        keyboardType='email-address'
                        image={require('../../../../assets/email.png')}
                        property='email'
                        onChangeText={onChange}
                        value={email}

                    />


                    <CustomTextInput
                        placeholder='Contraseña'
                        keyboardType='default'
                        image={require('../../../../assets/password.png')}
                        property='password'
                        onChangeText={onChange}
                        secureTextEntry={true}
                        value={password}


                    />

                    <CustomTextInput
                        placeholder='Confirmar Contraseña'
                        keyboardType='default'
                        image={require('../../../../assets/confirm_password.png')}
                        property='confirmPassword'
                        onChangeText={onChange}
                        secureTextEntry={true}
                        value={confirmPassword}

                    />

                    <View style={{ marginTop: 30 }}>

                        <RoundedButton text='REGISTRARSE' onPress={() => register()}

                        />
                    </View>



                </ScrollView>
                {loading &&
                 <ActivityIndicator 
                 style={styles.loading} 
                 size="large" 
                 color={MyColors.primary} 
                 />
                

                }
               
            </View>


            {/*   {  {        <ModalPickImage

                openGallery={pickImage}
                openCamera={takePhoto}
                modalUseState={modalVisible}
                setModalUseState={setModalVisible}

            /> }

 } */}

        </View>
    );
}

