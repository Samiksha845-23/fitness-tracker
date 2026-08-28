import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

export default function ConfirmFoodScreen() {
  const { text } = useLocalSearchParams<{
    text: string;
  }>();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>
        Confirm your food
      </Text>

      <Text style={styles.originalText}>
        "{text}"
      </Text>

      <View style={styles.card}>
        <Text style={styles.meal}>
          Breakfast
        </Text>

        <Text style={styles.food}>
          3 × Idli
        </Text>

        <Text style={styles.food}>
          2 × Boiled egg
        </Text>

        <Text style={styles.food}>
          1 × Sambar
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>
          Confirm
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f7f7f7",
    flexGrow: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  originalText: {
    marginTop: 12,
    color: "#666",
    lineHeight: 21,
  },

  card: {
    marginTop: 24,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
  },

  meal: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },

  food: {
    fontSize: 16,
    marginTop: 10,
  },

  button: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#000",
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});