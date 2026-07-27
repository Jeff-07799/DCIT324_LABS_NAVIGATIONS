import { ScrollView, StyleSheet, Text } from "react-native";

const faqs = [
  ["How do I edit my profile?", "Open the Profile tab and select Edit Profile."],
  ["Where can I find course information?", "Your enrolled courses appear in the Courses tab."],
  ["How do I view an event?", "Tap any event in the Home feed to see its details."],
];

export default function HelpScreen() {
  return <ScrollView contentContainerStyle={styles.container}>{faqs.map(([question, answer]) => <Text key={question} style={styles.item}><Text style={styles.question}>{question}</Text>{"\n"}{answer}</Text>)}</ScrollView>;
}

const styles = StyleSheet.create({ container: { padding: 18, gap: 20 }, item: { lineHeight: 22 }, question: { fontWeight: "700" } });
