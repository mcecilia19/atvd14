import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaInicio from './src/screens/TelaInicio';
import TelaNoticia from './src/screens/TelaNoticia';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="TelaInicio" 
          component={TelaInicio} 
          options={{ title: 'Últimas Notícias' }}
        />
        <Stack.Screen 
          name="TelaNoticia" 
          component={TelaNoticia}
          options={{ title: 'Notícia' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
