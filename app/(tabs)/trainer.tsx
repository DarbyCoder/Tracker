import { exercises } from '@/app/data/exercises';
import useTheme from '@/hooks/UseTheme';
import { useWorkoutStore } from '@/store/workouts';
import { Ionicons } from '@expo/vector-icons';
import { GoogleGenerativeAI } from '@google/generative-ai';
import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

// Initialize the Gemini API (Keep this outside so it doesn't re-run on every render)
const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Define what an Exercise looks like in your database
export interface Exercise {
    id: string;
    name: string;
}

// Define the chat message structure
interface Message {
    id: string;
    role: 'user' | 'ai';
    text: string;
}

export default function TrainerChat() {
    const { isLight } = useTheme();
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const styles = getStyles(isLight);

    const [messages, setMessages] = useState<Message[]>([
        { id: '1', role: 'ai', text: "Hey! I'm your AI Trainer. Before we build a routine, please tell me if there are any physical issues or challenges you're working with?" }
    ]);

    const addWorkout = useWorkoutStore((state) => state.addWorkout);
    const flatListRef = useRef<FlatList>(null);

    // Dynamically build the AI's persona and rules using your actual app data
    const exerciseListStr = (exercises || []).map(e => `"${e.name}" (ID: ${e.id})`).join(', ');

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-pro", // Using the actual latest model
        systemInstruction: `You are a world-class personal trainer. Be motivating and concise.
    
    CRITICAL RULE FOR WORKOUT CREATION:
    If the user asks you to create a workout, you MUST take in all factors given to you and include a JSON block in a seperate at the very end of your response. 
    You are ONLY allowed to use the Exercise IDs from the "Available Exercises" list below. Do NOT make up new exercises.
    
    Available Exercises: [${exerciseListStr}]
    
    Format your JSON exactly like this:
    \`\`\`json
    {
      "name": "AI Generated: Push Day",
      "exercises": ["exercise_id_1", "exercise_id_2"]
    }
    \`\`\``
    });

    const handleSend = async () => {
        if (inputText.trim() === '') return;
        if (!apiKey) {
            alert("Missing API Key! Please check your .env file.");
            return;
        }

        const userText = inputText.trim();
        const newUserMsg: Message = { id: Date.now().toString(), role: 'user', text: userText };

        setMessages((prev) => [...prev, newUserMsg]);
        setInputText('');
        setIsLoading(true);

        try {
            const historyForGemini = messages.slice(1).map(msg => ({
                role: msg.role === 'ai' ? 'model' : 'user',
                parts: [{ text: msg.text }],
            }));

            const chat = model.startChat({ history: historyForGemini });
            const result = await chat.sendMessage(userText);
            let aiResponseText = result.response.text();

            // --- THE MAGIC: INTERCEPTING THE AI'S JSON ---
            const jsonMatch = aiResponseText.match(/```json\s*([\s\S]*?)```/);

            if (jsonMatch) {
                try {
                    const workoutData = JSON.parse(jsonMatch[1]) as {
                        name: string;
                        exercises: Array<string | number>;
                    };
                    const exerciseIds = Array.isArray(workoutData.exercises)
                        ? workoutData.exercises.map((id) => Number(id)).filter((id) => !Number.isNaN(id))
                        : [];

                    addWorkout(workoutData.name, exerciseIds);

                    aiResponseText = aiResponseText.replace(jsonMatch[0], "").trim();
                    aiResponseText += "\n\n✅ I've added this workout to your list! You can go check it out now.";

                } catch (parseError) {
                    console.error("Failed to parse AI workout JSON:", parseError);
                }
            }

            const newAiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                text: aiResponseText,
            };

            setMessages((prev) => [...prev, newAiMsg]);

        } catch (error: any) {
            console.error("Gemini API Error details:", error);
            alert(`API Error: ${error.message}`);
            setMessages((prev) => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                text: "An error occurred while connecting to the AI. Please try again later."
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const renderMessage = ({ item }: { item: Message }) => {
        const isUser = item.role === 'user';
        return (
            <View style={[styles.messageWrapper, isUser ? styles.messageWrapperUser : styles.messageWrapperAi]}>
                <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble]}>
                    <Text style={[styles.messageText, isUser ? styles.userText : styles.aiText]}>
                        {item.text}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={90}
        >
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.chatContainer}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
            />

            {isLoading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#629afaff" />
                    <Text style={styles.loadingText}>Coach is typing...</Text>
                </View>
            )}


            <View style={styles.inputContainer}>
                <TextInput
                    style={[styles.input, { color: isLight ? '#000' : '#fff' }]}
                    placeholder="Ask your coach to make a workout..."
                    placeholderTextColor="#888"
                    value={inputText}
                    onChangeText={setInputText}
                    multiline
                    maxLength={500}
                />
                <Pressable
                    style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                    onPress={handleSend}
                    disabled={!inputText.trim() || isLoading}
                >
                    <Ionicons name="send" size={20} color="white" />
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}

const getStyles = (isLight: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: isLight ? '#f5f5f5' : '#000000',
    },
    chatContainer: {
        paddingTop: 50,
        padding: 15,
        paddingBottom: 20,
    },
    messageWrapper: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    messageWrapperUser: {
        justifyContent: 'flex-end',
    },
    messageWrapperAi: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 20,
    },
    userBubble: {
        backgroundColor: '#629afaff',
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: isLight ? '#e5e5ea' : '#2c2c2e',
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 22,
    },
    userText: {
        color: '#fff',
    },
    aiText: {
        color: isLight ? '#000' : '#fff',
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 10,
    },
    loadingText: {
        marginLeft: 8,
        color: '#888',
        fontSize: 14,
        fontStyle: 'italic',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        backgroundColor: isLight ? '#ffffff' : '#1c1c1e',
        borderTopWidth: 1,
        borderTopColor: isLight ? '#eeeeee' : '#333333',
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
        minHeight: 40,
        maxHeight: 100,
        backgroundColor: isLight ? '#f0f0f0' : '#2c2c2e',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingTop: 10,
        paddingBottom: 10,
        fontSize: 16,
        marginRight: 10,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#629afaff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 2,
    },
    sendButtonDisabled: {
        backgroundColor: isLight ? '#b0cffb' : '#3a5b94',
    },
});