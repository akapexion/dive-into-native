import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Logo from '../assets/img/Logo1.png'
import { Link } from 'expo-router'

const Home = () => {
  return (
    <View style={styles.container}>

        <Image source={Logo} style={styles.img}/>

      <Text style={[styles.title, {color: "red"}]}>Text Number 1</Text>

      <Text style={{marginTop: 30, backgroundColor: "red"}}>Reading List App</Text>

      <View style={styles.card}>
        <Text>Hello, this is a card.</Text>
      </View>

      <Link href="/about">Go to About</Link>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        fontWeight: "bold",
        fontSize: 18
    },
    card: {
        backgroundColor: "blue",
        padding: 2,
        borderRadius: 10,
        boxShadow: "4px 4px rgba(0, 0, 0, 0.1)"
    },
    img: {
        width: 45,
        height: 45
    }
})