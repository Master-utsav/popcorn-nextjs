/**
 * Mirrors of the backend enums (org.utsav.web.aoplearning.enums.*).
 * Implemented as `as const` objects + union types so they are erasable
 * at runtime-free type level while still usable as values.
 */

export const Genre = {
  ACTION: "ACTION",
  COMEDY: "COMEDY",
  DRAMA: "DRAMA",
  HORROR: "HORROR",
  SCI_FI: "SCI_FI",
  THRILLER: "THRILLER",
  ROMANCE: "ROMANCE",
  ANIMATION: "ANIMATION",
  DOCUMENTARY: "DOCUMENTARY",
} as const;
export type Genre = (typeof Genre)[keyof typeof Genre];

export const Role = {
  USER: "USER",
  ADMIN: "ADMIN",
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const ResponseType = {
  ERROR: "ERROR",
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
} as const;
export type ResponseType = (typeof ResponseType)[keyof typeof ResponseType];
