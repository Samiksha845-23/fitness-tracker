import { StyleSheet, Text, View } from "react-native";

interface Props {
  name: string;
  consumed: number;
  target: number;
  unit: string;
}

export function MacroCard({
  name,
  consumed,
  target,
  unit,
}: Props) {
  const percentage = Math.min(
    consumed / target,
    1
  );

  return (
    <View style={styles.card}>
      <Text style={styles.name}>
        {name}
      </Text>

      <Text style={styles.value}>
        {consumed}
        <Text style={styles.target}>
          /{target}
        </Text>
        {unit}
      </Text>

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
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
  },

  name: {
    fontSize: 13,
    color: "#666",
  },

  value: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "700",
  },

  target: {
    fontSize: 13,
    color: "#888",
    fontWeight: "400",
  },

  progressBackground: {
    height: 6,
    backgroundColor: "#e5e5e5",
    borderRadius: 3,
    marginTop: 12,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    backgroundColor: "#000",
  },
});