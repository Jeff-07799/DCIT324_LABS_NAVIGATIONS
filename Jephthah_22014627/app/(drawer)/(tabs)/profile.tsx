import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
import { useProfile } from "../../../components/ProfileContext";

export default function ProfileScreen() {
  const { profile } = useProfile();
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{profile.name}</Text>
      <Text>Index Number: {profile.indexNumber}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <Text>Bio: {profile.bio}</Text>
      <Button title="Edit Profile" onPress={() => router.push("/edit-profile")} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, gap: 14 }, name: { fontSize: 24, fontWeight: "700" } });
