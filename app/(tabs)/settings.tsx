import MyButton from '@/components/MyButton';
import SlideWindow from '@/components/SlideWindow';
import useTheme from '@/hooks/UseTheme';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const settings = () => {
    const { toggleTheme, isLight } = useTheme();
    const [statsWindow, setstatsWindow] = useState(false);
    const [LocalbenchMax, LocalsetBenchMax] = useState('');
    const [LocalSquatMax, LocalsetSquatMax] = useState('');
    return (
        <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
            <Text style={[{ fontSize: 36, color: isLight ? "#000000" : "#ffffff" }]}>Settings Screen</Text>
            <View style={[{ width: "50%", gap: 10 }]}>
                <MyButton title="Swap colors" onPress={toggleTheme} />
                <MyButton title="Customize Stats" onPress={() => setstatsWindow(true)} />
            </View>
            <SlideWindow isVisible={statsWindow} onClose={() => setstatsWindow(false)} title="Customize Stats">
                <Text style={{ color: isLight ? '#666' : '#aaa' }}>Enter your max lifts below:</Text>
                <View style={{ height: 15 }} />
                <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Enter Bench Press Max Here" keyboardType="numeric" returnKeyType="done"
                    onChangeText={LocalsetBenchMax} />
                <View style={{ height: 15 }} />
                <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Enter Squat Max Here" keyboardType="numeric" returnKeyType="done"
                    onChangeText={LocalsetSquatMax} />
                <View style={{ height: 15 }} />
                <MyButton title="Save Stats" onPress={() => { setstatsWindow(false); }} />
            </SlideWindow>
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