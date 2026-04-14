import React, { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { EventCard } from "@/components/EventCard";
import { Button } from "@/components/Button";
import { Toast } from "@/components/Toast";
import { useSchedule } from "@/context/ScheduleContext";
import { useAuth } from "@/context/AuthContext";
import { can } from "@/utils/permissions";
import { ScheduleEvent } from "@/types";

/**
 * The Unified Schedule ("The Anti-Screenshot").
 *
 * - Merges mock shifts, events, and band slots into one sortable timeline.
 * - Groups by day with big chunky headers.
 * - Prominent "Sync to Calendar" CTA pinned at the top.
 * - If the user is a Band, the feed is filtered to their own gigs only.
 */
export const ScheduleScreen: React.FC = () => {
  const { events } = useSchedule();
  const { user } = useAuth();
  const [toast, setToast] = useState(false);

  /**
   * Apply the Band-only filter.
   * A Band user only sees events of kind "band" that belong to them.
   */
  const filteredEvents = useMemo<ScheduleEvent[]>(() => {
    if (!user) return events;
    if (can.isBandOnly(user.role)) {
      return events.filter(
        (e) => e.kind === "band" && e.who === user.bandName,
      );
    }
    return events;
  }, [events, user]);

  /** Group by ISO date, then sort chronologically. */
  const grouped = useMemo(() => {
    const byDate = new Map<string, ScheduleEvent[]>();
    for (const ev of filteredEvents) {
      const list = byDate.get(ev.date) ?? [];
      list.push(ev);
      byDate.set(ev.date, list);
    }
    // Sort the dates asc, events within a date keep insertion order.
    return [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filteredEvents]);

  /** Mock sync — fires the toast for 2 seconds. */
  const handleSync = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const todayISO = new Date().toISOString().slice(0, 10);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 64 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header block */}
        <Text
          className="text-4xl font-bold text-bone"
          style={{ fontFamily: "Georgia" }}
        >
          The Schedule
        </Text>
        <Text className="mt-1 text-lg text-bone-muted">
          Shifts, shows, and everything in between.
        </Text>

        {/* Sync-to-calendar CTA. Whiskey button = the main action. */}
        <View className="mt-5">
          <Button
            label="Sync to My Calendar"
            subtitle="Adds upcoming items to your phone"
            onPress={handleSync}
          />
        </View>

        {/* Band read-only hint */}
        {user && can.isBandOnly(user.role) ? (
          <View className="mt-5 rounded-xl border border-neon-cyan bg-mahogany-700 px-4 py-3">
            <Text className="text-base text-bone">
              Showing gigs for{" "}
              <Text className="font-bold text-neon-cyan">{user.bandName}</Text>{" "}
              only. Read-only access.
            </Text>
          </View>
        ) : null}

        {/* Grouped day-by-day feed */}
        <View className="mt-8">
          {grouped.length === 0 ? (
            <Text className="text-center text-lg text-bone-muted">
              Nothing on the books yet.
            </Text>
          ) : (
            grouped.map(([date, dayEvents]) => (
              <View key={date} className="mb-6">
                <SectionHeader
                  title={formatDayHeader(date, todayISO)}
                  subtitle={formatFullDate(date)}
                  accent={date === todayISO ? "bg-neon-pink" : "bg-whiskey-500"}
                />
                {dayEvents.map((ev) => (
                  <EventCard key={ev.id} event={ev} />
                ))}
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Toast visible={toast} message="Synced to your calendar ✦" />
    </ScreenContainer>
  );
};

/** Friendly header: "Today", "Tomorrow", or day name. */
function formatDayHeader(iso: string, todayISO: string): string {
  if (iso === todayISO) return "Tonight";
  const today = new Date(todayISO);
  const target = new Date(iso);
  const diff = Math.round((+target - +today) / 86_400_000);
  if (diff === 1) return "Tomorrow";
  return target.toLocaleDateString(undefined, { weekday: "long" });
}

/** Secondary subtitle with the concrete date. */
function formatFullDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
  });
}
