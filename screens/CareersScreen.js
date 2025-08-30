import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Modal
} from 'react-native';
import Header from '../components/Header';
import { Ionicons } from '@expo/vector-icons';

const CareersScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState(null);
  
  const careers = [
    {
      id: 1,
      title: 'Logística',
      description: 'Forma profesionales capaces de gestionar y optimizar procesos logísticos.',
      details: 'La carrera de Logística tiene una duración de 4 años. Los egresados podrán trabajar en empresas de transporte, almacenamiento y distribución, así como en departamentos de supply chain de diversas industrias. Incluye prácticas profesionales obligatorias en el último año.',
      icon: 'boat'
    },
    {   
      id: 2,
      title: 'Ingeniería en Sistemas',
      description: 'Prepara expertos en el desarrollo y gestión de sistemas informáticos.',
      details: 'Duración: 5 años. Plan de estudios incluye programación, bases de datos, inteligencia artificial y seguridad informática. Los estudiantes tienen acceso a laboratorios especializados y oportunidades de intercambio internacional. Alta demanda laboral con múltiples especializaciones posibles.',
      icon: 'laptop'
    },
    {
      id: 3,
      title: 'Ingeniería Civil',
      description: 'Forma profesionales en el diseño y construcción de obras civiles.',
      details: 'Carrera de 5 años de duración. Enfocada en el diseño, construcción y mantenimiento de infraestructuras como puentes, carreteras, edificios y sistemas hidráulicos. Incluye trabajo de campo y prácticas profesionales supervisadas. Reconocimiento internacional por su excelencia académica.',
      icon: 'construct'
    },
    {
      id: 4,
      title: 'Ciencia de Datos',
      description: 'Prepara expertos en el análisis y gestión de datos para la toma de decisiones.',
      details: 'Duración: 4 años. Enseña técnicas avanzadas de análisis estadístico, machine learning y visualización de datos. Colaboración con empresas tecnológicas para proyectos reales. Alta empleabilidad en sectores como fintech, salud, retail y tecnología.',
      icon: 'stats-chart'
    },
    {
      id: 5,
      title: 'Gestión de Recursos Humanos',
      description: 'Forma profesionales en la gestión de recursos humanos y relaciones laborales.',
      details: 'Carrera de 4 años que combina conocimientos de psicología, derecho laboral y administración. Enfoque en reclutamiento, capacitación, desarrollo organizacional y clima laboral. Prácticas profesionales en empresas asociadas y oportunidades de especialización en áreas específicas de RRHH.',
      icon: 'people'
    },
  ];

  const filteredCareers = careers.filter(career =>
    career.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleCareerPress = (career) => {
    setSelectedCareer(career);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedCareer(null);
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Carreras" />
      
      <ScrollView style={styles.content}>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Buscar carreras"
        />
        
        {filteredCareers.map(career => (
          <TouchableOpacity 
            key={career.id} 
            style={styles.careerCard}
            onPress={() => handleCareerPress(career)}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardIcon}>
                <Ionicons name={career.icon} size={24} color="#1a5276" />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.careerTitle}>{career.title}</Text>
                <Text style={styles.careerDescription}>{career.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#95a5a6" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedCareer && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalIcon}>
                    <Ionicons name={selectedCareer.icon} size={28} color="#1a5276" />
                  </View>
                  <Text style={styles.modalTitle}>{selectedCareer.title}</Text>
                </View>
                
                <Text style={styles.modalDescription}>{selectedCareer.description}</Text>
                <Text style={styles.modalDetails}>{selectedCareer.details}</Text>
                
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={closeModal}
                >
                  <Text style={styles.closeButtonText}>Cerrar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: '#FFF',
  },
  careerCard: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(26, 82, 118, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardText: {
    flex: 1,
  },
  careerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a5276',
    marginBottom: 5,
  },
  careerDescription: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    width: '85%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(26, 82, 118, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a5276',
    flex: 1,
  },
  modalDescription: {
    fontSize: 16,
    color: '#7F8C8D',
    fontStyle: 'italic',
    marginBottom: 15,
  },
  modalDetails: {
    fontSize: 14,
    color: '#2C3E50',
    lineHeight: 20,
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#1a5276',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default CareersScreen;