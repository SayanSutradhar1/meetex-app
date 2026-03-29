import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link, Redirect } from 'expo-router'

const Index = () => {
  return (
    // <View style={styles.container}>
    //   <Text style={styles.text}>Index</Text>
    //   <Link href="/signin" style={styles.text}>Go to Sign In</Link>
    //   <Link href={"/(tabs)/Chats"} style={styles.text}>Tabs</Link>
    // </View>
    <Redirect href="/(tabs)/Chats" />
  )
}

export default Index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
    color: '#000',
  },
  text: {
    color: '#000',
  },
})