import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SearchIcon, AvatarIcon } from '../constants/icons';
import { theme } from '../theme';

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>FRETE LOG</Text>
      <View style={styles.searchBar}>
        <SearchIcon color="#999" size={15} />
        <Text style={styles.searchPlaceholder}>Buscar</Text>
      </View>
      <TouchableOpacity style={styles.avatarBtn} activeOpacity={0.7}>
        <AvatarIcon color="white" size={22} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: theme.colors.blueHdr,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 48, // Combined status bar + padding
    paddingBottom: 14,
    gap: 10,
  },
  logo: {
    fontSize: 18,
    fontWeight: '800',
    color: 'white',
    letterSpacing: 0.4,
  },
  searchBar: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    gap: 7,
  },
  searchPlaceholder: {
    color: '#aaa',
    fontSize: 13.5,
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
