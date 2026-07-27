import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Connect</Text>
      <Text>A simple student hub for the University of Ghana.</Text>
      <Button title="Get Started" onPress={() => router.replace("/(drawer)/(tabs)/home")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 18, padding: 24 },
  title: { fontSize: 28, fontWeight: "700" },
});
