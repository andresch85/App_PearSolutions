
import React,{useEffect} from 'react';
import { View, Text, Button, Image, TouchableOpacity, Pressable } from 'react-native';
import useViewModel from './ViewModel';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../../app/App';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { AdminTabParamList } from '@/src/Presentation/navigator/types';
import { UsuarioTabParamList } from '@/src/Presentation/navigator/types';
import styles from './Styles';
import { RoundedButton } from '@/src/Presentation/components/RoundedButton';


//interface Props extends StackScreenProps<RootStackParamList>{};

type Props = CompositeScreenProps<
    BottomTabScreenProps<AdminTabParamList, 'ProfileInfoScreen'>,
    StackScreenProps<RootStackParamList>
>;

type UsuarioProps = CompositeScreenProps<
    BottomTabScreenProps<UsuarioTabParamList, 'ProfileInfoScreen'>,
    StackScreenProps<RootStackParamList>
>;




export const ProfileInfoScreen = ({ navigation, route }: Props) => {

    const {user, removeUserSession  } = useViewModel();

    useEffect(() => {
        console.log('User en ProfileInfoScreen:', user);
    if (user.id === '') {
      navigation.replace('HomeScreen');
    }
  }, [user])
  


    return (
        <View style={styles.container}>
            <Image
                source={require('../../../../../assets/back_3.png')}
                style={styles.ImageBackground}
            />
            <Pressable
                style={styles.logOut}
                onPress={() => {
                    removeUserSession();
                    
                }}>

                <Image
                    source={require('../../../../../assets/cerrar-sesion.png')}
                    style={styles.LogoutImage}
                />


            </Pressable>


            <View style={styles.logoContainer}>
                <Image
                    source={require('../../../../../assets/logo2.png')}
                    style={styles.logoImage}
                />
            </View>

            <View style={styles.logoContainer2}>
                <Image
                    source={require('../../../../../assets/usuario_color.png')}
                    style={styles.logoImage2}
                />
            </View>


            <View style={styles.form}>

                <View style={styles.formInfo}>
                    <Image
                        source={require('../../../../../assets/user.png')}
                        style={styles.formImage}
                    />

                    <View style={styles.formContent}>
                        <Text>{user?.name} {user?.lastname}</Text>


                    </View>

                </View>

                <View style={{ ...styles.formInfo, marginTop: 25, marginBottom: 180 }}>
                    <Image
                        source={require('../../../../../assets/email.png')}
                        style={styles.formImage}
                    />

                    <View style={styles.formContent}>
                        <Text>{user?.email}</Text>


                    </View>




                </View>

                <RoundedButton
                    onPress={() => {
                        navigation.navigate('ProfileUpdateScreen', { user: user! })
                    }}
                    text='ACTUALIZAR INFORMACIÓN' />



            </View>

        </View>
    );
};