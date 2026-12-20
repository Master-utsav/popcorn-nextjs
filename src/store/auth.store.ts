import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { setUnauthorizedHandler } from "@/lib/axios";
import { authService, userService } from "@/services";
import type {
  ApiError,
  SessionUser,
  SignupRequestDTO,
  UserDTO,
  UserLoginDTO,
  UserUpdateDTO,
} from "@/types";

interface AuthState {
  user: SessionUser | null;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (payload: UserLoginDTO) => Promise<SessionUser>;
  signup: (payload: SignupRequestDTO) => Promise<string>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateProfile: (payload: UserUpdateDTO) => Promise<string>;
  deleteAccount: () => Promise<string>;
  clearSession: () => void;
  clearError: () => void;
}

export type AuthStore = AuthState & AuthActions;

/** Strip the password and guarantee an id before keeping the user in memory. */
function toSessionUser(dto: UserDTO, fallback?: SessionUser | null): SessionUser {
   
  const { password: _password, ...rest } = dto;
  return {
    ...fallback,
    ...rest,
    id: rest.id ?? fallback?.id ?? 0,
  } as SessionUser;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: null,

      async login(payload) {
        set({ isLoading: true, error: null });
        try {
          const res = await authService.login(payload);
          const user = toSessionUser(res.result);
          set({ user, isLoading: false });
          return user;
        } catch (e) {
          set({ isLoading: false, error: (e as ApiError).message });
          throw e;
        }
      },

      async signup(payload) {
        set({ isLoading: true, error: null });
        try {
          const res = await authService.signup(payload);
          set({ isLoading: false });
          return res.message;
        } catch (e) {
          set({ isLoading: false, error: (e as ApiError).message });
          throw e;
        }
      },

      async logout() {
        try {
          await authService.logout();
        } finally {
          set({ user: null, error: null });
        }
      },

      async refreshUser() {
        const current = get().user;
        if (!current) return;
        const res = await userService.getById(current.id);
        set({ user: toSessionUser(res.result, current) });
      },

      async updateProfile(payload) {
        const current = get().user;
        if (!current) throw { status: 401, message: "Not authenticated" } satisfies ApiError;
        set({ isLoading: true, error: null });
        try {
          const res = await userService.update(current.id, payload);
          set({
            user: {
              ...current,
              userName: payload.userName ?? current.userName,
              email: payload.email ?? current.email,
            },
            isLoading: false,
          });
          return res.message;
        } catch (e) {
          set({ isLoading: false, error: (e as ApiError).message });
          throw e;
        }
      },

      async deleteAccount() {
        const current = get().user;
        if (!current) throw { status: 401, message: "Not authenticated" } satisfies ApiError;
        const res = await userService.remove(current.id);
        await authService.logout().catch(() => undefined);
        set({ user: null });
        return res.message;
      },

      clearSession: () => set({ user: null }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "popcorn-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    },
  ),
);

// Expired / missing server session → drop the cached client session.
setUnauthorizedHandler(() => useAuthStore.getState().clearSession());

export const selectIsAdmin = (s: AuthStore): boolean => s.user?.role === "ADMIN";
