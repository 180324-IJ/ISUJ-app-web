import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import Header from '../components/Header';
// Ensure consistent casing for the import path
const AdmissionsScreen = ({ navigation }) => {
  const admissionSteps = [
    {
      id: 1,
      title: 'Solicitud en línea',
      description: 'Completa el formulario en línea',
    },
    {
      id: 2,
      title: 'Documentos requeridos',
      description: 'Envía los documentos necesarios',
    },
    {
      id: 3,
      title: 'Entrevista',
      description: 'Participa en una entrevista',
    },
    {
      id: 4,
      title: 'Resultados',
      description: 'Consulta los resultados de tu aplicación',
    },
  ];

  const requiredDocuments = [
    '2 Copias a color de cédula de ciudadanía.',
    '2 Copias a color papeleta de votación.',
    '2 Copias a color título bachiller (notariado).',
    '2 Copias a color de acta de grado (notariado).',
    'pago de matrícula.',
  ];

  const importantDates = [
    {
      title: 'Fecha límite de aplicación',
      date: '30 de junio de 2024',
    },
    {
      title: 'Publicación de resultados',
      date: 'Agosto de 2024',
    },
    {
      title: 'Fecha de entrevistas',
      date: 'Julio de 2024',
    },
  ];

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Proceso de Admisión" />
      <ScrollView style={styles.content}>
        <Text style={styles.sectionDescription}>
          Sigue estos pasos para aplicar al Instituto Superior Universitario Japón:
        </Text>
        
        {admissionSteps.map(step => (
          <View key={step.id} style={styles.stepCard}>
            <Text style={styles.stepNumber}>{step.id}</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        ))}
        
        <Text style={styles.sectionTitle}>Documentos Requeridos</Text>
        <Text style={styles.sectionDescription}>
          Asegúrate de tener los siguientes documentos listos para la aplicación:
        </Text>
        
        <View style={styles.documentsList}>
          {requiredDocuments.map((doc, index) => (
            <Text key={index} style={styles.documentItem}>• {doc}</Text>
          ))}
        </View>
        
        <Text style={styles.sectionTitle}>Fechas Importantes</Text>
        
        <View style={styles.datesContainer}>
          {importantDates.map((item, index) => (
            <View key={index} style={styles.dateItem}>
              <Text style={styles.dateTitle}>{item.title}</Text>
              <Text style={styles.dateValue}>{item.date}</Text>
            </View>
          ))}
        </View>
        
        <TouchableOpacity 
          style={styles.applyButton}
          onPress={() => Linking.openURL('https://https://itsjapon.edu.ec/')}
        >
          <Text style={styles.applyButtonText}>Aplicar Ahora</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#741192ff',
  },
  sectionDescription: {
    fontSize: 16,
    marginBottom: 15,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d8e0e0ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  stepNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#791086ff',
    marginRight: 15,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#eaf2f8',
    textAlign: 'center',
    lineHeight: 30,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  documentsList: {
    marginLeft: 10,
    marginBottom: 20,
  },
  documentItem: {
    fontSize: 16,
    marginBottom: 5,
  },
  datesContainer: {
    marginBottom: 20,
  },
  dateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dateTitle: {
    fontWeight: 'bold',
  },
  dateValue: {
    color: '#791086ff',
  },
  applyButton: {
    backgroundColor: '#791086ff',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },
  applyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default AdmissionsScreen;