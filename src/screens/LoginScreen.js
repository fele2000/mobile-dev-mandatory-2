import { useState } from "react";
import { Button, KeyboardAvoidingView, StyleSheet, Text, TextInput } from "react-native";
import { login, register } from "../services/auth";

// Log in, or create an account. When it works, the navigator shows the Home screen by itself.
export default function LoginScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  async function handleLogin() {
    try {
      await login(email, password);
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleRegister() {
    try {
      await register(name, email, password);
    } catch (e) {
      setError(e.message);
    }
  }

  // KeyboardAvoidingView pushes the content up when the keyboard opens.
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <Text style={styles.title}>Guess the Commander</Text>
      <TextInput
        style={styles.input}
        placeholder="Name (only for new accounts)"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password (at least 6 characters)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button title="Log in" onPress={handleLogin} />
      <Button title="Create account" onPress={handleRegister} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  error: {
    color: "red",
  },
});
