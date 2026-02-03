import useTheme from '@/hooks/UseTheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const history = () => {
    const { isLight } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
            <Text style={[{ fontSize: 36, color: isLight ? "#000000" : "#ffffff" }]}>History</Text>

        </View>
    )
}

export default history

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
    }
});