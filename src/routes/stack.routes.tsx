import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MainScreen } from '../screens/MainScreen';
import { SkillScreen } from '../screens/SkillScreen';

export type RootStackParamList = {
    Home: undefined;
    Skills: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppStack() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={MainScreen} options={{ title: 'Home' }} />
            <Stack.Screen name="Skills" component={SkillScreen} options={{ title: 'Skills' }} />
        </Stack.Navigator>
    );
}
