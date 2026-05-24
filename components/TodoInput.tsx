import { View, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { createHomeStyles } from "@/assets/styles/home.style";
import { useTheme } from "@/hooks/useTheme";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const TodoInput = () => {
  const { colors } = useTheme();
  const inputStyles = createHomeStyles(colors);

  const [text, setText] = useState("");
  const addTodo = useMutation(api.todos.addTodo);

  const handleAddTodo = () => {
    if (text.trim()) {
      try {
        addTodo({ text: text.trim() });
        setText("");
      } catch (error) {
        console.error("Error adding todo:", error);
        Alert.alert("Error", "Failed to add todo. Please try again.");
      }
    }
  };

  return (
    <View style={inputStyles.inputSection}>
      <View style={inputStyles.inputWrapper}>
        <TextInput
          style={inputStyles.input}
          placeholder="Add a new todo..."
          value={text}
          onChangeText={setText}
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity
          onPress={handleAddTodo}
          activeOpacity={0.7}
          disabled={!text.trim()}
        >
          <LinearGradient
            colors={
              text.trim() ? colors.gradients.primary : colors.gradients.muted
            }
            style={[
              inputStyles.addButton,
              !text.trim() && inputStyles.addButtonDisabled,
            ]}
          >
            <Ionicons name="add" size={24} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoInput;
