import { UserContext } from "@/context/UserContext";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { USERS } from "../data/users";

export default function LoginScreen() {
  const ctx = useContext(UserContext);
  if (ctx == null) {
    console.log("No user context!");
    return null;
  }
  const { setUser } = ctx;

  const [nameInput, setNameInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const availableUsers = USERS.map((u) => u.name).join(", ");

  function handleLogin() {
    setError(null);

    const normalized = nameInput.trim().toLowerCase();

    if (!normalized) {
      setError("Enter a name.");
      return;
    }

    const found = USERS.find((u) => u.name.toLowerCase() === normalized);

    if (!found) {
      setError(`User not found. Try: ${availableUsers}.`);
      return;
    }

    setUser(found);
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Type your name</Text>
        <TextInput
          value={nameInput}
          onChangeText={setNameInput}
          placeholder="John"
          autoCorrect={false}
          style={styles.input}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.hintTitle}>Available users</Text>
        <Text style={styles.hint}>{availableUsers}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 12 },
  card: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  label: { fontSize: 14, opacity: 0.75 },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  buttonText: { fontSize: 16, fontWeight: "700" },
  error: { color: "#B00020", fontSize: 13, fontWeight: "600" },
  hintTitle: { fontSize: 12, opacity: 0.7, marginTop: 8 },
  hint: { fontSize: 14, fontWeight: "600" },
});
