import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import PrimaryMenu from './PrimaryMenu';

interface HeaderProps {
  title?: string;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onMenuPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title = 'Purchase List', darkMode, setDarkMode, onMenuPress }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <PrimaryMenu darkMode={darkMode} setDarkMode={setDarkMode} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#a7a7a7',    //'#f2f2f2',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
});

export default Header;