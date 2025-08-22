import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ProfileInfoScreen } from '../views/profile/info/ProfileInfo';
import { UsuarioCategoryListScreen } from '../views/usuario/category/list/CategoryList';
import { UsuarioProductListScreen } from '../views/usuario/product/list/ProductList';
import { Image } from 'react-native';
import React from 'react';

export type UsuarioTabParamList = {
  UsuarioCategoryListScreen: undefined;
  UsuarioProductListScreen: undefined;
  ProfileInfoScreen: undefined;
};

const Tab = createBottomTabNavigator<UsuarioTabParamList>();

export const UsuarioTabsNavigator = () => {

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="UsuarioCategoryListScreen"
        component={UsuarioCategoryListScreen}
        options={{
          title: 'Manuales y videos técnicos',
          tabBarLabel: 'Documentación',
          tabBarIcon: ({ color }) => (
            <Image source={require('../../../assets/list.png')}
              style={{ width: 25, height: 25 }} />
          )
        }}
      />
      <Tab.Screen
        name="UsuarioProductListScreen"
        component={UsuarioProductListScreen}
        options={{
          title: 'Categorias',
          tabBarLabel: 'Categorias',
          tabBarIcon: ({ color }) => (
            <Image source={require('../../../assets/orders.png')}
              style={{ width: 25, height: 25 }} />
          )
        }} />
      <Tab.Screen
        name="ProfileInfoScreen"
        component={ProfileInfoScreen} options={{
          title: 'Perfil',
          tabBarLabel: 'Perfil',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Image source={require('../../../assets/user_menu.png')}
              style={{ width: 25, height: 25 }} />
          )
        }} />
    </Tab.Navigator>
  );
}


