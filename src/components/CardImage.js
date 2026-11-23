import { Image, StyleSheet, View } from "react-native";

// Shows a card with its name bar covered.
// The cover uses percentages, so it fits the image on any screen size.
export default function CardImage({ imageUri }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <View style={styles.cover} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "85%",
    aspectRatio: 488 / 680, // Scryfall "normal" image size
  },
  image: {
    width: "100%",
    height: "100%",
  },
  cover: {
    position: "absolute",
    top: "4.5%",
    height: "6.5%",
    left: "5.5%",
    right: "5.5%",
    backgroundColor: "#333",
    borderRadius: 6,
  },
});
