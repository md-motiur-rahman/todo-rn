import { View, Text } from "react-native";
import React from "react";
import { useTheme } from "@/hooks/useTheme";
import { createSettingsStyles } from "@/assets/styles/settings.style";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const ProgressStats = () => {
  const { colors } = useTheme();
  const createProgressStatsStyles = createSettingsStyles(colors);
  const todos = useQuery(api.todos.getTodos);
  const totalTodos = todos?.length || 0;
  const completedTodos = todos?.filter((todo) => todo.isCompleted).length || 0;
  const activeTodos = totalTodos - completedTodos;

  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={createProgressStatsStyles.section}
    >
      <Text style={createProgressStatsStyles.sectionTitle}>Progress Stats</Text>
        <View style={createProgressStatsStyles.statsContainer}>
                <LinearGradient
        colors={colors.gradients.background}
        style={[
          createProgressStatsStyles.statCard,
          { borderLeftColor: colors.primary },
        ]}
      >
        <View style={createProgressStatsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.primary} style={createProgressStatsStyles.statIcon}>
                <Ionicons name="list" size={20} color="#fff" />
            </LinearGradient>
        </View>
        <View style={createProgressStatsStyles.statInfo}>
            <Text style={createProgressStatsStyles.statNumber}>{totalTodos}</Text>
            <Text style={createProgressStatsStyles.statLabel}>{totalTodos > 0 ? "Total Tasks" : "Total Task"}</Text>
        </View>
      </LinearGradient>
          <LinearGradient
        colors={colors.gradients.background}
        style={[
          createProgressStatsStyles.statCard,
          { borderLeftColor: colors.success },
        ]}
      >
        <View style={createProgressStatsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.success} style={createProgressStatsStyles.statIcon}>
                <Ionicons name="checkmark" size={20} color="#fff" />
            </LinearGradient>
        </View>
        <View style={createProgressStatsStyles.statInfo}>
            <Text style={createProgressStatsStyles.statNumber}>{completedTodos}</Text>
            <Text style={createProgressStatsStyles.statLabel}>Completed</Text>
        </View>
      </LinearGradient>
          <LinearGradient
        colors={colors.gradients.background}
        style={[
          createProgressStatsStyles.statCard,
          { borderLeftColor: colors.warning },
        ]}
      >
        <View style={createProgressStatsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.warning} style={createProgressStatsStyles.statIcon}>
                <Ionicons name="time" size={20} color="#fff" />
            </LinearGradient>
        </View>
        <View style={createProgressStatsStyles.statInfo}>
            <Text style={createProgressStatsStyles.statNumber}>{activeTodos}</Text>
            <Text style={createProgressStatsStyles.statLabel}>Active</Text>
        </View>
      </LinearGradient>
        </View>
      
    </LinearGradient>
  );
};

export default ProgressStats;
