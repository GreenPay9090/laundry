import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './navigations/stacks/AuthStack'
import ScreenTabs from './navigations/tabs/ScreenTabs'
import { StateBar } from './components/common/StateBar'

const MainRoute = () => {
    return (
        <>
            <StateBar />
            <NavigationContainer>
                {5 > 1 ? (
                    <AuthStack />
                ) : (
                    <ScreenTabs />
                )}
            </NavigationContainer>
        </>
    )
}

export default MainRoute

const styles = StyleSheet.create({})