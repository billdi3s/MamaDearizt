/**
 * Core domain types for Mama Dearizt.
 * Kept as plain unions/interfaces — no runtime deps.
 */

/** The four roles we ship in the MVP. Drives nav + permissions. */
export type Role = "admin" | "manager" | "staff" | "band";

/** A logged-in user (mock). */
export interface User {
  id: string;
  name: string;
  role: Role;
  /**
   * For Band users, this is the mock band name used to filter the schedule
   * to "their gigs" per the read-only Band requirement.
   */
  bandName?: string;
}

/** Unified schedule feed event kinds. */
export type EventKind = "shift" | "event" | "band";

/** A single item on the unified schedule timeline. */
export interface ScheduleEvent {
  id: string;
  kind: EventKind;
  title: string;
  /** ISO date (YYYY-MM-DD) — keeps grouping trivial. */
  date: string;
  /** Human-friendly time window, e.g. "9pm – 2am". */
  time: string;
  /** Who's involved — staff names, band name, host, etc. */
  who: string;
  /** Optional extra line of context (e.g. "SXSW Showcase"). */
  notes?: string;
}

/**
 * A drink in the Drink Bible.
 *
 * Intentionally freeform — the whole point of the training repo is to lower
 * the barrier to entry for bartenders adding recipes on the fly. All four
 * fields are plain text the staff can write however they want.
 */
export interface Drink {
  id: string;
  name: string;
  ingredients: string;
  structure: string;
  garnish: string;
}
