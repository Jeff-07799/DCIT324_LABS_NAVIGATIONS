import { router, useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function EventDetailsScreen() {
  const { title, date, description } = useLocalSearchParams<{ title: string; date: string; description: string }>();
  return <View style={styles.container}><Text style={styles.title}>{title}</Text><Text>{date}</Text><Text style={styles.description}>{description}</Text><Button title="Back to Feed" onPress={() => router.back()} /></View>;
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, gap: 16 }, title: { fontSize: 24, fontWeight: "700" }, description: { lineHeight: 22 } });
