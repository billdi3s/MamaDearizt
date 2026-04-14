import { ScheduleEvent } from "@/types";

/**
 * Helper: returns an ISO date (YYYY-MM-DD) offset from today by `days`.
 * Using offsets instead of hardcoded dates means the demo always looks
 * "live" regardless of when it's opened.
 */
const dayOffset = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

/**
 * The unified schedule feed — three event kinds merged into one list.
 * This is the "anti-screenshot" payload: shifts, special events, and
 * live bands together in a single sortable stream.
 */
export const MOCK_EVENTS: ScheduleEvent[] = [
  // ---- TODAY ----
  {
    id: "ev-1",
    kind: "shift",
    title: "Opening Bar",
    date: dayOffset(0),
    time: "4pm – 10pm",
    who: "Jules, Marco",
    notes: "Happy hour prep at 3:30",
  },
  {
    id: "ev-2",
    kind: "band",
    title: "Cosmic Cowgirls",
    date: dayOffset(0),
    time: "9pm – 11pm",
    who: "Cosmic Cowgirls",
    notes: "Psych-country four-piece. Load-in 7pm.",
  },
  {
    id: "ev-3",
    kind: "shift",
    title: "Close",
    date: dayOffset(0),
    time: "10pm – 2am",
    who: "Rae, Jules",
  },

  // ---- TOMORROW ----
  {
    id: "ev-4",
    kind: "event",
    title: "Private Party — Delgado Birthday",
    date: dayOffset(1),
    time: "7pm – 10pm",
    who: "Hosted by Diego",
    notes: "Back patio reserved. 40 guests, open bar tab.",
  },
  {
    id: "ev-5",
    kind: "shift",
    title: "Full Bar",
    date: dayOffset(1),
    time: "5pm – 1am",
    who: "Marco, Priya",
  },

  // ---- THIS WEEK ----
  {
    id: "ev-6",
    kind: "band",
    title: "The Slow Pours",
    date: dayOffset(2),
    time: "10pm – 12am",
    who: "The Slow Pours",
    notes: "Honky-tonk trio. No cover.",
  },
  {
    id: "ev-7",
    kind: "event",
    title: "SXSW Unofficial Showcase",
    date: dayOffset(3),
    time: "6pm – 2am",
    who: "All hands",
    notes: "Expect wall-to-wall. Extra prep at 2pm.",
  },
  {
    id: "ev-8",
    kind: "band",
    title: "Cosmic Cowgirls",
    date: dayOffset(3),
    time: "11pm – 1am",
    who: "Cosmic Cowgirls",
    notes: "SXSW slot. Headliner.",
  },
  {
    id: "ev-9",
    kind: "shift",
    title: "Close",
    date: dayOffset(4),
    time: "8pm – 2am",
    who: "Jules, Rae",
  },
  {
    id: "ev-10",
    kind: "band",
    title: "Dusty Knobs",
    date: dayOffset(5),
    time: "9pm – 11pm",
    who: "Dusty Knobs",
    notes: "Surf rock. Bring earplugs.",
  },
];
