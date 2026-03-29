import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React, { useEffect } from 'react'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import { loadAsync, useFonts } from 'expo-font'

interface AppBarProps {
    title: string,
    profileIcon?: React.ReactNode,
}


const AppBar = ({ title, profileIcon : children }: AppBarProps) => {

    const [fontsLoaded, error] = useFonts({
        "Poppins": require('@/assets/fonts/Poppins/Poppins-Regular.ttf'),
        "PoppinsBold": require('@/assets/fonts/Poppins/Poppins-Bold.ttf'),
        "PoppinsMedium": require('@/assets/fonts/Poppins/Poppins-Medium.ttf')
    })

    const mode = useColorScheme()

    const theme = getTheme(mode)


    const style = styles(theme)

    if (!fontsLoaded) {
        return null
    }

    return (
        <View style={style.container}>
            <Text style={style.textLarge}>{title}</Text>
            {children && children}
        </View>
    )
}

export default AppBar

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
        marginTop : 15,
        paddingVertical: 10,
        // backgroundColor: theme.background
    },

    textLarge: {
        fontSize: 30,
        // fontWeight: 'bold',
        color: theme.textPrimary,
        fontFamily : 'PoppinsMedium'
    }
})