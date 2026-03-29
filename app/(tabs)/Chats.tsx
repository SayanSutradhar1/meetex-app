import AppBar from '@/components/layout/AppBar'
import CallButton from '@/components/ui/CallButton'
import ChatItem, { ChatItemUser } from '@/components/ui/ChatItem'
import ProfileSideIcon from '@/components/ui/ProfileSideIcon'
import SearchBar from '@/components/ui/SearchBar'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import React from 'react'
import { FlatList, StyleSheet, useColorScheme } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'


const user: ChatItemUser[] = [
  { _id: '1', name: 'John Doe', avatar: require('@/assets/static/profile.png'), message: 'Hello, how are you?', time: '10:00 AM', messageCount: 1 },
  { _id: '2', name: 'Jane Smith', avatar: require('@/assets/static/profile.png'), message: 'Hi there!', time: '11:00 AM', messageCount: 2 },
  { _id: '3', name: 'Mike Johnson', avatar: require('@/assets/static/profile.png'), message: 'Hey, how are you?', time: '12:00 PM', messageCount: 3 },
  { _id: '4', name: 'Emily Davis', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '1:00 PM', messageCount: 4 },
  { _id: '5', name: 'David Wilson', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '2:00 PM', messageCount: 2 },
  { _id: '6', name: 'Sarah Taylor', avatar: require('@/assets/static/profile.png'), message: 'What\'s up?', time: '3:00 PM', messageCount: 3 },
  { _id: '7', name: 'Michael Brown', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '4:00 PM', messageCount: 4 },
  { _id: '8', name: 'Jessica White', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '5:00 PM', messageCount: 5 },
  { _id: '9', name: 'William Martinez', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '6:00 PM', messageCount: 6 },
  { _id: '10', name: 'Jessica White', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '7:00 PM', messageCount: 7 },
  { _id: '11', name: 'Michael Brown', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '8:00 PM', messageCount: 8 },
  { _id: '12', name: 'Jessica White', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '9:00 PM', messageCount: 9 },
  { _id: '13', name: 'Michael Brown', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '10:00 PM', messageCount: 10 },
  { _id: '14', name: 'Jessica White', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '11:00 PM', messageCount: 11 },
  { _id: '15', name: 'Michael Brown', avatar: require('@/assets/static/profile.png'), message: 'Hello!', time: '12:00 AM', messageCount: 12 },
  { _id: '16', name: 'Jessica White', avatar: require('@/assets/static/profile.png'), message: 'Hi!', time: '1:00 AM', messageCount: 1 },

]

const Chats = () => {

  const mode = useColorScheme()
  const theme = getTheme(mode)
  const style = styles(theme)

  const [searchText, setSearchText] = React.useState<string>('')

  return (
    <SafeAreaView style={style.main}>
      <AppBar title="Chats"
        profileIcon={
          <ProfileSideIcon iconUrl={require('@/assets/static/profile.png')} />
        } />
      <SearchBar
        placeholder="Search Contacts..."
        value={searchText}
        onChangeText={(text) => { setSearchText(text) }}
      />
      <FlatList
        style={style.listStyle}
        data={user.filter((item) => item.name.toLowerCase().includes(searchText.toLowerCase()))}
        renderItem={({ item }) => <ChatItem user={item} key={item.name} />}
        keyExtractor={(_, index) => index.toString()}
      />
      <CallButton />
    </SafeAreaView>
  )
}

export default Chats

const styles = (theme: ThemeColors) => StyleSheet.create({
  main:{
    position : 'relative',
  },
  textSmall: {
    fontSize: 16,
    color: theme.textPrimary,
  },
  // container: {
  //   flex: 1,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  listStyle: {
    marginTop: 18,
  }
})