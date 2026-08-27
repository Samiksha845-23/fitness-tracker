import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="food/add"
        options={{
          title: "Add Food",
          presentation: "modal",
        }}
      />

      <Stack.Screen
        name="food/confirm"
        options={{
          title: "Confirm Food",
        }}
      />

      <Stack.Screen
        name="onboarding"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}