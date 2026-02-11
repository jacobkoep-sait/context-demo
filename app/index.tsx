import { UserContext } from "@/context/UserContext";
import { Redirect } from "expo-router";
import { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const ctx = useContext(UserContext);
  if (ctx == null) {
    console.log("No user context!");
    return null;
  }
  const { user, setUser } = ctx;

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Welcome</Text>
        <Text style={styles.value}>{user.name}</Text>

        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>{user.role}</Text>

        <Text style={styles.label}>User ID</Text>
        <Text style={styles.value}>{user.id}</Text>
      </View>

      <Pressable style={styles.button} onPress={() => setUser(null)}>
        <Text style={styles.buttonText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 14, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700" },
  card: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  label: { fontSize: 12, opacity: 0.7, marginTop: 10 },
  value: { fontSize: 16, fontWeight: "600" },
  button: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  buttonText: { fontSize: 16, fontWeight: "700" },
});
