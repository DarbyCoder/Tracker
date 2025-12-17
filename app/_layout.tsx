import { ThemeProvider } from "@/hooks/swapTheme";
import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="{tabs}" />
      </Stack>
    </ThemeProvider>
  );
}
