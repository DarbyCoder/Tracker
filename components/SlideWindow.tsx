import useTheme from '@/hooks/UseTheme';
import { Ionicons } from '@expo/vector-icons';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';

// 1. Define inputs: Is it open? And a function to close it.
interface SlideWindowProps {
    isVisible: boolean;
    onClose: () => void;
    title?: string;
    children?: React.ReactNode; // Allows you to put anything inside
}

export default function SlideWindow({ isVisible, onClose, title = "Menu", children }: SlideWindowProps) {
    const { isLight } = useTheme();

    // If it's not visible, return nothing (don't render it)
    if (!isVisible) return null;

    return (
        // 2. THE OVERLAY (Background dimmer)
        // This covers the whole screen with a transparent black
        <View style={styles.overlay}>

            {/* 3. THE WINDOW (The actual white box) */}
            <View style={[
                styles.window,
                {
                    backgroundColor: isLight ? '#ffffff' : '#1e1e1e',
                    shadowColor: isLight ? '#000' : '#000', // Shadow works differently on dark mode
                }
            ]}>

                {/* Header (Title + Close Button) */}
                <View style={styles.header}>
                    <Text style={[styles.title, { color: isLight ? '#000' : '#fff' }]}>{title}</Text>
                    <Pressable onPress={onClose}>
                        <Ionicons name="close-circle" size={30} color={isLight ? '#ccc' : '#555'} />
                    </Pressable>
                </View>

                {/* The Content you pass in */}
                <View style={styles.content}>
                    {children}
                </View>

            </View>
        </View>
    );
}

// Get screen height to help with sizing
const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
    overlay: {
        // ABSOLUTE POSITIONING IS THE SECRET
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        // Semi-transparent background
        backgroundColor: 'rgba(0,0,0,0.5)',
        // zIndex ensures it floats ON TOP of everything else
        zIndex: 500,
        justifyContent: 'flex-end', // Pushes window to the bottom
    },
    window: {
        width: '100%',
        height: height * 0.8, // Takes up 50% of the screen height
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,

        // Shadow Styling (iOS)
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        // Shadow Styling (Android)
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    }
});