import React, { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

/**
 * Minimal controlled toast. Parent owns the "visible" state and clears it
 * on a timer — we just fade in/out smoothly. Used for the "Sync to Calendar"
 * confirmation per the MVP spec.
 */
interface Props {
  visible: boolean;
  message: string;
}

export const Toast: React.FC<Props> = ({ visible, message }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);

  // pointerEvents="none" so the toast never blocks taps underneath.
  return (
    <Animated.View
      pointerEvents="none"
      style={{ opacity }}
      className="absolute left-0 right-0 bottom-8 items-center px-6"
    >
      <View className="rounded-2xl bg-neon-pink px-6 py-4 shadow-lg">
        <Text
          className="text-lg font-bold text-mahogany-900"
          style={{ fontFamily: "Georgia" }}
        >
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};
