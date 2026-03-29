import AppBar from '@/components/layout/AppBar'
import ContactItem, { Contact } from '@/components/ui/ContactItem'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import React from 'react'
import { FlatList, StyleSheet, useColorScheme, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const NewCall = () => {
    const mode = useColorScheme()

    const theme = getTheme(mode)

    const style = styles(theme)


    const contactList: Contact[] = [
        { avatar: require('@/assets/static/profile.png'), name: 'John Doe', number: '123-456-7890' },
        { avatar: require('@/assets/static/profile.png'), name: 'Jane Smith', number: '987-654-3210' },
        { avatar: require('@/assets/static/profile.png'), name: 'Mike Johnson', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Emily Davis', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Michael Brown', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Jessica Wilson', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'William Taylor', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: ' Olivia Martinez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Avery Anderson', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Olivia Martinez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Sophia Moore', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Olivia Martinez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Isabella Martinez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Mia Gonzalez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Avery Anderson', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Isabella Martinez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Mia Gonzalez', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Avery Anderson', number: '555-555-5555' },
        { avatar: require('@/assets/static/profile.png'), name: 'Isabella Martinez', number: '555-555-5555' },

    ]

    return (
        <SafeAreaView style={style.container}>
            <View style={style.appBarContainer}>
                <AppBar title="New Call" />
            </View>
            <FlatList style={style.list} data={contactList} renderItem={({ item }) => <ContactItem user={item} key={item.number} />} />
        </SafeAreaView>
    )
}

export default NewCall

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.background,
        alignItems: 'center',
    },
    appBarContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    list: {
        paddingHorizontal: 16,
        width: '100%',
    },

})
