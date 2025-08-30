import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import Header from '../components/Header';
import { Ionicons } from '@expo/vector-icons'; 

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Bienvenido a ISUJ" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>
            Explora nuestros diversos programas académicos y descubre tu camino hacia el éxito en el Instituto Superior Universitario Japón.
          </Text>
        </View>
        
        
        <View style={styles.highlightCard}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(79, 172, 254, 0.2)' }]}>
              <Ionicons name="calendar" size={24} color="#4FACFE" />
            </View>
            <Text style={styles.highlightTitle}>Próximo Evento</Text>
          </View>
          <Text style={styles.highlightSubtitle}>Feria de Carreras 2024</Text>
          <Text style={styles.highlightText}>Conéctate con empresas líderes y explora oportunidades laborales.</Text>
          <TouchableOpacity style={styles.cardButton}>
            <Text style={styles.cardButtonText}>Más información</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.highlightCard}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(245, 87, 108, 0.2)' }]}>
              <Ionicons name="time" size={24} color="#F5576C" />
            </View>
            <Text style={styles.highlightTitle}>Fechas Importantes</Text>
          </View>
          <Text style={styles.highlightSubtitle}>Fecha Límite de Solicitud</Text>
          <Text style={styles.highlightText}>Envía tu solicitud antes del 15 de julio para el semestre de otoño.</Text>
          <View style={styles.dateBadge}>
            <Text style={styles.dateText}>15 JUL</Text>
          </View>
        </View>
        
        <View style={styles.highlightCard}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(40, 199, 111, 0.2)' }]}>
              <Ionicons name="trophy" size={24} color="#28C76F" />
            </View>
            <Text style={styles.highlightTitle}>Éxito Estudiantil</Text>
          </View>
          <Text style={styles.highlightSubtitle}>Destacados de Exalumnos</Text>
          <Text style={styles.highlightText}>Lee historias inspiradoras de nuestros graduados exitosos.</Text>
          <TouchableOpacity style={styles.cardButton}>
            <Text style={styles.cardButtonText}>Ver historias</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  content: {
    padding: 20,
  },
  heroSection: {
    backgroundColor: '#64136bff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heroText: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 22,
  },
  highlightCard: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  highlightTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  highlightSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  highlightText: {
    fontSize: 16,
    color: '#546E7A',
    lineHeight: 22,
    marginBottom: 15,
  },
  cardButton: {
    backgroundColor: '#791086ff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  cardButtonText: {
    color: '#FFF',
    fontWeight: '600',
    marginRight: 8,
  },
  dateBadge: {
    backgroundColor: '#FFF6F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#F5576C',
  },
  dateText: {
    color: '#F5576C',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#eaee0dff',
    marginBottom: 15,
    marginTop: 10,
  },
  quickNavContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  quickNavButton: {
    alignItems: 'center',
    width: '30%',
  },
  navIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickNavText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#2C3E50',
    fontWeight: '500',
  },
});

export default HomeScreen;