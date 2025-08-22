import { StyleSheet } from "react-native";


const ProfileUpdateStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',

    },
    ImageBackground: {

        resizeMode: 'cover',
        bottom: '5%',
        alignSelf: 'center',
        opacity: 0.8




    },
    form: {
        width: '100%',
        height: '60%',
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

    formTextInput: {
        flex: 0.9,
        borderBottomWidth: 0.2,
        borderBottomColor: 'black',
        marginLeft: 15


    },



    formIcon: {
        width: 25,
        height: 25,
        marginTop: 10
    },

    formRegistro: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30
    },

    formRegistroText: {
        fontStyle: 'italic',
        color: 'orange',
        borderBottomWidth: 1,
        borderBlockColor: 'orange',
        fontWeight: 'bold',
        marginLeft: 10

    },

    logoContainer: {
        position: 'absolute',
        alignSelf: 'center',
        top: '8%'


    },

    logoImage: {
        width: 160,
        height: 140,
        marginTop: 10


    },

    imageStyle: {
        overflow: 'hidden', // ✅ valid
        width: 120,
        height: 120,
        resizeMode: 'cover',
    },

    loading: {

        position: 'absolute',
        bottom: '80%',
        right: 0,
        left: 0,
        top: 0

    },
    logoImage3: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        borderColor: 'white',
        borderWidth: 2,
        borderRadius: 100


    },

    logoContainer3: {
        height: 120,
        width: 120,
        position: 'absolute',
        top: '17.5%', // o usa un valor como '50%' y ajusta con transform
        alignSelf: 'center',
        //backgroundColor: 'red', // solo para visualizar el contenedor
        justifyContent: 'center',
        alignItems: 'center'


    },
    logoText: {
        fontSize: 15,
        textAlign: 'center',
        fontWeight: 'bold',
    }

});


export default ProfileUpdateStyles;