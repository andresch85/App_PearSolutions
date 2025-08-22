import React from 'react'
import { TouchableOpacity, View, Image, Text, StyleSheet } from 'react-native';
import { Rol } from '@/src/Domain/entities/Rol';
import { MyColors } from '../../theme/AppTheme';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/app/App';



interface Props {
    rol: Rol,
    height: number,
    width: number,
    navigation: StackNavigationProp<RootStackParamList, "RolesScreen", undefined>
}

export const RolesItem = ({ rol, height, width,navigation }: Props) => {
    return (
        <TouchableOpacity
            onPress={() => {
                if (rol.name == 'ADMINISTRADOR'){
                   navigation.replace('AdminTabsNavigator');
                }
                else if(rol.name == 'USUARIO'){
                      navigation.replace('UsuarioTabsNavigator');
                }
          }}
            style={{ ...styles.container, height: height, width: width }}>


            <View style={styles.imageContainer}>
                <Image
                    style={styles.image}
                    source={
                        rol.image
                            ? { uri: rol.image }
                            : require('../../../../assets/usuario.png')
                    } // Asegúrate de que esta imagen exista

                />
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>{rol.name}</Text>
                </View>


            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        paddingBottom: 10,
        paddingHorizontal: 70,


    },
    imageContainer: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 18


    },

    image: {
        flex: 1,
        resizeMode: 'contain',
        alignSelf: 'center',


    },
    titleContainer: {
        height: 50,
        backgroundColor: MyColors.primary,
        borderBottomLeftRadius: 18,
        borderBottomRightRadius: 18,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        color: 'white'

    }


})