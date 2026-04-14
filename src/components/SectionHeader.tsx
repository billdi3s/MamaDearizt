import React from "react";
import { Text, View } from "react-native";

/**
 * A chunky serif header with a neon underline, used above day groups,
 * drink lists, and form sections. Matches the marquee vibe.
 */
interface Props {
  title: string;
  subtitle?: string;
  /** Tailwind color class for the underline. Defaults to neon pink. */
  accent?: string;
}

export const SectionHeader: React.FC<Props> = ({
  title,
  subtitle,
  accent = "bg-neon-pink",
}) => {
  return (
    <View className="mb-3 mt-2">
      <Text
        className="text-3xl font-bold text-bone"
        style={{ fontFamily: "Georgia" }}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text className="mt-1 text-base text-bone-muted">{subtitle}</Text>
      ) : null}
      <View className={`mt-2 h-1 w-16 rounded-full ${accent}`} />
    </View>
  );
};
