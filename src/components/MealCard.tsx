import {
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Props {
  meal: string;
  calories: number;
  foods: string[];
}

export function MealCard({
  meal,
  calories,
  foods,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.meal}>
          {meal}
        </Text>

        <Text style={styles.calories}>
          {calories} kcal
        </Text>
      </View>

      {foods.length === 0 ? (
        <Text style={styles.empty}>
          Nothing logged yet
        </Text>
      ) : (
        foods.map((food, index) => (
          <Text
            key={index}
            style={styles.food}
          >
            • {food}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  meal: {
    fontSize: 18,
    fontWeight: "700",
  },

  calories: {
    color: "#666",
  },

  food: {
    fontSize: 15,
    marginTop: 7,
    color: "#444",
  },

  empty: {
    color: "#999",
  },
});