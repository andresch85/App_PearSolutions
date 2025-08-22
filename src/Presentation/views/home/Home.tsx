import { RoundedButton } from "@/src/Presentation/components/RoundedButton";

import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp, StackScreenProps } from '@react-navigation/stack'
import React, { useState, useEffect } from "react";
import { Image, View, Text, TextInput, ToastAndroid, StyleSheet, TouchableOpacity, KeyboardType } from 'react-native';

import useViewModel from './ViewModel';
import { CustomTextInput } from '../../components/CustomTextInput';
import styles from './Styles'
import { RootStackParamList } from '@/app/App';


interface Props extends StackScreenProps<RootStackParamList, 'HomeScreen'> { };
export const HomeScreen = ({ navigation, route }: Props) => {

    const { email, password, errorMessage, onChange, login, user } = useViewModel();


    useEffect(() => {
        if (errorMessage !== '') {
            ToastAndroid.show(errorMessage, ToastAndroid.LONG);
        }


    }, [errorMessage])



    //Cambio de pantalla
    useEffect(() => {
        if (user?.id !== null && user?.id !== undefined && user?.id !== '') {
            if (user.roles?.length! > 1) {
                navigation.replace('RolesScreen');
            }
            else {
                navigation.replace('UsuarioTabsNavigator');
            }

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
                <Image
                    source={require('../../../../assets/logo2.png')}
                    style={styles.logoImage}
                />


            </View>




            <View style={styles.form} >
                <Text style={styles.formText}>INICIA SESIÓN</Text>


                <CustomTextInput
                    image={require('../../../../assets/email.png')}
                    placeholder="Correo electrónico"
                    keyboardType='email-address'
                    property="email"
                    onChangeText={onChange}
                    value={email}

                />

                <CustomTextInput
                    image={require('../../../../assets/password.png')}
                    placeholder="Contraseña"
                    keyboardType='default'
                    property="password"
                    onChangeText={onChange}
                    value={password}
                    secureTextEntry={true}

                />






                <View style={{ marginTop: 30 }}>
                    <RoundedButton text='ENTRAR' onPress={() => login()} />
                </View>

                <View style={styles.formRegistro}>
                    <Text>No tienes una cuenta...?</Text>
                    {/* Cambio de pantallas */}
                    <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
                        <Text style={styles.formRegistroText}>Regístrate</Text>
                    </TouchableOpacity>


                </View>




            </View>



        </View>
    );
}

