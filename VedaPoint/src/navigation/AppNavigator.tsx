import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ScanScreen } from '../screens/ScanScreen';
import { ChoiceScreen } from '../screens/ChoiceScreen';
import { ScorecardScreen } from '../screens/ScorecardScreen';
import { COLORS } from '../constants/theme';

const Stack = createStackNavigator();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Dashboard"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: COLORS.darkGreen }
                }}
            >
                <Stack.Screen name="Dashboard" component={DashboardScreen} />
                <Stack.Screen name="Scan" component={ScanScreen} />
                <Stack.Screen name="Choice" component={ChoiceScreen} />
                <Stack.Screen name="Scorecard" component={ScorecardScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
