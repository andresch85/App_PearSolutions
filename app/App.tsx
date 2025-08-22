import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/src/Presentation/views/home/Home';
import { RegisterScreen } from '@/src/Presentation/views/register/Register';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
//import { ProfileInfoScreen } from '../src/Presentation/views/profile/info/ProfileInfo';
import { RolesScreen } from '@/src/Presentation/views/roles/Roles';
//import "expo-router/entry"; // ✅ This is all you need
import { AdminTabsNavigator } from '@/src/Presentation/navigator/AdminTabsNavigator';
import { UsuarioTabsNavigator } from '@/src/Presentation/navigator/UsuarioTabsNavigator';
import { ProfileUpdateScreen } from '@/src/Presentation/views/profile/update/ProfileUpdate';
import { User } from '@/src/Domain/entities/User';
import { UserProvider } from '@/src/Presentation/context/UserContext';
import { AdminCategoryCreateScreen } from '@/src/Presentation/views/admin/category/create/CategoryCreate';


export type RootStackParamList = {

    HomeScreen: undefined,
    RegisterScreen: undefined,
    RolesScreen: undefined,
    AdminTabsNavigator: undefined,
    UsuarioTabsNavigator: undefined,
    ProfileUpdateScreen: { user: User },
    AdminCategoryCreateScreen: undefined

}


const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
    return (

      
            <UserState>

                <Stack.Navigator>

                    <Stack.Screen options={{ headerShown: false }}
                        name="HomeScreen"
                        component={HomeScreen}
                    />


                    <Stack.Screen
                        name="RegisterScreen"
                        component={RegisterScreen}
                        options={{
                            headerShown: true,
                            title: 'Registro'
                        }} />



                    <Stack.Screen
                        name="RolesScreen"
                        component={RolesScreen}
                        options={{
                            headerShown: true,
                            title: 'Seleccionar Rol'
                        }} />

                    <Stack.Screen
                        name="AdminTabsNavigator"
                        component={AdminTabsNavigator}
                        options={{
                            headerShown: false
                        }}
                    />

                    <Stack.Screen
                        name="UsuarioTabsNavigator"
                        component={UsuarioTabsNavigator}
                        options={{
                            headerShown: false
                        }}
                    />

                    <Stack.Screen
                        name="ProfileUpdateScreen"
                        component={ProfileUpdateScreen}
                        options={{
                            headerShown: true,
                            title: 'Actualizar Usuario'
                        }}
                    />

                    <Stack.Screen
                        name="AdminCategoryCreateScreen"
                        component={AdminCategoryCreateScreen}
                        options={{
                            headerShown: true,
                            title: 'Nueva categoria'
                        }}
                    />



                </Stack.Navigator>

            </UserState>



        



    );
};

const UserState = ({ children }: any) => {
    return (
        <UserProvider>
            {children}
        </UserProvider>
    )
}


export default App;