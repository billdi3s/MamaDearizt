import React from "react";
import { View, ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * Wraps every screen with the standard dark-mahogany background, safe area
 * insets, and comfortable horizontal padding. Saves us from stamping the
 * same 4-class combo on every screen.
 */
interface Props extends ViewProps {
  children: React.ReactNode;
  /** When true, skips the top safe-area inset (used under headers). */
  noTopInset?: boolean;
}

export const ScreenContainer: React.FC<Props> = ({
  children,
  noTopInset,
  ...rest
}) => {
  return (
    <SafeAreaView
      edges={noTopInset ? ["left", "right", "bottom"] : ["top", "left", "right", "bottom"]}
      className="flex-1 bg-mahogany-900"
    >
      <View className="flex-1" {...rest}>
        {children}
      </View>
    </SafeAreaView>
  );
};
