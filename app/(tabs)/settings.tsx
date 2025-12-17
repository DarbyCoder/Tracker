import MyButton from '@/components/MyButton';
import useTheme from '@/hooks/swapTheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const settings = () => {
    const { toggleTheme, isLight } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
            <Text style={[{ fontSize: 36, color: isLight ? "#000000" : "#ffffff" }]}>Settings Screen</Text>
            <MyButton title="Swap colors" onPress={toggleTheme} />
        </View>
    )
}

export default settings

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "light gray",
        gap: 10,
    }
});