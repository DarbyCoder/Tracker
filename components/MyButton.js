import { Pressable, StyleSheet, Text } from 'react-native';

const MyButton = ({ onPress, title, backgroundColor = '#007AFF' }) => {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: backgroundColor },
                pressed && styles.buttonPressed // Change opacity when pressed
            ]}
        >
            <Text style={styles.text}>{title}</Text>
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
        // Elevation for Android
        elevation: 3,
    },
    buttonPressed: {
        opacity: 0.7, // Visual feedback when clicked
    },
    text: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default MyButton;