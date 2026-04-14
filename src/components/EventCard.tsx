import React from "react";
import { Text, View } from "react-native";
import { ScheduleEvent, EventKind } from "@/types";

/**
 * Renders a single item on the unified schedule feed.
 *
 * Color-codes by event kind so staff can scan the day at a glance:
 *   - shift  : whiskey (work)
 *   - event  : neon pink (big night / sxsw / private)
 *   - band   : neon cyan (live music)
 */
const KIND_META: Record<EventKind, { label: string; chipBg: string; chipText: string; accent: string }> = {
  shift: {
    label: "SHIFT",
    chipBg: "bg-whiskey-500",
    chipText: "text-mahogany-900",
    accent: "border-l-whiskey-500",
  },
  event: {
    label: "EVENT",
    chipBg: "bg-neon-pink",
    chipText: "text-mahogany-900",
    accent: "border-l-neon-pink",
  },
  band: {
    label: "LIVE",
    chipBg: "bg-neon-cyan",
    chipText: "text-mahogany-900",
    accent: "border-l-neon-cyan",
  },
};

interface Props {
  event: ScheduleEvent;
}

export const EventCard: React.FC<Props> = ({ event }) => {
  const meta = KIND_META[event.kind];

  return (
    // border-l-8 gives a big color stripe that's readable even at a glance.
    <View
      className={`mb-3 rounded-xl border-l-8 bg-mahogany-700 p-4 ${meta.accent}`}
    >
      <View className="flex-row items-center justify-between">
        <View className={`rounded-full px-3 py-1 ${meta.chipBg}`}>
          <Text className={`text-xs font-bold tracking-widest ${meta.chipText}`}>
            {meta.label}
          </Text>
        </View>
        <Text className="text-base font-semibold text-bone-muted">
          {event.time}
        </Text>
      </View>

      <Text
        className="mt-3 text-2xl font-bold text-bone"
        style={{ fontFamily: "Georgia" }}
      >
        {event.title}
      </Text>

      <Text className="mt-1 text-lg text-bone">{event.who}</Text>

      {event.notes ? (
        <Text className="mt-2 text-base italic text-bone-muted">
          {event.notes}
        </Text>
      ) : null}
    </View>
  );
};
