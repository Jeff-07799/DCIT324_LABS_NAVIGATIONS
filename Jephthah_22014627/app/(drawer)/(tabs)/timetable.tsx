import { ScrollView, StyleSheet, Text } from "react-native";

const classes = [
  ["Monday", "8:00–10:00", "DCIT 324", "F.2"],
  ["Monday", "12:00–14:00", "DCIT 323", "JQB"],
  ["Tuesday", "10:00–12:00", "DCIT 315", "F.1"],
  ["Wednesday", "14:00–16:00", "DCIT 313", "N. Block"],
  ["Thursday", "9:00–11:00", "UGRC 220", "Great Hall"],
];

export default function TimetableScreen() {
  return <ScrollView contentContainerStyle={styles.container}>{classes.map(([day, time, course, venue], index) => <Text key={`${day}-${course}-${index}`} style={styles.item}><Text style={styles.day}>{day}, {time}</Text>{"\n"}{course} — {venue}</Text>)}</ScrollView>;
}

const styles = StyleSheet.create({ container: { padding: 18, gap: 16 }, item: { lineHeight: 22 }, day: { fontWeight: "700" } });
