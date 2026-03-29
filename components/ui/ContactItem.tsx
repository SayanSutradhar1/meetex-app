import { Image, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import CallIcon from '@/assets/jsxIcons/CallIcon'

export interface Contact { avatar: any, name: string, number: string }

interface ContactItemProps {
    user: Contact
}

const ContactItem = ({ user }: ContactItemProps) => {

    const mode = useColorScheme()

    const theme = getTheme(mode)

    const style = styles(theme)

    return (
        <View style={style.container}>
            <Image source={user.avatar} style={style.avatar} resizeMode="cover" />
            <View style={style.iconContainer}>
                <View style={style.infoContainer}>
                    <Text style={style.name}>{user.name}</Text>
                    <Text style={style.number}>{user.number}</Text>
                </View>
                <Pressable onPress={() => { }}>
                    <CallIcon />
                </Pressable>
            </View>
        </View>
    )
}

export default ContactItem

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        width: '100%',
        // backgroundColor : "red",
        paddingVertical: 10,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: theme.background,
        marginRight: 10,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.textPrimary,
        fontFamily: "Poppins"
    },
    number: {
        fontSize: 14,
        color: theme.textSecondary,
        fontFamily: "Poppins"
    },
    infoContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'space-between',
    },
})