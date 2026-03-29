import VideoIcon from '@/assets/jsxIcons/VideoIcon'
import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, View } from 'react-native'

const CallButton = () => {

  return (
    <Link href="/newCall" style={styles.box}>
      <View style={styles.icon}>
        <VideoIcon />
      </View>
    </Link>
  )
}

export default CallButton

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#ff6309ff",
    height: 60,
    width: 60,
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 650,
    right: 0,
    shadowColor: '#FF6409',
    boxShadow: '0 0px 8px #ff6309ff',
  },
  icon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  }
})