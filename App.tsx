import "./global.css"; // MUST be first — boots NativeWind styles.
import React from "react";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "@/context/AuthContext";
import { DrinksProvider } from "@/context/DrinksContext";
import { ScheduleProvider } from "@/context/ScheduleContext";
import { AppNavigator } from "@/navigation/AppNavigator";

/**
 * App root.
 *
 * Provider stack (outer → inner):
 *   GestureHandlerRoot → SafeArea → Auth → Schedule → Drinks → Navigator
 *
 * Auth is outermost among app-state providers because nav decisions rely on
 * the logged-in user. Everything else is flat / independent.
 */
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <ScheduleProvider>
            <DrinksProvider>
              <AppNavigator />
              {/* Dark status bar content on the dark mahogany bg. */}
              <StatusBar style="light" />
            </DrinksProvider>
          </ScheduleProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
