/** Backend REST endpoints (relative to the axios baseURL). */
export const ENDPOINTS = {
  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
    logout: "/auth/logout",
  },
  movie: {
    root: "/movie",
    page: (pageNumber: number, size: number) => `/movie/${pageNumber}/${size}`,
    byId: (id: number) => `/movie/${id}`,
  },
  user: {
    byId: (id: number) => `/user/${id}`,
  },
} as const;
