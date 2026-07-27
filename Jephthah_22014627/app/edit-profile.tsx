import { router } from "expo-router";
import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { useProfile } from "../components/ProfileContext";

export default function EditProfileScreen() {
  const { profile, updateProfile } = useProfile();
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [programme, setProgramme] = useState(profile.programme);

  function saveProfile() {
    updateProfile({ name, bio, programme });
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text>Bio</Text>
      <TextInput value={bio} onChangeText={setBio} style={styles.input} multiline />
      <Text>Programme</Text>
      <TextInput value={programme} onChangeText={setProgramme} style={styles.input} />
      <Button title="Save" onPress={saveProfile} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 8 },
  input: { borderWidth: 1, borderColor: "#999", borderRadius: 4, padding: 10, marginBottom: 10 },
});
