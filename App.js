import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import CaricomRegionMainPage from './CaricomRegionMainPage';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator>
        <Stack.Screen 
          name="CaricomExplorer" 
          component={CaricomRegionMainPage}
          options={{
            headerShown: false, // We have our own header in the component
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
