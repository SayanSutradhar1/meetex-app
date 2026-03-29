import SearchIcon from '@/assets/jsxIcons/SearchIcon';
import { getTheme, ThemeColors } from '@/theme/colorScheme';
import { useFonts } from 'expo-font';
import React from 'react';
import { Keyboard, StyleSheet, TextInput, TouchableWithoutFeedback, useColorScheme, View } from 'react-native';

const SearchBar = ({ placeholder = 'Search...', value, onChangeText }: { placeholder?: string; value: string; onChangeText: (text: string) => void }) => {

    const [fontsLoaded] = useFonts({
        'Poppins': require('@/assets/fonts/Poppins/Poppins-Regular.ttf'),
        'PoppinsMedium': require('@/assets/fonts/Poppins/Poppins-Medium.ttf'),
        'PoppinsBold': require('@/assets/fonts/Poppins/Poppins-Bold.ttf'),
    });



    const mode = useColorScheme()

    const theme = getTheme(mode)

    const style = styles(theme)

    if (!fontsLoaded) {
        return null;
    }



    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={style.container}>
                <SearchIcon height={29} width={29} color="#B3A68F" />
                <TextInput
                    style={style.input}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    placeholderTextColor="#aaa"
                    cursorColor={theme.textPrimary}
                />
            </View>
        </TouchableWithoutFeedback>
    );
};

const styles = (theme: ThemeColors) => StyleSheet.create({
    container: {
        position: 'relative',
        flexDirection: 'row',
        alignItems: 'center',
        // backgroundColor: theme.background,
        borderRadius: 30,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        // backgroundColor : "red",
        paddingHorizontal: 8,
        paddingVertical: 6,
        // marginHorizontal: 16,
        marginTop: 8,
        // shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        // elevation: 1,
    },
    input: {
        justifyContent: 'center',
        flex: 1,
        fontSize: 16,
        alignItems: 'center',
        cursor: "auto",
        marginLeft: 35,
        fontFamily: 'Poppins',
        color: theme.textPrimary,
    },
});

export default SearchBar;
