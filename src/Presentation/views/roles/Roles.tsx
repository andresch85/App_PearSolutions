
import React from 'react'
import { View, Text, FlatList, Dimensions } from 'react-native';
import { RolesItem } from './Item';
import useViewModel from './ViewModel';
import { Rol } from '@/src/Domain/entities/Rol';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '@/app/App';
import { useNavigation } from '@react-navigation/native';

interface Props extends StackScreenProps<RootStackParamList, 'RolesScreen'> { };

export const RolesScreen = ({ navigation, route }: Props) => {

  const { user } = useViewModel();
  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
 
  console.log('Roles del usuario:', user?.roles);

  const normalizedRoles = typeof user?.roles === 'string'
    ? user.roles.split(',').map((name, index) => ({
      id: (index + 1).toString(),
      name: name.trim(),
      image: null,
      route: null
    }))
    : user?.roles ?? [] as Rol[];

  return (

    <View style={{ flex: 1, paddingTop: 120 }}>
      <FlatList
        data={normalizedRoles}
        renderItem={({ item }) => <RolesItem rol={item} height={220} width={width} navigation={navigation} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}





