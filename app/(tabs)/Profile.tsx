import ProfileSideIcon from '@/components/ui/ProfileSideIcon'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import React from 'react'
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const profileOptions = [
  { id: 1, title: 'Edit Profile' },
  { id: 2, title: 'Account Settings' },
  { id: 3, title: 'Privacy & Security' },
  { id: 4, title: 'Notifications' },
  { id: 5, title: 'Help & Support' },
  { id: 6, title: 'About App' },
  { id: 7, title: 'Logout', danger: true },
]

const Profile = () => {
  const mode = useColorScheme()
  const theme = getTheme(mode)
  const style = styles(theme)

  const handlePress = (item: any) => {
    console.log(item.title)
    // later: navigation logic
  }

  return (
    <SafeAreaView style={style.main}>
      <View style={style.container}>
        <ProfileSideIcon
          iconUrl={require('@/assets/static/profile.png')}
          width={100}
          height={100}
        />

        <Text style={[style.textMedium, style.name]}>John Doe</Text>

        {/* OPTIONS */}
        <View style={style.optionsList}>
          {profileOptions.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={style.optionItem}
              onPress={() => handlePress(item)}
            >
              <Text
                style={[
                  style.textSmall,
                  item.danger && { color: 'red' },
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Profile

const styles = (theme: ThemeColors) =>
  StyleSheet.create({
    main: {
      flex: 1,
      // backgroundColor: theme.background,
    },
    textSmall: {
      fontSize: 16,
      color: theme.textPrimary,
    },
    textMedium: {
      fontSize: 28,
      color: theme.textPrimary,
      fontWeight: '600',
    },
    name: {
      marginTop: 8,
    },
    container: {
      marginTop: 18,
      alignItems: 'center',
    },
    optionsList: {
      marginTop: 24,
      width: '100%',
      paddingHorizontal: 20,
    },
    optionItem: {
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
  })