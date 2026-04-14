import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { useSchedule } from "@/context/ScheduleContext";
import { useDrinks } from "@/context/DrinksContext";

/**
 * The Social Engine.
 *
 * Manager/Admin-only tool that "generates" a social post.
 * - Pick a highlight (a band from upcoming shows or a drink from the bible).
 * - Tap "Generate Post" → simulated 1.2s loading → reveal a mock AI result.
 *
 * The caption generator is a small templated function so the feel is
 * consistent (laid-back, effortlessly cool dive bar copy).
 */

type HighlightKind = "band" | "drink";

interface Highlight {
  kind: HighlightKind;
  value: string;
}

interface GeneratedPost {
  caption: string;
  imageBg: string; // Tailwind gradient class
  imageMotif: string; // Unicode glyph used in place of real art for MVP
}

export const SocialScreen: React.FC = () => {
  const { events } = useSchedule();
  const { drinks } = useDrinks();

  // Build the dropdown options from live mock data so it always matches
  // what's currently on the schedule / in the bible.
  const highlights = useMemo<Highlight[]>(() => {
    const bands = events
      .filter((e) => e.kind === "band")
      .map<Highlight>((e) => ({ kind: "band", value: e.title }));
    const drinkOpts = drinks.map<Highlight>((d) => ({
      kind: "drink",
      value: d.name,
    }));
    // Dedupe by (kind,value) so repeat bands don't clutter the picker.
    const seen = new Set<string>();
    return [...bands, ...drinkOpts].filter((h) => {
      const key = `${h.kind}:${h.value}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [events, drinks]);

  const [selected, setSelected] = useState<Highlight | null>(
    highlights[0] ?? null,
  );
  const [loading, setLoading] = useState(false);
  const [post, setPost] = useState<GeneratedPost | null>(null);

  const handleGenerate = () => {
    if (!selected) return;
    setLoading(true);
    setPost(null);
    // Fake generation delay — just enough to feel like "the AI is thinking".
    setTimeout(() => {
      setPost(buildMockPost(selected));
      setLoading(false);
    }, 1200);
  };

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 64 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          className="text-4xl font-bold text-bone"
          style={{ fontFamily: "Georgia" }}
        >
          Social Engine
        </Text>
        <Text className="mt-1 text-lg text-bone-muted">
          Pick tonight's highlight. We'll write the post.
        </Text>

        {/* Highlight picker — horizontally scrollable "chips". */}
        <View className="mt-6">
          <SectionHeader title="What's the highlight?" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 4, paddingRight: 16 }}
          >
            {highlights.map((h) => {
              const active =
                selected?.kind === h.kind && selected.value === h.value;
              return (
                <Pressable
                  key={`${h.kind}:${h.value}`}
                  onPress={() => setSelected(h)}
                  className={`mr-3 rounded-full border-2 px-5 py-3 ${
                    active
                      ? "border-neon-pink bg-neon-pink"
                      : "border-bone-muted bg-mahogany-700"
                  }`}
                >
                  <Text
                    className={`text-base font-bold ${
                      active ? "text-mahogany-900" : "text-bone"
                    }`}
                  >
                    {h.kind === "band" ? "♪ " : "◈ "}
                    {h.value}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Generate CTA */}
        <View className="mt-6">
          <Button
            label={loading ? "Cooking…" : "Generate Post"}
            subtitle={selected ? `Highlight: ${selected.value}` : "Pick one first"}
            onPress={handleGenerate}
            loading={loading}
            disabled={!selected}
          />
        </View>

        {/* Generated post preview */}
        {post ? <PostPreview post={post} /> : null}

        {loading ? (
          <View className="mt-10 items-center">
            <ActivityIndicator color="#ff3ea5" size="large" />
            <Text className="mt-3 text-base text-bone-muted">
              Polishing the neon…
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
};

/**
 * Mock "AI" generator — returns a templated caption that sounds like
 * the bar's voice. Varies slightly by highlight kind.
 */
function buildMockPost(h: Highlight): GeneratedPost {
  if (h.kind === "band") {
    return {
      caption: `Cold beer. Loud music. ${h.value} tonight at 9. Don't blow it. 🎸 #MamaDearizt #AustinTX`,
      imageBg: "from-neon-pink to-whiskey-500",
      imageMotif: "♪",
    };
  }
  // drink
  return {
    caption: `A ${h.value.toLowerCase()} and whatever's on the jukebox. That's the whole plan. See you after 4.`,
    imageBg: "from-whiskey-500 to-neon-cyan",
    imageMotif: "◈",
  };
}

/** Shows the generated caption + a placeholder vintage-styled image card. */
const PostPreview: React.FC<{ post: GeneratedPost }> = ({ post }) => {
  return (
    <View className="mt-8 rounded-2xl border border-neon-pink bg-mahogany-700 p-5">
      <SectionHeader title="Draft Post" subtitle="Ready to paste into IG / FB" />

      {/* Placeholder "vintage image" — a 1:1 gradient block with a motif.
          In production this would be the actual poster art. */}
      <View
        className={`aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br ${post.imageBg}`}
        // NativeWind doesn't ship gradients out of the box — fall back
        // to a solid color via inline style so the block still renders
        // on plain React Native. Kept the class for web support.
        style={{ backgroundColor: "#b56a1e" }}
      >
        <Text
          className="text-8xl text-mahogany-900"
          style={{ fontFamily: "Georgia" }}
        >
          {post.imageMotif}
        </Text>
        <Text
          className="mt-2 text-xl font-bold uppercase tracking-widest text-mahogany-900"
          style={{ fontFamily: "Georgia" }}
        >
          Mama Dearizt
        </Text>
      </View>

      {/* Caption */}
      <Text className="mt-5 text-xl leading-8 text-bone">{post.caption}</Text>

      <Text className="mt-4 text-sm italic text-bone-muted">
        — Draft. Edit before posting if you want.
      </Text>
    </View>
  );
};
