import React, { useState } from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const items = [
  { id: '1', title: 'Manual configuración SIAF' },
  { id: '2', title: 'Video Tutorial cambio Fusor HP 4250' },
  { id: '3', title: 'Video configuración avanzada' },
  { id: '4', title: 'Video tutorial paso a paso' },
];

export const UsuarioCategoryListScreen = () => {
  const [searchText, setSearchText] = useState('');

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }: { item: { title: string } }) => (
    <View style={styles.row}>
      <Image
        source={require('../../../../../../assets/document.png')}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.text}>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Filtro de búsqueda */}
      <View style={styles.searchBarContainer}>
        <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInputWithIcon}
          placeholder="Buscar..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#888"
        />
      </View>

      {/* Lista de resultados */}
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.noResults}>No se encontraron resultados.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInputWithIcon: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 16,
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  image: {
    width: 40,
    height: 40,
  },
  text: {
    fontSize: 16,
    flexShrink: 1,
  },
  noResults: {
    textAlign: 'center',
    marginTop: 20,
    color: '#999',
  },
});
