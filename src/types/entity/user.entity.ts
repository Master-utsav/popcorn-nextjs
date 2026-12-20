import type { ISODateTimeString } from "../common";
import type { Role } from "../enums";

/** Mirrors the JPA `User` entity (table `users`). */
export interface UserEntity {
  id: number;
  /** varchar(50), unique, not null */
  userName: string;
  /** varchar(255), not null */
  password: string;
  /** varchar(100), unique, not null */
  email: string;
  role: Role;
  createdAt: ISODateTimeString;
}

export const USER_CONSTRAINTS = {
  userName: { minLength: 3, maxLength: 50 },
  password: { minLength: 6, maxLength: 255 },
  email: { maxLength: 100 },
} as const;
