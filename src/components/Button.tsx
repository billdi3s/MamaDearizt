import React from "react";
import { Pressable, Text, ActivityIndicator, View } from "react-native";

/**
 * Primary button style for the whole app.
 *
 * Two variants:
 *   - "primary"  : whiskey amber, black text. The main CTA.
 *   - "ghost"    : transparent w/ neon border. For secondary actions.
 *
 * Big target size (py-5) so tired staff can hit it behind the bar.
 */
type Variant = "primary" | "ghost" | "neon";

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  /** Optional small-caps subtitle under the label. */
  subtitle?: string;
  /** Extra className for layout tweaks from the parent. */
  className?: string;
}

const variantStyles: Record<Variant, { bg: string; text: string; border: string }> = {
  primary: {
    bg: "bg-whiskey-500 active:bg-whiskey-600",
    text: "text-mahogany-900",
    border: "border-2 border-whiskey-400",
  },
  ghost: {
    bg: "bg-transparent active:bg-mahogany-700",
    text: "text-bone",
    border: "border-2 border-bone-muted",
  },
  neon: {
    bg: "bg-neon-pink active:opacity-80",
    text: "text-mahogany-900",
    border: "border-2 border-neon-pink",
  },
};

export const Button: React.FC<Props> = ({
  label,
  onPress,
  variant = "primary",
  loading,
  disabled,
  subtitle,
  className = "",
}) => {
  const styles = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      // py-5 = large tap target. rounded-2xl = the vintage chunky-button vibe.
      className={`flex-row items-center justify-center rounded-2xl px-6 py-5 ${styles.bg} ${styles.border} ${isDisabled ? "opacity-50" : ""} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color="#1a0f0a" />
      ) : (
        <View className="items-center">
          <Text
            className={`text-xl font-bold tracking-wide ${styles.text}`}
            style={{ fontFamily: "Georgia" }}
          >
            {label}
          </Text>
          {subtitle ? (
            <Text className={`mt-1 text-base ${styles.text} opacity-80`}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      )}
    </Pressable>
  );
};
