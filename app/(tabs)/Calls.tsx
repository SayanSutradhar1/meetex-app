import AppBar from '@/components/layout/AppBar'
import CallItem, { CallItemUser } from '@/components/ui/CallItem'
import ProfileSideIcon from '@/components/ui/ProfileSideIcon'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import React from 'react'
import { FlatList, StyleSheet, useColorScheme } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Call = () => {
  const mode = useColorScheme()

  const theme = getTheme(mode)

  const style = styles(theme)

  const calls : CallItemUser[] = [
    { name: 'John Doe', avatar: require('@/assets/static/profile.png'), time: '10:00 AM' },
    { name: 'Jane Smith', avatar: require('@/assets/static/profile.png'), time: '11:00 AM' },
    { name: 'Mike Johnson', avatar: require('@/assets/static/profile.png'), time: '12:00 PM' },
    { name: 'Emily Davis', avatar: require('@/assets/static/profile.png'), time: '01:00 PM' },
    { name: 'Chris Brown', avatar: require('@/assets/static/profile.png'), time: '02:00 PM' },
    { name: 'Jessica White', avatar: require('@/assets/static/profile.png'), time: '03:00 PM' },
    { name: 'Michael Green', avatar: require('@/assets/static/profile.png'), time: '04:00 PM' },
    { name: 'Emily Davis', avatar: require('@/assets/static/profile.png'), time: '05:00 PM' },
    { name: 'Chris Brown', avatar: require('@/assets/static/profile.png'), time: '06:00 PM' },
    { name: 'Jessica White', avatar: require('@/assets/static/profile.png'), time: '07:00 PM' },
    { name: 'William Taylor', avatar: require('@/assets/static/profile.png'), time: '08:00 PM' },
  ]

  return (
    <SafeAreaView style={style.main}>
      <AppBar title="Recent Calls"
        profileIcon={<ProfileSideIcon iconUrl={require('@/assets/static/profile.png')} />} />
        <FlatList
          style={style.list}
          data={calls}
          renderItem={({ item }) => <CallItem user={item} />}
          keyExtractor={(_, index) => index.toString()}
        />
    </SafeAreaView>
  )
}

export default Call

const styles = (theme: ThemeColors) => StyleSheet.create({
  main: {
    position: 'relative',
  },
  textSmall: {
    fontSize: 16,
    color: "white",
  },
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    marginTop: 18,
  },
})