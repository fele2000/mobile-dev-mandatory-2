// Temporary test screen: guess the covered name of a random commander.
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";
import { fetchAllNames, fetchRandomCard } from "./src/services/scryfall";
import CardImage from "./src/components/CardImage";
import GuessInput from "./src/components/GuessInput";

export default function App() {
  const [card, setCard] = useState(null);
  const [names, setNames] = useState([]);
  const [guess, setGuess] = useState(null);

  async function loadCard() {
    setGuess(null);
    setCard(await fetchRandomCard());
  }

  async function loadNames() {
    setNames(await fetchAllNames());
  }

  useEffect(() => {
    loadCard();
    loadNames();
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
      {card && <CardImage imageUri={card.imageUri} revealed={guess !== null} />}

      {guess === null ? (
        <GuessInput names={names} onGuess={setGuess} />
      ) : (
        <>
          <Text>{guess === card.name ? "Correct!" : `Wrong! It was ${card.name}`}</Text>
          <Button title="Next card" onPress={loadCard} />
        </>
      )}
    </View>
  );
}
