import { ScrollView, StyleSheet, Text } from "react-native";

const announcements = [
  ["Course registration opens", "July 28, 2026", "Registration for the next semester is now open."],
  ["Library extended hours", "July 25, 2026", "Balme Library will remain open until 10 PM this week."],
  ["Career fair", "July 22, 2026", "Meet employers at the Great Hall on Friday."],
  ["Student portal maintenance", "July 20, 2026", "The portal will be unavailable from 1 AM to 3 AM."],
  ["Campus clean-up", "July 18, 2026", "Join your hall representatives this Saturday morning."],
];

export default function AnnouncementsScreen() {
  return <ScrollView contentContainerStyle={styles.container}>{announcements.map(([title, date, body]) => <Text key={title} style={styles.item}><Text style={styles.title}>{title}</Text>{"\n"}{date}{"\n"}{body}</Text>)}</ScrollView>;
}

const styles = StyleSheet.create({ container: { padding: 18, gap: 16 }, item: { lineHeight: 22 }, title: { fontWeight: "700" } });
