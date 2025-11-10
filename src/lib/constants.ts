export const ROLES = {
  SUPERADMIN: "superadmin",
  AGENT: "agent",
  CUSTOMER: "customer",
  INSURER: "insurer",
  SUPPORT: "support",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const LANGUAGES = {
  EN: "en",
  FR: "fr",
  RW: "rw",
  SW: "sw",
} as const;

export type Language = (typeof LANGUAGES)[keyof typeof LANGUAGES];

