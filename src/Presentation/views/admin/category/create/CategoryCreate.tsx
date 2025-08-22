import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, Image, ToastAndroid, ActivityIndicator } from 'react-native';
// import { View, Text, TouchableOpacity, Image, ActivityIndicator, ToastAndroid } from 'react-native';
import { CustomTextInput } from '../../../../components/CustomTextInput';
// import { ModalPickImage } from '../../../../components/ModalPickImage';
import { RoundedButton } from '../../../../components/RoundedButton';
// //import { MyColors, MyStyles } from '../../../../theme/AppTheme';
import styles from './Styles';
import useViewModel from './ViewModel';
import { MyColors, MyStyles } from '@/src/Presentation/theme/AppTheme';

export const AdminCategoryCreateScreen = () => {

    const { name, description, loading, responseMessage, onChange, createCategory } = useViewModel();


    
    useEffect(() => {
        if (responseMessage !== '') {
            ToastAndroid.show(responseMessage, ToastAndroid.LONG);
        }
    }, [responseMessage])





    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.imageContainer}
                onPress={() => console.log('Seleccionar imagen')}

            >
                <Image
                    style={styles.image}
                    source={require('../../../../../../assets/image_new.png')}

                />

                <Text style={styles.formTextCategory}>Subir archivo</Text>

            </TouchableOpacity>

            <View style={styles.form}>
                <CustomTextInput
                    placeholder='Nombre de la categoria'
                    image={require('../../../../../../assets/categories.png')}
                    keyboardType='default'
                    property='name'
                    value={name}
                    onChangeText={onChange}
                />
                <CustomTextInput
                    placeholder='Descripcion'
                    image={require('../../../../../../assets/description.png')}
                    keyboardType='default'
                    property='description'
                    value={description}
                    onChangeText={onChange}
                />
            </View>

            <View style={styles.buttonContainer}>
                <RoundedButton
                    text='CREAR CATEGORIA'
                    onPress={() => createCategory()}
                />
            </View>


            {loading &&
                <ActivityIndicator
                    style={MyStyles.loading}
                    size="large"
                    color={MyColors.primary}
                />


            }
        </View>
    )
} 