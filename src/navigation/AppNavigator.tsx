import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import ProfileScreen from '../screens/ProfileScreen';
import EditProfSceen from '../screens/EditProfSceen';


export type RootStackParamList = {
  Profile: undefined;
  EditProfile: {
    name: string;
    email: string;
    phone: string;
    gender: string;
    photo: string | null;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Profile">
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />

        <Stack.Screen
          name="EditProfile"
          component={EditProfSceen}
          options={{ title: 'EditProfile'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
