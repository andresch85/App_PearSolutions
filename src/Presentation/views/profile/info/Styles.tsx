import { StyleSheet } from "react-native";



const ProfileInfoStyles = StyleSheet.create({
    container: {
        flex: 1
    },
    ImageBackground: {

        resizeMode: 'cover',
        bottom: '5%',
        alignSelf: 'center'



    },
    form: {
        width: '100%',
        height: '50%',
        backgroundColor: 'white',
        position: 'absolute',
        bottom: 0,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        padding: 20
    },

    formText: {
        fontWeight: 'bold'

    },

    formInput: {
        flexDirection: 'row',
        marginTop: 30
    },


    logoContainer: {
        position: 'absolute',
        alignSelf: 'flex-start'

    },
    logoImage: {
        width: 160,
        height: 140,
        marginTop: 10,


    },
    formInfo: {
        flexDirection: 'row'

    },
    formContent: {
        marginLeft: 15,
        alignSelf: 'center',

    },


    formImage: {
        height: 40,
        width: 40
    },
    logoImage2: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        borderColor: 'white',
        borderWidth: 2,
        borderRadius: 100

    },

    logoContainer2: {
        height: 120,
        width: 120,
        position: 'absolute',
        top: '17.5%', // o usa un valor como '50%' y ajusta con transform
        alignSelf: 'center',
        //backgroundColor: 'red', // solo para visualizar el contenedor
        justifyContent: 'center',
        alignItems: 'center'


    },

    logOut: {
        position: 'absolute',
        top: 30,
        right: 15
    },
    LogoutImage: {
        width: 40,
        height: 40,
    }




});

export default ProfileInfoStyles;