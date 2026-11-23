import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";

// Shows a card with its name bar covered.
// When "revealed" becomes true, the cover fades away.
// The cover uses percentages, so it fits the image on any screen size.
export default function CardImage({ imageUri, revealed, width }) {
  // 1 = cover fully visible, 0 = cover gone. useRef keeps the same value between renders.
  const coverOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (revealed) {
      Animated.timing(coverOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      coverOpacity.setValue(1); // New card: cover the name again right away.
    }
  }, [revealed]);

  return (
    <View style={[styles.card, { width }]}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Animated.View style={[styles.cover, { opacity: coverOpacity }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    aspectRatio: 488 / 680, // Scryfall "normal" image size. The width comes from the "width" prop.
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
