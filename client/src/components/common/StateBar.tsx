import React, { Component } from 'react'
import { StatusBar, StyleSheet } from 'react-native'

export const StateBar = () =>{

  return (
    <StatusBar
      barStyle="light-content"
      backgroundColor="#00AEEF"
      translucent={false}
    />
  )
}

const styles = StyleSheet.create({})