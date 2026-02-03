import GifVideo from '@/components/GifVideo';
import MyButton from '@/components/MyButton';
import SlideWindow from '@/components/SlideWindow';
import StatsHeader from "@/components/StatsHeader";
import useTheme from "@/hooks/UseTheme";
import { Tabs } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  type Dict = Record<string, number>;
  type Workout = Record<string, number[]>;
  type Set = { exerciseId: number; setNumber: string; reps: number; weight: number; };

  const [benchMax, setBenchMax] = useState('225');
  const [squatMax, setSquatMax] = useState('315');

  const [temp, setTemp] = useState('');
  const [searchText, setSearchText] = useState('');
  const [index, setIndex] = useState(0);
  const [WorkoutNames, setWorkoutNames] = useState<string[]>([]);
  const [WorkoutExercises, setWorkoutExercises] = useState<number[]>([]);
  const [Workouts, setWorkouts] = useState<Workout>({ "Example Workout": [1, 2, 3] });
  const [currentWorkout, setCurrentWorkout] = useState<string>('');

  const exercises = [
    {
      id: 1,
      name: "Flat Bench Press",
      video: require('@/assets/videos/FlatBenchPress.mp4'),
      muscles: { "chest": 3, "triceps": 2, "shoulders": 1 }
    },
    {
      id: 2,
      name: "Squat",
      video: require('@/assets/videos/Squat.mp4'),
      muscles: { "quads": 3, "glutes": 2, "hamstrings": 1 }
    },
    {
      id: 3,
      name: "Deadlift",
      video: require('@/assets/videos/Deadlift.mp4'),
      muscles: { "hamstrings": 3, "glutes": 2, "lower back": 1 }
    }
  ];

  const { isLight } = useTheme();
  const [nameWorkout, setNameWorkout] = useState(false);
  const [createWW, setCreateWW] = useState(false);
  const [showExercises, setShowExercises] = useState(false);
  const [isCustomWorkoutOpen, setIsCustomWorkoutOpen] = useState(false);
  const [Active, setActive] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
      {/* Title and Stats Header */}
      <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 48, color: isLight ? "#000000" : "#ffffff" }]}>Trainer</Text>
      <StatsHeader bench={parseInt(benchMax)} streak={5} squat={parseInt(squatMax)} />

      {/* Open Workout Buttons */}
      <ScrollView style={styles.buttons} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>\
        {Object.keys(Workouts).map((workoutName) => (
          <MyButton title={workoutName} onPress={() => { setIsCustomWorkoutOpen(true); setCurrentWorkout(workoutName); }} />
        ))}
        <MyButton title="Create New Workout" onPress={() => { setNameWorkout(true); setTemp(""); setWorkoutExercises([]); }} />
      </ScrollView>

      {/* Name Workout Slide Window */}
      <SlideWindow isVisible={nameWorkout} onClose={() => setNameWorkout(false)} title="Name New Workout">
        <Text style={{ color: isLight ? '#666' : '#aaa', fontSize: 16 }}>
          What do you want to name your workout?
        </Text>
        <View style={{ height: 15 }} />
        <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Enter the workout name here!"
          onChangeText={(text) => setTemp(text)} />
        <View style={{ height: 15 }} />
        <MyButton title="Start Creating Your Workout" onPress={() => {
          if (temp !== '' && !WorkoutNames.includes(temp)) {
            setWorkoutNames([...WorkoutNames, temp]);
            setNameWorkout(false);
            setCreateWW(true);
            setWorkoutExercises([]);
            setCurrentWorkout(temp);
          } else if (temp === '') {
            setNameWorkout(false);
          }
          else { alert("Please enter a unused workout name."); Alert.alert("Please enter a unused workout name."); }
        }} />
      </SlideWindow>

      {/* Create Workout Slide Window */}
      <SlideWindow isVisible={createWW} onClose={() => setCreateWW(false)} title={currentWorkout}>
        <View style={{ height: 5 }} />
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", overflow: "hidden", gap: 10, }}>
          <View style={{ flex: 2 }}>
            <TextInput style={{ color: isLight ? '#666' : '#aaa', borderWidth: 1, padding: 5 }} placeholder="Search Exercises"
              onChangeText={(text) => setSearchText(text)} />
          </View>
          <View style={{ flex: 1 }}>
            <MyButton title="Next" onPress={() => {
              if (Object.keys(WorkoutExercises).length === 0) {
                alert("Please add at least one exercise before proceeding.");
                Alert.alert("Please add at least one exercise before proceeding.");
              } else { setCreateWW(false); setShowExercises(true); }
            }} />
          </View>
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
                    onPress={() => {
                      if (!WorkoutExercises.includes(exercise.id)) { setWorkoutExercises([...WorkoutExercises, exercise.id]); }
                    }} />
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

      {/* Show exercises Slide Window */}
      <SlideWindow isVisible={showExercises} onClose={() => setShowExercises(false)} title={currentWorkout}>
        <ScrollView style={{}} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <MyButton title="Add More Exercises" onPress={() => { setShowExercises(false); setCreateWW(true); }} />
            <MyButton title="Done" onPress={() => {
              if (WorkoutExercises.length === 0) {
                Alert.alert("Cannot proceed", "Please add at least one exercise before proceeding.");
              } else {
                setShowExercises(false); setWorkouts({ ...Workouts, [WorkoutNames[WorkoutNames.length - 1]]: WorkoutExercises }); setWorkoutExercises([]);
              }
            }} />
          </View>
          <View style={{ height: 5 }} />
          {WorkoutExercises.map((exerciseId, index) => {
            const exercise = exercises.find(e => e.id === exerciseId);
            return (
              <View key={index} style={styles.Pair}>
                {/* LEFT PART: TEXT */}
                <View style={{ flex: 2, marginRight: 10 }}>
                  <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 20, color: isLight ? "#000000" : "#ffffff" }]}>{exercise?.name || "Unknown Exercise"}</Text>
                </View>
                {/* MIDDLE PART: VIDEO */}
                <View style={{ flex: 3, backgroundColor: isLight ? '#ccc' : '#444' }}>
                  <GifVideo source={exercise?.video} onPress={() => console.log("Video pressed")} />
                </View>
                {/* RIGHT PART: REMOVE BUTTON */}
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <MyButton title="X" onPress={() => { setWorkoutExercises(WorkoutExercises.filter(id => id !== exerciseId)); }} backgroundColor={"#ff0000"} />
                </View>
              </View>
            );
          })}
        </ScrollView>
      </SlideWindow>

      {/* Show exercises for custom workout */}
      <SlideWindow isVisible={isCustomWorkoutOpen && !Active} onClose={() => setIsCustomWorkoutOpen(false)} title={currentWorkout}>
        <View style={styles.Pair}>
          <MyButton title="Start" onPress={() => { setActive(true); setIndex(0) }} />
          <MyButton title="Edit" onPress={() => {
            if (currentWorkout != "Example Workout") { setWorkoutExercises(Workouts[currentWorkout]); setShowExercises(true); setIsCustomWorkoutOpen(false); } else {
              alert("Cannot edit example."); Alert.alert("Cannot edit example.");
            }
          }} />
        </View>
        <View style={{ height: 10 }} />
        <ScrollView style={{}} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {Workouts[currentWorkout]?.map((exerciseId, index) => {
            const exercise = exercises.find(e => e.id === exerciseId);
            return (
              <View style={styles.Pair}>
                {/* LEFT PART: TEXT */}
                <View style={{ flex: 2, marginRight: 10 }}>
                  <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 20, color: isLight ? "#000000" : "#ffffff" }]}>{exercise?.name || "Unknown Exercise"}</Text>
                </View>
                {/* MIDDLE PART: VIDEO */}
                <View style={{ flex: 3, backgroundColor: isLight ? '#ccc' : '#444' }}>
                  <GifVideo source={exercise?.video} onPress={() => console.log("Video pressed")} />
                </View>
              </View>
            );
          })}
        </ScrollView>
      </SlideWindow>

      {/* Active Workout Slide Window */}
      <SlideWindow isVisible={isCustomWorkoutOpen && Active} onClose={() => { setIsCustomWorkoutOpen(false), setActive(false); }} title={currentWorkout}>
        {Workouts[currentWorkout]?.map((exerciseId) => {
          const exercise = exercises.find(e => e.id === exerciseId);
          return (
            <View>
              <Tabs
                screenOptions={{
                  tabBarActiveTintColor: "#629afaff",
                  tabBarInactiveTintColor: "#888888",
                  tabBarStyle: { backgroundColor: isLight ? "#f7f7f7ff" : "#1b1b1bff", borderTopWidth: 0 },
                  tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
                  headerShown: false,
                }}
              >
                <Tabs.Screen
                  name={exercise?.name || "Exercise"}
                  options={{ title: exercise?.name || "Exercise" }}
                  component={() => (
                    <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 24, color: isLight ? "#000000" : "#ffffff" }]}>{exercise?.name || "Unknown Exercise"}</Text>
                  )} />
              </Tabs>
            </View>
          );
        })}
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