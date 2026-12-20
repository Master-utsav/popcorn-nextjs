import type { ISODateTimeString } from "../common";
import type { Role } from "../enums";

/** Mirrors `UserDTO` record. `role` defaults to `USER` on the backend. */
export interface UserDTO {
  id: number | null;
  userName: string;
  password: string | null;
  email: string;
  role: Role;
  createdAt: ISODateTimeString | null;
}

/** Mirrors `UserLoginDTO` record. */
export interface UserLoginDTO {
  userNameOrEmail: string;
  password: string;
}

/** Payload for `POST /auth/signup`. */
export type SignupRequestDTO = Pick<UserDTO, "userName" | "email"> & {
  password: string;
};

/** Payload for `PATCH /user/{id}` — every field optional. */
export type UserUpdateDTO = Partial<Pick<UserDTO, "userName" | "email" | "password">>;

/** User kept in client state — never store the password on the client. */
export type SessionUser = Omit<UserDTO, "password"> & { id: number };
