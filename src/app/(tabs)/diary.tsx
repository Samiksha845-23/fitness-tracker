import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { MealCard } from "@/components/MealCard";

export default function DiaryScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.date}>
        Today
      </Text>

      <Text style={styles.subtitle}>
        August 27, 2026
      </Text>

      <MealCard
        meal="Breakfast"
        calories={420}
        foods={[
          "3 idlis",
          "2 boiled eggs",
          "1 cup sambar",
        ]}
      />

      <MealCard
        meal="Lunch"
        calories={650}
        foods={[
          "2 rotis",
          "1 bowl dal",
          "100g paneer",
        ]}
      />

      <MealCard
        meal="Snacks"
        calories={180}
        foods={[
          "1 banana",
          "Coffee",
        ]}
      />

      <MealCard
        meal="Dinner"
        calories={0}
        foods={[]}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#f7f7f7",
  },

  date: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    marginBottom: 20,
    color: "#666",
  },
});