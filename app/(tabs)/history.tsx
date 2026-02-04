import useTheme from '@/hooks/UseTheme';
import { usestorehistory } from '@/store/storehistory'; // Explicit import
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const history = () => {
    const { isLight } = useTheme();
    const storedhistory = usestorehistory((state) => state.history);
    const styles = getStyles(isLight);

    if (!storedhistory || storedhistory.length === 0) {
        return (
            // Wrap the text in a View that uses the theme background color
            <View style={[styles.container, { flex: 1, justifyContent: 'center' }]}>
                <Text style={styles.emptyText}>No workout history found.</Text>
            </View>
        );
    }
    else {
        return (
            <ScrollView style={styles.container}>
                {storedhistory.map((historyItem, index) => {
                    const workoutId = Object.keys(historyItem)[0];
                    const workoutData = historyItem[workoutId];

                    return (
                        <View key={index} style={styles.card}>
                            {/* Header: Date */}
                            <Text style={styles.date}>{workoutData.date}</Text>
                            <Text style={styles.id}>Workout Name: {workoutId}</Text>

                            {/* Body: Exercises */}
                            {Object.entries(workoutData.details).map(([exerciseName, stats], i) => (
                                <View key={i} style={styles.exerciseRow}>
                                    <Text style={styles.exerciseName}>{exerciseName}</Text>

                                    {/* Render Sets: "225x5, 225x5" */}
                                    <Text style={styles.sets}>
                                        {stats.weight.map((w, setIdx) => (
                                            `${w}lbs x ${stats.reps[setIdx]}`
                                        )).join(', ')}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    );
                })}
            </ScrollView>
        );
    }
}

const getStyles = (isLight: boolean) => StyleSheet.create({
    container: {
        padding: 15,
        backgroundColor: isLight ? '#fff' : '#121212', // Optional: color the whole screen
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: isLight ? '#888' : '#aaa'
    },
    card: {
        backgroundColor: isLight ? '#f9f9f9' : '#1c1c1e', // Light Gray vs Dark Grey
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: isLight ? '#ddd' : '#333',
    },
    date: {
        fontSize: 18,
        fontWeight: 'bold',
        color: isLight ? '#333' : '#fff' // Dark text vs White text
    },
    id: {
        fontSize: 10,
        color: isLight ? '#aaa' : '#666',
        marginBottom: 10
    },
    exerciseRow: {
        marginTop: 8,
        borderTopWidth: 1,
        borderTopColor: isLight ? '#eee' : '#333',
        paddingTop: 8,
    },
    exerciseName: {
        fontSize: 16,
        fontWeight: '600',
        color: isLight ? '#555' : '#ddd'
    },
    sets: {
        fontSize: 14,
        color: isLight ? '#666' : '#bbb',
        marginTop: 2
    },
});

export default history;