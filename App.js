// Temporary test screen: shows a random card from Scryfall.
import { useEffect, useState } from "react";
import { Button, Image, Text, View } from "react-native";
import { fetchRandomCard } from "./src/services/scryfall";

export default function App() {
  const [card, setCard] = useState(null);

  async function loadCard() {
    setCard(await fetchRandomCard());
  }

  useEffect(() => {
    loadCard();
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
      {card && (
        <>
          <Image source={{ uri: card.imageUri }} style={{ width: "85%", aspectRatio: 488 / 680 }} />
          <Text>{card.name}</Text>
        </>
      )}
      <Button title="New card" onPress={loadCard} />
    </View>
  );
}
