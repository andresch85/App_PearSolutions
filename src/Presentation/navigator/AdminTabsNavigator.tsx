import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AdminCategoryListScreen } from '../views/admin/category/list/CategoryList';
import { AdminProductListScreen } from '../views/admin/category/list/product/list/ProductList';
import { ProfileInfoScreen } from '../views/profile/info/ProfileInfo';
import { Image, TouchableOpacity } from 'react-native';
//import { AdminTabParamList } from '@/src/Presentation/navigator/types';
import React from 'react';




export type AdminTabParamList = {
  AdminCategoryListScreen: undefined;
  AdminProductListScreen: undefined;
  ProfileInfoScreen: undefined;
};

const Tab = createBottomTabNavigator<AdminTabParamList>();

export const AdminTabsNavigator = () => {

  return (
    <Tab.Navigator>

      <Tab.Screen
        name="AdminCategoryListScreen"
        component={AdminCategoryListScreen}
        options={({ route, navigation }) => ({
          title: 'Categorías',
          tabBarLabel: 'Categorías',
          tabBarIcon: () => (
            <Image
              source={require('../../../assets/list.png')}
              style={{ width: 25, height: 25 }}
            />
          ),
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.getParent()?.navigate('AdminCategoryCreateScreen')}>
              <Image
                source={require('../../../assets/add.png')}
                style={{ width: 35, height: 35, marginRight: 15 }}
              />
            </TouchableOpacity>
          ),
        })}
      />

   
      <Tab.Screen
        name="AdminProductListScreen"
        component={AdminProductListScreen}
        options={{
          title: 'Productos',
          tabBarLabel: 'Productos',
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


