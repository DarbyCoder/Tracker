import useTheme from "@/hooks/swapTheme";
import { StyleSheet, Text, View } from "react-native";

export default function index() {
  const { isLight } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: isLight ? "#ffffff" : "#121212" }]}>
      <Text style={[{ fontSize: 36, color: isLight ? "#000000" : "#ffffff" }]}>Workouts</Text>
    </View>
  );
}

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