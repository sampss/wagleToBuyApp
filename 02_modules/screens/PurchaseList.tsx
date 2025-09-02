// src/02_modules/screens/PurchaseList.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const mockPurchases = [
  { id: '1', name: 'Milk' },
  { id: '2', name: 'Bread' },
  { id: '3', name: 'Eggs' },
  { id: '4', name: 'Coffee' },
];

export default function PurchaseList() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Purchase List</Text>
      <FlatList
        data={mockPurchases}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff', // You can theme this later
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  item: {
    fontSize: 18,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});