import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { DrinkCard } from "@/components/DrinkCard";
import { Button } from "@/components/Button";
import { useDrinks } from "@/context/DrinksContext";
import { useAuth } from "@/context/AuthContext";
import { can } from "@/utils/permissions";

/**
 * The Drink Bible.
 *
 * - Search bar at the top (case-insensitive).
 * - List of recipe cards (freeform fields).
 * - "Add New Drink" form expands inline for Admins + Managers.
 */
export const DrinksScreen: React.FC = () => {
  const { drinks, addDrink } = useDrinks();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Form fields — the four freeform inputs per the spec.
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [structure, setStructure] = useState("");
  const [garnish, setGarnish] = useState("");

  /** Simple substring match across name + ingredients. */
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return drinks;
    return drinks.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.ingredients.toLowerCase().includes(q),
    );
  }, [drinks, query]);

  const canAdd = user ? can.addDrinks(user.role) : false;

  const resetForm = () => {
    setName("");
    setIngredients("");
    setStructure("");
    setGarnish("");
  };

  const handleSave = () => {
    // Require at least a name — everything else is optional / freeform.
    if (!name.trim()) return;
    addDrink({
      name: name.trim(),
      ingredients: ingredients.trim(),
      structure: structure.trim(),
      garnish: garnish.trim(),
    });
    resetForm();
    setShowForm(false);
  };

  return (
    <ScreenContainer>
      {/* KeyboardAvoidingView so the multi-line inputs don't disappear on iOS. */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 64 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text
            className="text-4xl font-bold text-bone"
            style={{ fontFamily: "Georgia" }}
          >
            Drink Bible
          </Text>
          <Text className="mt-1 text-lg text-bone-muted">
            The house recipes. Write 'em how you'd say 'em.
          </Text>

          {/* Search input. Big & obvious. */}
          <View className="mt-5 rounded-2xl border-2 border-mahogany-600 bg-mahogany-700 px-5 py-4">
            <Text className="text-xs font-bold uppercase tracking-widest text-bone-muted">
              Search
            </Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Paper Plane, lime, mezcal…"
              placeholderTextColor="#8c826d"
              className="mt-1 text-xl text-bone"
              // Larger input — easier to hit, easier to read.
              style={{ minHeight: 32 }}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>

          {/* Add-New-Drink CTA — only visible to roles with permission. */}
          {canAdd ? (
            <View className="mt-4">
              <Button
                label={showForm ? "Close Form" : "+ Add New Drink"}
                onPress={() => setShowForm((s) => !s)}
                variant={showForm ? "ghost" : "neon"}
              />
            </View>
          ) : null}

          {/* Freeform "Add New Drink" form. */}
          {canAdd && showForm ? (
            <View className="mt-4 rounded-2xl border border-whiskey-500 bg-mahogany-700 p-5">
              <SectionHeader
                title="New Recipe"
                subtitle="Keep it loose. Write the way you'd say it."
              />
              <FreeformField label="Name" value={name} onChange={setName} />
              <FreeformField
                label="Ingredients"
                value={ingredients}
                onChange={setIngredients}
                multiline
              />
              <FreeformField
                label="Structure"
                value={structure}
                onChange={setStructure}
                multiline
              />
              <FreeformField
                label="Garnish"
                value={garnish}
                onChange={setGarnish}
              />
              <View className="mt-4">
                <Button label="Save to Bible" onPress={handleSave} />
              </View>
            </View>
          ) : null}

          {/* List. Freeform cards. */}
          <View className="mt-8">
            <SectionHeader
              title={visible.length > 0 ? "On the Menu" : "Nothing Found"}
              subtitle={`${visible.length} ${visible.length === 1 ? "recipe" : "recipes"}`}
            />
            {visible.map((d) => (
              <DrinkCard key={d.id} drink={d} />
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

/**
 * A large, freeform text input for the Add-Drink form. Multiline by default
 * where it makes sense. Label sits above the box, standard bar-ticket layout.
 */
const FreeformField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}> = ({ label, value, onChange, multiline }) => {
  return (
    <Pressable className="mt-4">
      <Text className="text-xs font-bold uppercase tracking-widest text-bone-muted">
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        // Min height is taller for multiline fields so you can breathe.
        style={{ minHeight: multiline ? 84 : 44, textAlignVertical: "top" }}
        placeholder={`Write the ${label.toLowerCase()}…`}
        placeholderTextColor="#8c826d"
        className="mt-1 rounded-xl border border-mahogany-500 bg-mahogany-800 px-4 py-3 text-lg text-bone"
      />
    </Pressable>
  );
};
