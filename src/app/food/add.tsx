import { StyleSheet, Text, View , TextInput , Pressable} from "react-native";
import { router } from "expo-router";
import { useState } from "react";


export default function AddFoodScreen() {
  const [text, setText] = useState("");
  function analyzeFood() {
   router.push({
    pathname: "/food/confirm",
    params: {text},
   });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        What did you eat?
      </Text>

      <Text style={styles.subtitle}>
        Tell us naturally. For example:
        "I had 3 idlis and 2 eggs for breakfast."
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="I had..."
        multiline
        textAlignVertical="top"
        style={styles.input}
      />

      <Pressable
        style={styles.button}
        onPress={analyzeFood}
        disabled={!text.trim()}
      >
        <Text style={styles.buttonText}>
          Analyze food
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f7f7f7",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 10,
    color: "#666",
    lineHeight: 21,
  },

  input: {
    marginTop: 24,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    minHeight: 180,
    fontSize: 16,
  },

  button: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#000",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});