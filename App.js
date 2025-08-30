import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import ContactScreen from './screens/ContactScreen';
import CareersScreen from './screens/CareersScreen';
import AdmissionsScreen from './screens/AdmissionsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
        <Stack.Screen name="Careers" component={CareersScreen} />
        <Stack.Screen name="Admissions" component={AdmissionsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}