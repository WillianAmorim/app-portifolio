import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppStack from './src/routes/stack.routes';

export default function App() {
  return (
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
  );
}
