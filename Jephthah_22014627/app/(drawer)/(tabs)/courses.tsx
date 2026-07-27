import { ScrollView, StyleSheet, Text } from "react-native";

const courses = [
  ["DCIT 324", "Mobile Application Development", "3 credit hours"],
  ["DCIT 323", "Computer Networks", "3 credit hours"],
  ["DCIT 315", "Operating Systems", "3 credit hours"],
  ["DCIT 313", "Software Engineering", "3 credit hours"],
  ["UGRC 220", "Introduction to African Studies", "2 credit hours"],
];

export default function CoursesScreen() {
  return <ScrollView contentContainerStyle={styles.container}>{courses.map(([code, title, credits]) => <Text key={code} style={styles.item}><Text style={styles.code}>{code}: {title}</Text>{"\n"}{credits}</Text>)}</ScrollView>;
}

const styles = StyleSheet.create({ container: { padding: 18, gap: 16 }, item: { lineHeight: 22 }, code: { fontWeight: "700" } });
