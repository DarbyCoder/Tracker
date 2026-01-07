import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

// 1. Define the shape of the context data
interface ThemeProps {
    isLight: boolean;
    toggleTheme: () => void;
}

// 2. Create the Context
const ThemeContext = createContext<undefined | ThemeProps>(undefined);

// 3. Create the Provider Component
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    // Initialize state as 'true' (Light Mode) by default
    const [isLight, setIsLight] = useState(true);

    // Load the saved preference when the app starts
    useEffect(() => {
        const loadTheme = async () => {
            try {
                const savedValue = await AsyncStorage.getItem("isLight");
                if (savedValue !== null) {
                    // JSON.parse converts the string "true"/"false" back to a boolean
                    setIsLight(JSON.parse(savedValue));
                }
            } catch (e) {
                console.error("Failed to load theme", e);
            }
        };
        loadTheme();
    }, []);

    // Toggle function to switch modes and save to disk
    const toggleTheme = async () => {
        const newMode = !isLight;
        setIsLight(newMode); // Update UI immediately
        await AsyncStorage.setItem("isLight", JSON.stringify(newMode)); // Save to storage
    };

    return (
        // Pass the matching values to the provider
        <ThemeContext.Provider value={{ isLight, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// 4. Create the Custom Hook for easy access
const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};

export default useTheme;