import { Role } from "@/types";

/**
 * Single source of truth for what each role can do.
 *
 * Keeping this in one small module means screens just ask
 * `can.editSchedule(role)` instead of scattering role checks
 * across the UI.
 */
export const can = {
  /** Managers + Admins can edit the schedule. (Mock edit for MVP.) */
  editSchedule: (role: Role) => role === "admin" || role === "manager",

  /** Admins + Managers can add drinks. Staff + Band cannot. */
  addDrinks: (role: Role) => role === "admin" || role === "manager",

  /** Everyone except Band can search the Drink Bible freely. */
  viewDrinks: (role: Role) => role !== "band",

  /** Social Engine is a manager tool. */
  useSocial: (role: Role) => role === "admin" || role === "manager",

  /** Band is read-only and filtered to their own gigs. */
  isBandOnly: (role: Role) => role === "band",

  /** Staff-or-up can hit the "Sync to Calendar" button. */
  syncCalendar: (role: Role) => true, // everyone gets their own calendar sync
};

/** Pretty label for a role, used in profile + headers. */
export const roleLabel = (role: Role): string =>
  ({
    admin: "Admin",
    manager: "Manager",
    staff: "Staff",
    band: "Band",
  })[role];
