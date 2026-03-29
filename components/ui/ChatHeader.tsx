import { Image, Pressable, StyleSheet, useColorScheme } from "react-native"
import { View, Text } from "react-native"
import VideoIcon from "@/assets/jsxIcons/VideoIcon"
import { getTheme, ThemeColors } from "@/theme/colorScheme"
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from "expo-router"

const ChatHeader = ({ name, lastSeen, status, avatar, id }: any) => {

    const mode = useColorScheme()
    const theme = getTheme(mode)
    const style = styles(theme)
    const router = useRouter()

  return (
    <View style={style.container}>
      <Pressable style={style.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
      </Pressable>

      <Pressable style={style.profileSection} onPress={() => { console.log(id) }}>
        <Image source={{ uri: avatar }} style={style.avatar} />
        <View style={style.infoContainer}>
          <Text style={style.name} numberOfLines={1}>{name}</Text>
          <Text 
            style={[style.status, { color: status ? theme.success : theme.textSecondary }]} 
            numberOfLines={1}
          >
            {status ? "Online" : "Last seen " + lastSeen}
          </Text>
        </View>
      </Pressable>

      <View style={style.actionsContainer}>
        {/* You can add a call icon here too if needed */}
        <Pressable style={style.iconButton} onPress={() => console.log('Video Call')}>
          <VideoIcon />
        </Pressable>
      </View>
    </View>
  )
}

export default ChatHeader

const styles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 12,
    backgroundColor: theme.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  backButton: {
    padding: 8,
    marginRight: 4,
    borderRadius: 20,
  },
  profileSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.surface,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    color: theme.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  status: {
    fontSize: 13,
    fontWeight: "500",
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
  },
})
