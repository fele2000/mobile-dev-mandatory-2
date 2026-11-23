import { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onUserChanged } from "../services/auth";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import GameScreen from "../screens/GameScreen";
import GameOverScreen from "../screens/GameOverScreen";
import HighscoreScreen from "../screens/HighscoreScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [user, setUser] = useState(undefined); // undefined = still checking if someone is logged in

  // Listen for login/logout. The returned function stops listening when the component is removed.
  useEffect(() => {
    return onUserChanged(setUser);
  }, []);

  if (user === undefined) {
    return null;
  }

  // Logged in: the game screens. Logged out: only the login screen.
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Game" component={GameScreen} />
            <Stack.Screen name="GameOver" component={GameOverScreen} options={{ title: "Game over" }} />
            <Stack.Screen name="Highscores" component={HighscoreScreen} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
