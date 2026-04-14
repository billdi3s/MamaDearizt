import { User } from "@/types";

/**
 * Four demo users — one per role — wired up to the four login buttons.
 * No passwords, no real auth. Tap a button, get a role.
 */
export const MOCK_USERS: Record<string, User> = {
  admin: {
    id: "u-admin",
    name: "Rhonda (Owner)",
    role: "admin",
  },
  manager: {
    id: "u-manager",
    name: "Diego (GM)",
    role: "manager",
  },
  staff: {
    id: "u-staff",
    name: "Jules (Bartender)",
    role: "staff",
  },
  band: {
    id: "u-band",
    name: "Cosmic Cowgirls",
    role: "band",
    bandName: "Cosmic Cowgirls",
  },
};
