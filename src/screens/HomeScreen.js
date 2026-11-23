import { Button, StyleSheet, Text, View } from "react-native";
import { logout } from "../services/auth";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Guess the Commander</Text>
      <Text style={styles.text}>Guess the covered name. You have 5 lives.</Text>
      <Button title="Play" onPress={() => navigation.navigate("Game")} />
      <Button title="Highscores" onPress={() => navigation.navigate("Highscores")} />
      <Button title="Log out" onPress={logout} />
    </View>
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
  },
  text: {
    textAlign: "center",
    marginBottom: 12,
  },
});
