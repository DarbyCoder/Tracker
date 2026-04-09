import { exercises } from '@/app/data/exercises';
import EditableText from '@/components/EditableText';
import GifVideo from '@/components/GifVideo';
import { MuscleMap } from '@/components/MuscleMap';
import MyButton from '@/components/MyButton';
import SlideWindow from '@/components/SlideWindow';
import StatsHeader from "@/components/StatsHeader";
import useTheme from "@/hooks/UseTheme";
import { usestorehistory } from '@/store/storehistory';
import { useWorkoutStore } from '@/store/workouts';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  type Set = Record<string, { reps: number[], weight: number[] }>;
  type Workout = Record<string, number[]>;
  type Dict = Record<string, number>;

  const [benchMax, setBenchMax] = useState('225');
  const [squatMax, setSquatMax] = useState('315');

  { "Workout Creation Variabels" }
  const [temp, setTemp] = useState('');
  const [searchText, setSearchText] = useState('');
  const [index, setIndex] = useState(0);
  const [WorkoutExercises, setWorkoutExercises] = useState<number[]>([]);
  const Workouts = useWorkoutStore((state) => state.workouts);
  const setWorkouts = useWorkoutStore((state) => state.setWorkouts);
  const WorkoutNames = Object.keys(Workouts);
  const [currentWorkout, setCurrentWorkout] = useState<string>('Example Workout');
  const [activeWorkout, setActiveWorkout] = useState<number[]>([]);

  { "Active Workout Variabels" }
  const [numSets, setNumSets] = useState<Dict>({});
  const [currentExercise, setCurrentExercise] = useState<string>('');
  const [RepWeights, setRepWeights] = useState<Set>({});

  { "Extra Variabels" }
  const { isLight } = useTheme();
  const [nameWorkout, setNameWorkout] = useState(false);
  const [createWW, setCreateWW] = useState(false);
  const [showExercises, setShowExercises] = useState(false);
  const [isCustomWorkoutOpen, setIsCustomWorkoutOpen] = useState(false);
  const [muscleMap, setMuscleMap] = useState(false);
  const [Active, setActive] = useState(false);

  { "History Variabels" }
  const history = usestorehistory((state) => state.history);
  const addToHistory = usestorehistory((state) => state.addToHistory);

  { "Resets all workout variabels and saves shown sets to history" }
  function endWorkout() {
    setIsCustomWorkoutOpen(false);
    setActive(false);
    const date = new Date();
    {
      Object.entries(RepWeights).map(([Exercise, details]) => (
        RepWeights[Exercise].reps = RepWeights[Exercise].reps.slice(0, numSets[Exercise]),
        RepWeights[Exercise].weight = RepWeights[Exercise].weight.slice(0, numSets[Exercise])
      ))
    }
    addToHistory({ [currentWorkout]: { date: date.toDateString(), details: RepWeights } });
    setRepWeights({});
    setNumSets({});
    setIndex(0);
    setActiveWorkout([]);
    setCurrentExercise('');
  }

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
                setShowExercises(false);
                setWorkouts({ ...Workouts, [currentWorkout]: WorkoutExercises });
                setWorkoutExercises([]);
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

      {/* Show exercises for workout */}
      <SlideWindow isVisible={isCustomWorkoutOpen && !Active} onClose={() => setIsCustomWorkoutOpen(false)} title={currentWorkout}>
        <View style={styles.Pair}>
          <MyButton title="Start" onPress={() => {
            const aw = Workouts[currentWorkout] || [];
            setActive(true);
            setIndex(0);
            setActiveWorkout(aw);
            setCurrentExercise(exercises.find(e => e.id === aw[0])?.name?.trim() || "Unknown Exercise");
          }} />
          <MyButton title="Edit" onPress={() => {
            if (currentWorkout != "Example Workout") { setWorkoutExercises(Workouts[currentWorkout]); setShowExercises(true); setIsCustomWorkoutOpen(false); } else {
              alert("Cannot edit example."); Alert.alert("Cannot edit example.");
            }
          }} />
          <MyButton title="Muscle Map" onPress={() => { setMuscleMap(true); }} />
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
                {/* RIGHT PART: VIDEO */}
                <View style={{ flex: 3, backgroundColor: isLight ? '#ccc' : '#444' }}>
                  <GifVideo source={exercise?.video} onPress={() => console.log("Video pressed")} />
                </View>
              </View>
            );
          })}
        </ScrollView>
      </SlideWindow>

      {/* Muscle Map Slide Window */}
      <SlideWindow isVisible={muscleMap} onClose={() => setMuscleMap(false)} title="Muscle Map">
        <View style={{ height: 10 }} />
        <MyButton title="Close" onPress={() => setMuscleMap(false)} />
        <View style={{ height: 25 }} />
        <ScrollView style={{}} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <MuscleMap
            exerciseName={currentWorkout.trim()}
          />
        </ScrollView>
      </SlideWindow>

      {/* Active Workout Slide Window */}
      <SlideWindow isVisible={isCustomWorkoutOpen && Active} onClose={() => { setIsCustomWorkoutOpen(false), setActive(false); }} title={currentWorkout}>
        <View style={{ alignItems: 'center', }}>
          <Text style={[{ fontFamily: "Lilex-Bold", fontSize: 32, color: isLight ? "#000000" : "#ffffff" }]}>
            {`${exercises.find(e => e.id === activeWorkout[index])?.name || "Unknown Exercise"}`}
          </Text>
        </View>
        <View style={{ height: 10 }} />

        <ScrollView style={{}} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.Pair}>
            <View style={{ flex: 1, }}>
              {Array.from({ length: numSets[currentExercise] || 1 }).map((_, i) => (
                <View key={i} style={styles.Pair}>
                  <Text style={[{ fontSize: 18, color: isLight ? "#000000" : "#ffffff" }]}>Set {i + 1}:</Text>
                  <EditableText
                    value={RepWeights[currentExercise]?.weight[i] ? RepWeights[currentExercise].weight[i].toString() : ''}
                    placeholder="Weight"
                    textStyle={{ fontSize: 16 }}
                    onSave={(newVal) => {
                      const newRepWeights = { ...RepWeights };
                      if (!newRepWeights[currentExercise]) {
                        newRepWeights[currentExercise] = { reps: [], weight: [] };
                      }
                      const newWeight = [...newRepWeights[currentExercise].weight];
                      newWeight[i] = parseInt(newVal) || 0;
                      newRepWeights[currentExercise].weight = newWeight;
                      setRepWeights(newRepWeights);
                    }}
                  />
                  <Text style={[{ fontSize: 18, color: isLight ? "#000000" : "#ffffff" }]}>lbs</Text>
                  <EditableText
                    value={RepWeights[currentExercise]?.reps[i] ? RepWeights[currentExercise].reps[i].toString() : ''}
                    placeholder="Reps"
                    textStyle={{ fontSize: 16 }}
                    onSave={(newVal) => {
                      const newRepWeights = { ...RepWeights };
                      if (!newRepWeights[currentExercise]) {
                        newRepWeights[currentExercise] = { reps: [], weight: [] };
                      }
                      const newReps = [...newRepWeights[currentExercise].reps];
                      newReps[i] = parseInt(newVal) || 0;
                      newRepWeights[currentExercise].reps = newReps;
                      setRepWeights(newRepWeights);
                    }}
                  />
                  <Text style={[{ fontSize: 18, color: isLight ? "#000000" : "#ffffff" }]}>reps</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.Pair}>
          {index > 0 && <MyButton title="<---" onPress={() => { const newIndex = index - 1; setIndex(newIndex); setCurrentExercise(exercises.find(e => e.id === activeWorkout[newIndex])?.name?.trim() || "Unknown Exercise"); }} />}
          {index < (Workouts[currentWorkout]?.length || 0) - 1 && <MyButton title="--->" onPress={() => { const newIndex = index + 1; setIndex(newIndex); setCurrentExercise(exercises.find(e => e.id === activeWorkout[newIndex])?.name?.trim() || "Unknown Exercise"); }} />}
          {index === (Workouts[currentWorkout]?.length || 0) - 1 && <MyButton title="End Workout" onPress={() => { endWorkout(); }} />}
        </View>
        <View style={{ height: 10 }} />
        <View style={styles.Pair}>
          <MyButton title="Add Set" onPress={() => { setNumSets({ ...numSets, [currentExercise]: (numSets[currentExercise] || 1) + 1 }); }} />
          <MyButton title="Info" onPress={() => { }} />
          <MyButton title="Remove Set" onPress={() => { if (numSets[currentExercise] > 1) { setNumSets({ ...numSets, [currentExercise]: numSets[currentExercise] - 1 }); } }} />
        </View>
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