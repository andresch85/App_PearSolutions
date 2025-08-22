
import { RoundedButton } from '@/src/Presentation/components/RoundedButton';
import React, { useEffect, useState } from 'react'
import { Image, ActivityIndicator, View, Text, ScrollView, ToastAndroid, TouchableOpacity } from 'react-native';
import useViewModel from './ViewModel';
import { CustomTextInput } from '../../../components/CustomTextInput';
import styles from './Styles';
import { ModalPickImage } from '../../../components/ModalPickImage';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '@/app/App';
import { MyColors } from '../../../theme/AppTheme';



interface Props extends StackScreenProps<RootStackParamList, 'ProfileUpdateScreen'> { };



export const ProfileUpdateScreen = ({ navigation, route }: Props) => {

    const { user } = route.params;
    const { name, lastname, errorMessage, loading, onChange, update, onChangeInfoUpdate, getUserSession } = useViewModel(user);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        if (errorMessage != '') {
            ToastAndroid.show(errorMessage, ToastAndroid.LONG);
        }

    }, [errorMessage])

    useEffect(() => {
        onChangeInfoUpdate(user?.name ?? '', user?.lastname ?? '')
    }, [user])


    return (
        //Imagen de fondo 
        <View style={styles.container}>

            <Image
                source={require('../../../../../assets/back_4.png')}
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


            <View style={styles.logoContainer3}>
                <Image
                    source={require('../../../../../assets/usuario_color.png')}
                    style={styles.logoImage3}

                />
                <Text style={styles.logoText}>EDITAR FOTO</Text>
            </View>


            <View style={styles.form} >

                <ScrollView>
                    <Text style={styles.formText}>ACTUALIZAR DATOS DE USUARIO</Text>


                    <CustomTextInput
                        placeholder='Nombres'
                        keyboardType='default'
                        image={require('../../../../../assets/user.png')}
                        property='name'
                        onChangeText={onChange}
                        value={name}

                    />

                    <CustomTextInput
                        placeholder='Apellidos'
                        keyboardType='default'
                        image={require('../../../../../assets/my_user.png')}
                        property='lastname'
                        onChangeText={onChange}
                        value={lastname}

                    />


                    <CustomTextInput
                        placeholder='3195824564'
                        keyboardType='default'
                        image={require('../../../../../assets/phone.png')}
                        property='teléfono'
                        onChangeText={onChange}
                        value={('')}

                    />


                    <CustomTextInput
                        placeholder='Proyecto Fiscalía'
                        keyboardType='default'
                        image={require('../../../../../assets/document.png')}
                        property='Proyecto'
                        onChangeText={onChange}
                        value={('')}

                    />



                    <View style={{ marginTop: 30 }}>

                        <RoundedButton text='CONFIRMAR' onPress={() => update()}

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

