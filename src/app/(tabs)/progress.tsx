import { StyleSheet, Text, View , ScrollView } from "react-native";

export default function ProgressScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Progress</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Current weight</Text>
        <Text style={styles.value}>63 kg</Text>
      </View>
      <View style={styles.card}> 
        <Text style={styles.label}>Target weight</Text>
        <Text style={styles.value}>55 kg</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Weight change</Text>
        <Text style={styles.value}>-2 kg</Text>
        <Text style={styles.helper}>Since starting</Text>
        <Text style={styles.value}>-3.2%</Text>
      </View>
      <View style={styles.chartPlaceholder}>
        <Text style={styles.placeholderText}>
          Weight chart will go here
        </Text>
      </View>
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
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 14,
  },

  label: {
    color: "#666",
  },

  value: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 6,
  },

  helper: {
    marginTop: 5,
    color: "#888",
  },

  chartPlaceholder: {
    height: 250,
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderText: {
    color: "#999",
  },
});