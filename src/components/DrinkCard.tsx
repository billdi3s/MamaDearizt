import React from "react";
import { Text, View } from "react-native";
import { Drink } from "@/types";

/**
 * Drink Bible card. Four freeform fields rendered as labeled blocks so
 * bartenders can scan while prepping. No images — we're shipping text-first.
 */
interface Props {
  drink: Drink;
}

export const DrinkCard: React.FC<Props> = ({ drink }) => {
  return (
    <View className="mb-4 rounded-xl border border-mahogany-600 bg-mahogany-700 p-5">
      <Text
        className="text-2xl font-bold text-neon-amber"
        style={{ fontFamily: "Georgia" }}
      >
        {drink.name}
      </Text>
      <View className="mt-1 h-[2px] w-12 bg-neon-pink" />

      <Field label="Ingredients" value={drink.ingredients} />
      <Field label="Structure" value={drink.structure} />
      <Field label="Garnish" value={drink.garnish} />
    </View>
  );
};

/** Private sub-component for one labelled text block. */
const Field: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <View className="mt-4">
    <Text className="text-xs font-bold uppercase tracking-widest text-bone-muted">
      {label}
    </Text>
    <Text className="mt-1 text-lg leading-7 text-bone">{value}</Text>
  </View>
);
