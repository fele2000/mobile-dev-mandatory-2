import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { saveScore } from "../services/highscores";

export default function GameOverScreen({ navigation, route }) {
  const { score } = route.params;
  const [saved, setSaved] = useState(false);

  // Save the score once, when the screen opens.
  useEffect(() => {
    saveScore(score).then(() => setSaved(true));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Game over</Text>
      <Text style={styles.score}>Score: {score}</Text>
      <Text>{saved ? "Score saved" : "Saving score..."}</Text>
      <Button title="Play again" onPress={() => navigation.replace("Game")} />
      <Button title="Highscores" onPress={() => navigation.replace("Highscores")} />
      <Button title="Home" onPress={() => navigation.popToTop()} />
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
  score: {
    fontSize: 22,
    textAlign: "center",
  },
});
