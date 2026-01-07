import useTheme from '@/hooks/UseTheme';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

// Define what data this component allows you to control
interface StatsProps {
    bench: number;
    streak: number;
    squat: number;
}

export default function StatsHeader({ bench, streak, squat }: StatsProps) {
    const { isLight } = useTheme();

    // Dynamic colors based on theme
    const textColor = isLight ? "#333" : "#ccc";

    return (
        <View style={styles.container}>

            {/* Stat 1: Streak */}
            <View style={styles.statItem}>
                <Ionicons name="barbell" size={18} color="#4396eeff" />
                <Text style={[styles.statText, { color: textColor }]}>{bench}</Text>
                <Text style={[styles.label, { color: textColor }]}>Bench PR</Text>
            </View>


            {/* Stat 2: Workouts Completed */}
            <View style={styles.statItem}>
                <Ionicons name="flame" size={18} color="orange" />
                <Text style={[styles.statText, { color: textColor }]}>{streak}</Text>
                <Text style={[styles.label, { color: textColor }]}>Streak</Text>
            </View>



            {/* Stat 3: Calories */}
            <View style={styles.statItem}>
                <Ionicons name="rocket" size={18} color="#da4848ff" />
                <Text style={[styles.statText, { color: textColor }]}>{squat}</Text>
                <Text style={[styles.label, { color: textColor }]}>Squat PR</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',       // Align items horizontally
        justifyContent: 'space-around', // Spread them out evenly
        alignItems: 'center',       // Center them vertically
        width: '100%',
    },
    statItem: {
        alignItems: 'center',       // Center text under icon
    },
    statText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 5,
    },
    label: {
        fontSize: 12,
        opacity: 0.7,
    },
});