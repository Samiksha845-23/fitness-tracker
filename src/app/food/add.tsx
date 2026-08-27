import { StyleSheet, Text, View } from "react-native";

export default function AddFoodScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Food</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },
});