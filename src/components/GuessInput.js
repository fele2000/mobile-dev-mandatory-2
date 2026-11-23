import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

// Text field with a list of suggested names above it (so the keyboard doesn't hide it).
// Tapping a suggestion makes the guess.
export default function GuessInput({ names, onGuess }) {
  const [text, setText] = useState("");

  // Only show names that start with what the player has typed.
  const suggestions =
    text.length > 0
      ? names.filter((name) => name.toLowerCase().startsWith(text.toLowerCase()))
      : [];

  function choose(name) {
    setText("");
    onGuess(name);
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Type a commander name..."
        autoCorrect={false}
      />
      <FlatList
        style={styles.list}
        data={suggestions}
        inverted // first suggestion at the bottom, closest to the text field
        keyExtractor={(name) => name}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable onPress={() => choose(item)}>
            <Text style={styles.suggestion}>{item}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "85%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  list: {
    // Placed right above the text field, on top of the card, without moving the layout.
    position: "absolute",
    bottom: "100%",
    left: 0,
    right: 0,
    maxHeight: 200,
    backgroundColor: "#fff",
  },
  suggestion: {
    padding: 10,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
});
