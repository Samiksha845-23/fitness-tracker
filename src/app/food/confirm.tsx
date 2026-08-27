import { StyleSheet, Text, View } from "react-native";

export default function ConfirmFoodScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirm Food</Text>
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