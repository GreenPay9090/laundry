import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import '../../../global.css';
import WelcomeScreen from '@/src/screen/WelcomeScreen';
import LoginScreen from '@/src/screen/auth/LoginScreen';
import SignScreen from '@/src/screen/auth/SignScreen';


const Stack =createNativeStackNavigator();

const AuthStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="fisrt" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="login" component={LoginScreen} options={{ headerTransparent:true,title:'' }} />
            <Stack.Screen name="sign" component={SignScreen} options={{ headerTransparent:true,title:'' }} />
        </Stack.Navigator>
    );  
    
};

export default AuthStack;

