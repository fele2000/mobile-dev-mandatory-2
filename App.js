// Temporary test screen: shows a random card with the name covered.
import { useEffect, useState } from "react";
import { Button, View } from "react-native";
import { fetchRandomCard } from "./src/services/scryfall";
import CardImage from "./src/components/CardImage";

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
      {card && <CardImage imageUri={card.imageUri} />}
      <Button title="New card" onPress={loadCard} />
    </View>
  );
}
