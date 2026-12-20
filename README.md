# 🍿 PopCorn

A Netflix-themed movie streaming frontend for the PopCorn Spring Boot API.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Motion (`motion/react`) · Zustand · Axios · ESLint (flat config) + Prettier

## Getting started

```bash
cp .env.example .env.local   # adjust BACKEND_URL if needed
npm install
npm run dev                  # http://localhost:3000
```

The Spring Boot backend is expected at `http://localhost:8080`. All browser requests go to `/api/*`
and are proxied by Next.js rewrites (see `next.config.ts`). That keeps the `JSESSIONID` session cookie
same-origin, so no CORS setup is needed.

## Scripts

| Script                 | Description                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start dev server                |
| `npm run build`        | Production build                |
| `npm run start`        | Run production build            |
| `npm run lint`         | ESLint                          |
| `npm run lint:fix`     | ESLint with auto-fix            |
| `npm run format`       | Prettier (with Tailwind plugin) |
| `npm run typecheck`    | TypeScript type check           |

## Folder structure

```
src/
├── app/                      # Routes only (App Router)
│   ├── (auth)/               # Guest-only: /login, /signup
│   ├── (main)/               # Authenticated: /browse, /movies, /my-list, /profile, /admin/movies
│   ├── layout.tsx            # Root layout + Toaster
│   ├── page.tsx              # Landing page
│   ├── error.tsx / not-found.tsx
│   └── globals.css           # Tailwind v4 @theme tokens (Netflix palette)
├── components/
│   ├── auth/                 # AuthGuard, GuestGuard, LoginForm, SignupForm
│   ├── layout/               # Navbar, Footer
│   ├── movie/                # Hero, MovieRow, MovieCard, MovieGrid, MovieDetailsModal, MovieForm
│   └── ui/                   # Button, Input, Modal, Spinner, Toaster, PosterImage, Logo …
├── views/                    # Page-level client views composed from components
├── config/                   # env + site config
├── constants/                # API endpoints, routes, genres
├── hooks/                    # useMovies, useAuthHydrated
├── lib/                      # axios instance + interceptors, utils (cn, formatters)
├── services/                 # One service per backend controller (auth, movie, user)
├── store/                    # Zustand stores (auth, movie, toast)
└── types/                    # Mirrors of the Java backend
    ├── api/                  # ApiResponse<T>
    ├── dto/                  # MovieDTO, UserDTO, UserLoginDTO
    ├── entity/               # Movie, User entities (+ DB constraints)
    ├── enums.ts              # Genre, Role, ResponseType
    └── common.ts
```

## API mapping

| Controller | Endpoint                         | Frontend                         |
| ---------- | -------------------------------- | -------------------------------- |
| Auth       | `POST /auth/signup`              | `authService.signup` → /signup   |
| Auth       | `POST /auth/login`               | `authService.login` → /login     |
| Auth       | `GET /auth/logout`               | `authService.logout` → navbar    |
| Movie      | `GET /movie`                     | `/browse`, `/my-list`, admin     |
| Movie      | `GET /movie/{pageNumber}/{size}` | `/movies` (paginated, 0-based)   |
| Movie      | `POST /movie`                    | `/admin/movies`                  |
| Movie      | `PATCH /movie/{id}`              | `/admin/movies`                  |
| Movie      | `DELETE /movie/{id}`             | `/admin/movies`                  |
| User       | `GET /user/{id}`                 | `useAuthStore.refreshUser`       |
| User       | `PATCH /user/{id}`               | `/profile`                       |
| User       | `DELETE /user/{id}`              | `/profile` (danger zone)         |

> "My List" is stored client-side (localStorage), since the API has no watch-list endpoint.
> The `/admin/movies` page is shown only to users with role `ADMIN`.
