import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
    const {colors} = useTheme();
  return (
    <Tabs screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle:{
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            height: 90,
            paddingBottom: 10,
            paddingTop: 10,
        },
        tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
        }

      }}>
      <Tabs.Screen
        name="index"
        options={{ title: "Todos", headerShown: false, tabBarIcon: ({ color , size}) => (
            <Ionicons name="flash-outline" size={size} color={color} />
        ) }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Settings", headerShown: false, tabBarIcon: ({ color , size}) => (
            <Ionicons name="settings" size={size} color={color} />
        ) }}
      />
    </Tabs>
  );
}
