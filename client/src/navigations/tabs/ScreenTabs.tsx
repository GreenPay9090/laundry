import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'
import Dashboard from '../../screen/HomeScreen'

const tabs = createBottomTabNavigator()
export default function ScreenTabs() {
    return (
        <tabs.Navigator>
            <tabs.Screen name='Home' component={Dashboard} options={{headerShown:false}} />
        </tabs.Navigator>
    )
}
