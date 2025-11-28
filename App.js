// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import das telas
import CadastroScreen from './screens/CadastroScreen';
import PesquisaScreen from './screens/PesquisaScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Cadastro') {
              iconName = focused ? 'car' : 'car-outline';
            } else if (route.name === 'Pesquisa') {
              iconName = focused ? 'search' : 'search-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen 
          name="Cadastro" 
          component={CadastroScreen}
          options={{ title: 'Cadastrar na Coleção' }}
        />
        <Tab.Screen 
          name="Pesquisa" 
          component={PesquisaScreen}
          options={{ title: 'Pesquisar na Coleção' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}