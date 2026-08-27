import { StyleSheet, Text, View } from "react-native";

interface Props {
  consumed: number;
  target: number;
}

export function CalorieCard({
  consumed,
  target,
}: Props) {
  const percentage = Math.min(
    consumed / target,
    1
  );

  const remaining = Math.max(
    target - consumed,
    0
  );

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Today's calories
      </Text>

      <View style={styles.calorieRow}>
        <Text style={styles.consumed}>
          {consumed}
        </Text>

        <Text style={styles.target}>
          / {target} kcal
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${percentage * 100}%`,
            },
          ]}
        />
      </View>

      <Text style={styles.remaining}>
        {remaining} kcal remaining
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,
  },

  title: {
    fontSize: 15,
    color: "#666",
  },

  calorieRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 8,
  },

  consumed: {
    fontSize: 38,
    fontWeight: "700",
  },

  target: {
    fontSize: 16,
    color: "#666",
    marginLeft: 5,
  },

  progressBackground: {
    height: 10,
    backgroundColor: "#e5e5e5",
    borderRadius: 5,
    marginTop: 16,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    backgroundColor: "#000",
    borderRadius: 5,
  },

  remaining: {
    marginTop: 10,
    color: "#666",
  },
});