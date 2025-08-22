import {StyleSheet} from 'react-native';

const HomeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',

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

    formTextInput: {
        flex: 0.9,
        borderBottomWidth: 1,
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
        alignSelf: 'flex-start'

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

});


export default HomeStyles;