import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { deleteMyScore, getHighscores, getMyUserId } from "../services/highscores";

export default function HighscoreScreen() {
  const [highscores, setHighscores] = useState([]);

  async function loadHighscores() {
    setHighscores(await getHighscores());
  }

  async function handleDelete() {
    await deleteMyScore();
    loadHighscores();
  }

  useEffect(() => {
    loadHighscores();
  }, []);

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={highscores}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text>No scores yet.</Text>}
      renderItem={({ item, index }) => (
        <View style={styles.row}>
          <Text style={styles.text}>
            {index + 1}. {item.name}
          </Text>
          <Text style={styles.text}>{item.score}</Text>
          {/* Only your own score can be deleted. */}
          {item.id === getMyUserId() && <Button title="Delete" onPress={handleDelete} />}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  text: {
    fontSize: 18,
  },
});
