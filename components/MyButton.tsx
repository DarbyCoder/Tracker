import useTheme from '@/hooks/UseTheme';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface MyButtonProps {
    onPress: () => void;
    title: string;
    backgroundColor?: string;
}

const MyButton: React.FC<MyButtonProps> = ({ onPress, title, backgroundColor = '#007AFF' }) => {
    const { isLight } = useTheme();
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: backgroundColor },
                pressed && styles.buttonPressed // Change opacity when pressed
            ]}
        >
            <Text style={[styles.text, { color: '#fff' }]}>{title}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        // Elevation for Android
        elevation: 3,
    },
    buttonPressed: {
        opacity: 0.7, // Visual feedback when clicked
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default MyButton;