import { ThemeProvider } from "@/hooks/UseTheme";
import { Lilex_300Light_Italic, Lilex_600SemiBold_Italic, useFonts } from '@expo-google-fonts/lilex';
import { Stack } from "expo-router";
import { ActivityIndicator } from 'react-native';
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'Lilex-Light': Lilex_300Light_Italic,
    'Lilex-Bold': Lilex_600SemiBold_Italic,
  });
  if (!fontsLoaded && !fontError) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="{tabs}" />
      </Stack>
    </ThemeProvider>
  );
}
