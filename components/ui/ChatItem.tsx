import { getTheme, ThemeColors } from '@/theme/colorScheme'
import { useFonts } from 'expo-font'
import { Link, useRouter } from 'expo-router'
import React from 'react'
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native'

export interface ChatItemUser {
    _id: string
    name: string
    avatar: ImageSourcePropType
    message: string
    time: string
    messageCount?: number
}

interface ChatItemProps {
    user: ChatItemUser
}

const ChatItem = ({ user }: ChatItemProps) => {

    const [fontsLoaded] = useFonts({
        "Poppins": require('@/assets/fonts/Poppins/Poppins-Regular.ttf'),
        "PoppinsBold": require('@/assets/fonts/Poppins/Poppins-Bold.ttf'),
        "PoppinsMedium": require('@/assets/fonts/Poppins/Poppins-Medium.ttf')
    })

    const router = useRouter()


    const mode = useColorScheme()

    const theme = getTheme(mode)

    const style = styles(theme)

    if (!fontsLoaded) {
        return null
    }

    return (
        <Pressable  onPress={() => router.push(`/chat/${user._id}` as any)} style={style.container} hitSlop={10}>
            <View style={style.avatarContainer}>
                <Image source={user.avatar} style={style.avatar} />
            </View>
            <View style={style.infoContainer}>
                <Text style={style.name}>{user.name}</Text>
                <Text style={style.message}>{user.message}</Text>
            </View>
            <View style={style.timeContainer}>
                <Text style={style.time}>{user.time}</Text>
                {user.messageCount && (
                    <View style={style.messageCountContainer}>
                        <Text style={style.messageCount}>{user.messageCount}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    )
}

export default ChatItem

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        // borderBottomWidth: 0.2,
        // borderBottomColor: '#cccccc11',
    },
    avatarContainer: {
        marginRight: 10,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#ccc',
    },
    infoContainer: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.textPrimary,
        fontFamily: "Poppins"
    },
    message: {
        // fontSize: 14,
        color: theme.textSecondary,
        fontFamily: "Poppins"
    },
    timeContainer: {
        marginLeft: 10,
    },
    time: {
        fontSize: 12,
        color: theme.textSecondary,
        fontFamily: "Poppins"
    },
    messageCountContainer: {
        // backgroundColor: theme.primary,
        borderRadius: 10,
        padding: 2,
        paddingHorizontal: 5,
    },
    messageCount: {
        textAlign: 'right' as const,
        color: theme.textPrimary,
        fontSize: 12,
        fontFamily: "Poppins"
    },
})