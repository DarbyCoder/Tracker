import { Ionicons } from '@expo/vector-icons'; // Optional: for a visual cue
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle, } from 'react-native';

interface EditableTextProps {
    value: string;
    onSave: (newValue: string) => void;
    textStyle?: TextStyle;
    containerStyle?: ViewStyle;
    placeholder?: string;
    isLight?: boolean;
}

export default function EditableText({
    value,
    onSave,
    textStyle,
    containerStyle,
    placeholder = "Edit me...",
    isLight = true,
}: EditableTextProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState("");
    const inputRef = useRef<TextInput>(null);

    // Sync internal state if the parent updates the value
    useEffect(() => {
        setTempValue(value);
    }, [value]);

    // Auto-focus the input when entering edit mode
    useEffect(() => {
        if (isEditing && inputRef.current) {
            // Short timeout guarantees the component is rendered before focus
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isEditing]);



    const handleFinishEditing = () => {
        setIsEditing(false);
        // Only save if the text actually changed and isn't just whitespace
        if (tempValue.trim() !== "" && tempValue !== value) {
            onSave(tempValue);
        } else {
            setTempValue(value); // Revert if empty or unchanged
        }
    };

    // Dynamic Colors
    const textColor = textStyle?.color || (isLight ? '#006aff' : '#000000');
    const inputBg = !isLight ? '#f0f0f0' : '#333';

    if (isEditing) {
        return (
            <View style={[styles.container, containerStyle]}>
                <TextInput
                    ref={inputRef}
                    value={tempValue}
                    onChangeText={setTempValue}
                    onBlur={handleFinishEditing}        // Save when clicking away
                    onSubmitEditing={handleFinishEditing} // Save when hitting Enter
                    placeholder={placeholder}
                    placeholderTextColor="#888"
                    style={[
                        styles.input,
                        {
                            color: textColor,
                            backgroundColor: inputBg,
                        },
                        textStyle // Inherit font size/weight so it doesn't "jump" size
                    ]}
                    returnKeyType="done"
                    keyboardType="numeric"
                />
            </View>
        );
    }

    return (
        <Pressable
            onPress={() => setIsEditing(true)}
            style={[styles.container, containerStyle, styles.row]}
        >
            <Text style={[textStyle, { color: textColor }]} numberOfLines={1}>
                {value ? value : placeholder}
            </Text>
            {value ? <View></View> :
                <Ionicons
                    name="pencil"
                    size={12}
                    color={isLight ? "#aaa" : "#1f1e1e"}
                    style={{ marginLeft: 6 }}
                />}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        minWidth: 50,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        paddingVertical: 2,
        paddingHorizontal: 6,
        borderWidth: 1,
        borderRadius: 6,
        minWidth: 80,
    }
});