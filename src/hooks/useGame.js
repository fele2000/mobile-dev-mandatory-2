// Game logic: lives, score, card and guess
import { useEffect, useState } from "react";
import { fetchAllNames, fetchRandomCard } from "../services/scryfall";

const START_LIVES = 5;

export default function useGame() {
  const [card, setCard] = useState(null);
  const [names, setNames] = useState([]);
  const [guess, setGuess] = useState(null); // null = not guessed yet
  const [lives, setLives] = useState(START_LIVES);
  const [score, setScore] = useState(0);

  async function nextCard() {
    setGuess(null);
    setCard(null); // Shows the loading spinner
    setCard(await fetchRandomCard());
  }

  function makeGuess(name) {
    setGuess(name);
    if (name === card.name) {
      setScore(score + 1);
    } else {
      setLives(lives - 1);
    }
  }

  // Start the game
  useEffect(() => {
    nextCard();
    fetchAllNames().then(setNames);
  }, []);

  return { card, names, guess, lives, score, makeGuess, nextCard };
}
