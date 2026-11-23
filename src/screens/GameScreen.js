import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import useGame from "../hooks/useGame";
import CardImage from "../components/CardImage";
import GuessInput from "../components/GuessInput";

// Height reserved below the card for the text field (or the result and button).
const SPACE_BELOW_CARD = 155;

export default function GameScreen({ navigation }) {
  const { card, names, guess, lives, score, makeGuess, nextCard } = useGame();
  const { width: screenWidth } = useWindowDimensions();
  const [contentHeight, setContentHeight] = useState(0);

  // The card is as big as possible: at most 90% of the screen width, and small enough
  // that the text field still fits below it. When the keyboard opens, KeyboardAvoidingView
  // makes the content area smaller, onLayout gives us the new height, and the card shrinks.
  const cardWidth = Math.max(
    0,
    Math.min(screenWidth * 0.9, (contentHeight - SPACE_BELOW_CARD) * (488 / 680))
  );
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <View style={styles.header}>
        <Text style={styles.headerText}>{"♥".repeat(lives)}</Text>
        <Text style={styles.headerText}>Score: {score}</Text>
      </View>

      <View
        style={styles.content}
        onLayout={(e) => setContentHeight(e.nativeEvent.layout.height)}
      >
        {card ? (
          <CardImage imageUri={card.imageUri} revealed={guess !== null} width={cardWidth} />
        ) : (
          <ActivityIndicator size="large" />
        )}

        {card && guess === null && <GuessInput names={names} onGuess={makeGuess} />}

        {guess !== null && (
          <>
            <Text style={styles.result}>
              {guess === card.name ? "Correct!" : `Wrong! It was ${card.name}`}
            </Text>
            {lives > 0 ? (
              <Button title="Next card" onPress={nextCard} />
            ) : (
              <Button title="See score" onPress={() => navigation.replace("GameOver", { score })} />
            )}
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  header: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  content: {
    flex: 1, // takes all the space below the header
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  headerText: {
    fontSize: 18,
    color: "red",
  },
  result: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
