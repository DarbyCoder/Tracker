import GifVideo from '@/components/GifVideo';
import MyButton from '@/components/MyButton';
import SlideWindow from '@/components/SlideWindow';
import StatsHeader from "@/components/StatsHeader";
import useTheme from "@/hooks/UseTheme";
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  type Dict = Record<string, number>;

  const [benchMax, setBenchMax] = useState('225');
  const [squatMax, setSquatMax] = useState('315');

  const [temp, setTemp] = useState('');
  const [searchText, setSearchText] = useState('');
  const [WorkoutNames, setWorkoutNames] = useState<string[]>([]);
  const [WorkoutExercises, setWorkoutExercises] = useState<number[]>([]);
  const [Workouts, setWorkouts] = useState<Dict>({});

  const exercises = [
    {
      id: 1,
      name: "Bench Press",
      video: require('@/assets/videos/example.mp4')
    },
    {
      id: 2,
      name: "Squat",
      video: require('@/assets/videos/example.mp4')
    },
    {
      id: 3,
      name: "Deadlift",
      video: require('@/assets/videos/example.mp4')
    }
  ];

  const { isLight } = useTheme();
  const [isPPLOpen, setPPLOpen] = useState(false);
  const [nameWorkout, setNameWorkout] = useState(false);
  const [createWW, setCreateWW] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
      {/* Title and Stats Header */}
      <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 48, color: isLight ? "#000000" : "#ffffff" }]}>Trainer</Text>
      <StatsHeader bench={parseInt(benchMax)} streak={5} squat={parseInt(squatMax)} />

      {/* Open Workout Buttons */}
      <ScrollView style={styles.buttons} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <MyButton title="Upper Example" onPress={() => setPPLOpen(true)} />
        <MyButton title="Create New Workout" onPress={() => { setNameWorkout(true); setTemp("") }} />
      </ScrollView>

      {/* Slide Windows for each workout */}
      {/* PPL Slide Window */}
      <SlideWindow isVisible={isPPLOpen} onClose={() => setPPLOpen(false)} title="PPL Split Example">
        <Text style={{ color: isLight ? '#666' : '#aaa' }}>
          Choose a workout day below:
        </Text>
        <MyButton title="Chest, Tri, & Shoulder (Push)" onPress={() => console.log("Push")} />
        <View style={{ height: 15 }} />
        <MyButton title="Back & Biceps (Pull)" onPress={() => console.log("Pull")} />
        <View style={{ height: 15 }} />
        <MyButton title="Legs" onPress={() => console.log("Legs")} />
      </SlideWindow>
      {/* Name Workout Slide Window */}
      <SlideWindow isVisible={nameWorkout} onClose={() => setNameWorkout(false)} title="Name New Workout">
        <Text style={{ color: isLight ? '#666' : '#aaa' }}>
          Label a new workout day below:
        </Text>
        <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Enter Workout Name"
          onChangeText={(text) => setTemp(text)} />
        <View style={{ height: 15 }} />
        <MyButton title="Create Workout" onPress={() => {
          if (temp !== '') {
            setWorkoutNames([...WorkoutNames, temp]);
            console.log([...WorkoutNames, temp]);
            setNameWorkout(false);
            setCreateWW(true);
            setWorkoutExercises([]);
          } else {
            setNameWorkout(false);
          }
        }} />
      </SlideWindow>
      {/* Create Workout Slide Window */}
      <SlideWindow isVisible={createWW} onClose={() => setCreateWW(false)} title={WorkoutNames[WorkoutNames.length - 1]}>
        <Text style={{ color: isLight ? '#666' : '#aaa' }}> Click to add the exercise: </Text>
        <View style={{ height: 5 }} />
        <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Search Exercises"
          onChangeText={(text) => setSearchText(text)} />
        <View style={{ height: 5 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <MyButton title="Search" onPress={() => { console.log("Searching for " + searchText) }} />
          <MyButton title="Next" onPress={() => { }} />
        </View>
        <View style={{ height: 5 }} />
        <ScrollView style={{}} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {exercises
            // 1. FILTER: Only let exercises through if they match the search
            .filter((exercise) => {
              // If the search bar (searchText) is empty, show everything
              if (searchText === "") return true;

              // Otherwise, check if the name contains the search text (case-insensitive)
              return exercise.name.toLowerCase().includes(searchText.toLowerCase());
            })
            // 2. MAP: Render the remaining exercises
            .map((exercise, index) => (

              <View key={index} style={styles.Pair}>

                {/* LEFT SIDE: BUTTON */}
                <View style={{ flex: 2, marginRight: 10 }}>
                  <MyButton
                    title={exercise.name}
                    onPress={() => setWorkoutExercises([...WorkoutExercises, exercise.id])} />
                </View>

                {/* RIGHT SIDE: VIDEO */}
                <View style={{ flex: 3, backgroundColor: isLight ? '#ccc' : '#444' }}>
                  {/* Remember: removed 'require()' here because it's already in the list */}
                  <GifVideo source={exercise.video} onPress={() => console.log("Video pressed")} />
                </View>

              </View>

            ))}

        </ScrollView>
      </SlideWindow>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    rowGap: 40,
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "light gray",
    gap: 10,
  },
  buttons: {
    width: "60%",
  },
  scrollContent: {
    flexDirection: "column",
    justifyContent: "flex-start",
    gap: 15,            // Adds space between every button
  },
  Pair: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    gap: 10,
  },
});