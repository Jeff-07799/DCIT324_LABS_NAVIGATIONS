import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

const events = [
  ["orientation", "Freshers' orientation", "July 29, 2026", "An introduction to academic life, campus services, and student groups."],
  ["hackathon", "Campus hackathon", "August 2, 2026", "Build a useful student-focused project with your team."],
  ["wellness", "Wellness week", "August 5, 2026", "Free health screenings and wellbeing activities across campus."],
  ["debate", "Inter-hall debate", "August 8, 2026", "Support your hall at the annual inter-hall debate competition."],
  ["sports", "UG sports festival", "August 12, 2026", "A week of friendly sporting competitions for all students."],
];

export default function FeedScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {events.map(([id, title, date, description]) => (
        <Pressable key={id} style={styles.item} onPress={() => router.push({ pathname: "/(drawer)/(tabs)/home/[id]", params: { id, title, date, description } })}>
          <Text style={styles.title}>{title}</Text><Text>{date}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { padding: 18, gap: 14 }, item: { borderWidth: 1, borderColor: "#bbb", borderRadius: 5, padding: 14, gap: 4 }, title: { fontWeight: "700", fontSize: 16 } });
