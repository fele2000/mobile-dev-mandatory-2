import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";

// Card with a covered name. The cover fades away when "revealed" is true.
export default function CardImage({ imageUri, revealed, width }) {
  // 1 = covered, 0 = revealed
  const coverOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (revealed) {
      Animated.timing(coverOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      coverOpacity.setValue(1); // New card: cover again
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
    aspectRatio: 488 / 680, // Scryfall image size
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
