import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Header = ({ navigation, title }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.navItem}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Contact')}>
          <Text style={styles.navItem}>Contacto</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Careers')}>
          <Text style={styles.navItem}>Carreras</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Admissions')}>
          <Text style={styles.navItem}>Admisiones</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#eec306ff',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navItem: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Header;