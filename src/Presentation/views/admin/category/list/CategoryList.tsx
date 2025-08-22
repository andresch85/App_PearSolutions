import React, { useEffect } from 'react'
import { FlatList, Text, View, ToastAndroid } from 'react-native';

import useViewModel from './ViewModel';
import { AdminCategoryListItem } from './Item';


export const AdminCategoryListScreen = () => {

  const {categories, getCategories} = useViewModel();

  useEffect(() => {
    console.log('CAMBIO EL ESTADO DE LA CATEGORIA');
  }, [categories])
  

  useEffect(() => {
   getCategories();
  }, [])
  
  

  return (
    <View style={{ backgroundColor: 'white'}}>
        <FlatList
          data={ categories }
          keyExtractor={ (item) => item.id! }
          renderItem={ ({item}) => <AdminCategoryListItem category={item} /> }
          />
    </View>
  )
}
