import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Linking } from 'react-native';
import Header from '../components/Header';

const ContactScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    // Aquí implementarías el envío del formulario
    alert('Mensaje enviado con éxito');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Contacto" />
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Información de contacto</Text>
        
        <View style={styles.contactInfo}>
          <Text style={styles.infoTitle}>Dirección</Text>
          <Text style={styles.infoText}>Av. 29 mayo y calle latacunga</Text>

          <Text style={styles.infoTitle}>Teléfono</Text>
          <TouchableOpacity onPress={() => Linking.openURL('tel:+5930994026549')}>
            <Text style={[styles.infoText, styles.link]}>+593 099 402 6549</Text>
          </TouchableOpacity>
          
          <Text style={styles.infoTitle}>Correo electrónico</Text>
          <TouchableOpacity onPress={() => Linking.openURL('mailto:japonteescucha@itsjapon.edu.ec')}>
            <Text style={[styles.infoText, styles.link]}>japonteescucha@itsjapon.edu.ec</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.separator} />
        
        <Text style={styles.sectionTitle}>Formulario de contacto</Text>
        
        <View style={styles.form}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Tu nombre"
          />
          
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Tu correo electrónico"
            keyboardType="email-address"
          />
          
          <Text style={styles.label}>Mensaje</Text>
          <TextInput
            style={[styles.input, styles.messageInput]}
            value={message}
            onChangeText={setMessage}
            placeholder="Tu mensaje"
            multiline
            numberOfLines={4}
          />
          
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000000ff',
  },
  contactInfo: {
    marginBottom: 20,
  },
  infoTitle: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  infoText: {
    marginBottom: 10,
  },
  link: {
    color: '#000000ff',
  },
  separator: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 20,
  },
  form: {
    marginBottom: 30,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  messageInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  sendButton: {
    backgroundColor: '#791086ff',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default ContactScreen;