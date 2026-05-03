import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

import { Colors } from '../constants/Colors.js'

const About = () => {
      const colorScheme = useColorScheme();
      const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <Text style={[styles.title, {color: theme.title}]}>about Page</Text>

      <Link href="/">Go to Home</Link>
      <Link href="/books">Go to Dashboard's Books Page</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        fontWeight: "bold",
        fontSize: 18
    }
})