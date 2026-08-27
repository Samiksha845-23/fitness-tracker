import { ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import {CalorieCard} from "@/components/CalorieCard";
import { MacroCard } from "@/components/MacroCard";

export default function HomeScreen() {
  const caloriesConsumed = 1450;
  const calorieTarget = 2100;

  const protein = 72;
  const proteinTarget = 110;

  const carbs = 165;
  const carbsTarget = 250;

  const fat = 48;
  const fatTarget = 70;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Good morning 👋
        </Text>

        <Text style={styles.subtitle}>
          Here's your nutrition for today.
        </Text>
      </View>

      <CalorieCard
        consumed={caloriesConsumed}
        target={calorieTarget}
      />

      <View style={styles.macroGrid}>
        <MacroCard
          name="Protein"
          consumed={protein}
          target={proteinTarget}
          unit="g"
        />

        <MacroCard
          name="Carbs"
          consumed={carbs}
          target={carbsTarget}
          unit="g"
        />

        <MacroCard
          name="Fat"
          consumed={fat}
          target={fatTarget}
          unit="g"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Track your food
        </Text>

        <Text style={styles.description}>
          Tell us what you ate and we'll calculate
          your nutrition.
        </Text>

        <View
          style={styles.addFoodButton}
          onTouchEnd={() => router.push("/food/add")}
        >
          <Text style={styles.addFoodText}>
            + Add food
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#f7f7f7",
  },

  header: {
    marginBottom: 24,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#666",
  },

  macroGrid: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },

  section: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  description: {
    marginTop: 8,
    color: "#666",
    lineHeight: 21,
  },

  addFoodButton: {
    marginTop: 18,
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  addFoodText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});