import CallIcon from '@/assets/jsxIcons/CallIcon'
import ChatIcon from '@/assets/jsxIcons/ChatIcon'
import ProfileIcon from '@/assets/jsxIcons/ProfileIcon'
import GlowGradiant from '@/components/ui/GlowGradient'
import { getTheme, ThemeColors } from '@/theme/colorScheme'
import { Tabs } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, useColorScheme, View } from 'react-native'


const TabsLayout = () => {

    const mode = useColorScheme()

    const theme = getTheme(mode)

    const style = styles(theme)

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    flexDirection: 'row',
                    position: 'absolute',
                    paddingTop : 4,
                    bottom: -1,
                    left: 0,
                    right: 0,
                    backgroundColor: theme.background,
                    elevation: 0,
                    borderWidth: 0,
                    borderColor: "transparent",
                    height: 77,
                    borderRadius: 0,
                    zIndex:10,
                },
                tabBarLabel: ({ focused, children }) => (
                    <Text style={{
                        color: focused ? theme.tabbarIconColorActive : theme.tabbarIconColorDefault,
                        fontSize: 12,
                    }}>
                        {children}
                    </Text>
                ),
            }}
            screenLayout={({ children }) => (
                <View style={style.container}>
                    <GlowGradiant />
                    {children}
                </View>
            )} >

            <Tabs.Screen
                name="Chats"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <ChatIcon 
                            color={focused ? theme.tabbarIconColorActive : theme.tabbarIconColorDefault} 
                        />
                    ),
                }} />
            <Tabs.Screen
                name="Calls"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <CallIcon 
                            color={focused ? theme.tabbarIconColorActive : theme.tabbarIconColorDefault} 
                        />
                    ),
                }} />
            <Tabs.Screen
                name="Profile"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <ProfileIcon 
                            color={focused ? theme.tabbarIconColorActive : theme.tabbarIconColorDefault} 
                        />
                    ),
                }}
            />
        </Tabs>
    )
}

export default TabsLayout

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.background,
        paddingHorizontal: 16,
        paddingVertical: 6,
    },
})
