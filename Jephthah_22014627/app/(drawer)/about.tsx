import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return <View style={styles.container}><Text style={styles.title}>Campus Connect</Text><Text>Your campus information and student-life companion.</Text><Text>Jephthah</Text><Text>Student ID: 22014627</Text></View>;
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, gap: 12 }, title: { fontSize: 24, fontWeight: "700" } });
