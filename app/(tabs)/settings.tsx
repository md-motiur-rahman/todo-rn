import { createSettingsStyles } from "@/assets/styles/settings.style";
import DangerZone from "@/components/DangerZone";
import ProgressStats from "@/components/ProgressStats";
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { View, Text, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const { colors, toggleDarkMode, isDarkMode } = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={settingsStyles.container}
    >
      <SafeAreaView style={settingsStyles.safeArea}>
        <View style={settingsStyles.header}>
          <View style={settingsStyles.titleContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={settingsStyles.iconContainer}
            >
              <Ionicons name="settings" size={28} color="#fff" />
            </LinearGradient>
            <Text style={settingsStyles.title}>Settings</Text>
          </View>
        </View>
        <ScrollView
          style={settingsStyles.scrollView}
          contentContainerStyle={settingsStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />
          <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}
          >
            <Text style={settingsStyles.sectionTitle}>Appearance</Text>
            <View style={settingsStyles.settingItem}>
              <View style={settingsStyles.settingLeft}>
                <LinearGradient
                  colors={colors.gradients.primary}
                  style={settingsStyles.settingIcon}
                >
                  {isDarkMode ? (
                    <Ionicons name="moon" size={20} color="#fff" />
                  ) : (
                    <Ionicons name="sunny" size={20} color="#fff" />
                  )}
                </LinearGradient>
                <Text style={settingsStyles.settingText}>
                  {isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDarkMode ? colors.success : colors.primary}
                ios_backgroundColor={colors.border}
              />
            </View>
          </LinearGradient>
          <DangerZone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Settings;
