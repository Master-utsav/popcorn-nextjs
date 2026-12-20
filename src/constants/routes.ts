export const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  browse: "/browse",
  movies: "/movies",
  myList: "/my-list",
  profile: "/profile",
  adminMovies: "/admin/movies",
} as const;

export const PUBLIC_ROUTES: readonly string[] = [ROUTES.home, ROUTES.login, ROUTES.signup];
