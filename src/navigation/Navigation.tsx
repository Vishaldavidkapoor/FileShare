import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '../utils/NavigationUtil';
import SplashScreen from '../screen/SplashScreen';
import HomeScreen from '../screen/HomeScreen';
import SendScreen from '../screen/SendScreen';
import ConnectionScreen from '../screen/ConnectionScreen';
import ReceiveScreen from '../screen/ReceiveScreen';
import ReceivedFileScreen from '../screen/ReceivedFileScreen';
import { TCPProvider } from '../service/TCPProvider';

// Example screens

export type RootStackParamList = {
  SplashScreen: undefined;
  HomeScreen: undefined;
  SendScreen: undefined;
  ConnectionScreen: undefined;
  ReceiveScreen: undefined;
  ReceivedFileScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => (
  <TCPProvider>
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={'SplashScreen'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="ConnectionScreen" component={ConnectionScreen} />
        <Stack.Screen name="SendScreen" component={SendScreen} />
        <Stack.Screen name="ReceiveScreen" component={ReceiveScreen} />
        <Stack.Screen
          name="ReceivedFileScreen"
          component={ReceivedFileScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  </TCPProvider>
);

export default Navigation;
