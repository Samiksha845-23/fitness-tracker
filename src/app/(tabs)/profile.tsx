import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ProfileScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>
        Your profile
      </Text>

      <ProfileRow
        label="Age"
        value="28 years"
      />

      <ProfileRow
        label="Height"
        value="165 cm"
      />

      <ProfileRow
        label="Weight"
        value="65 kg"
      />

      <ProfileRow
        label="Activity"
        value="Moderately active"
      />

      <ProfileRow
        label="Goal"
        value="Lose weight"
      />

      <ProfileRow
        label="Target weight"
        value="60 kg"
      />
    </ScrollView>
  );
}

function ProfileRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>
    </View>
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

  row: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  label: {
    color: "#666",
  },

  value: {
    fontWeight: "600",
  },
});