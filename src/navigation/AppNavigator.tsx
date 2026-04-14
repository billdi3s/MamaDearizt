import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "@/screens/LoginScreen";
import { TabNavigator } from "./TabNavigator";
import { useAuth } from "@/context/AuthContext";

const Stack = createNativeStackNavigator();

/**
 * Top-level nav: swap between Login and the main tabbed app depending on
 * whether a mock user is signed in. Using a stack navigator here so we
 * get the transition + keeps room to push detail screens later.
 */
export const AppNavigator: React.FC = () => {
  const { user } = useAuth();

  // Tweak the dark theme so the nav container matches our mahogany background.
  const theme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: "#120806",
      card: "#120806",
      border: "#3a251a",
      primary: "#ff3ea5",
      text: "#f5ecd7",
    },
  };

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={TabNavigator} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
