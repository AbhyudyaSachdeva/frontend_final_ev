# Flicksy — Entertainment Discovery App

A responsive React web application for discovering trending movies, TV shows, and streaming platforms using the TMDB REST API.

## Key Features
- **Discovery & Search**: Browse trending, popular, top-rated, now playing, and upcoming titles, or search across movies and TV shows.
- **Dynamic Details**: View cast, release metadata, streaming availability, and YouTube trailers via dynamic routes (`/movie/:id`, `/tv/:id`).
- **Platform Filtering**: Browse movies and TV shows by OTT streaming provider (`/provider/:providerId`).
- **Watchlist Management**: Add, filter, and remove titles using Redux Toolkit with `localStorage` persistence.
- **Theme Toggle**: Switch between Dark and Light mode via React Context API.
- **Feedback Form**: Controlled form with `useState` and client-side validation.
- **Responsive Navigation**: Mobile menu drawer below `640px` and full horizontal navbar on larger screens.

## Tech Stack
- **Frontend**: React 19, React Router v7 (nested + lazy-loaded routes), Redux Toolkit, Context API
- **Styling**: Semantic HTML5, CSS3 (Flexbox, Grid, CSS Variables, mobile-first breakpoints)
- **Testing & Build**: Vitest, React Testing Library, oxlint, Vite

## Project Structure
```text
src/
  components/   # Layout, Navbar, Footer, MovieCard, MovieSection, StatusMessage
  context/      # ThemeContext and useTheme hook (Dark/Light mode)
  pages/        # Home, Movies, TVShows, MovieDetails, ProviderPage, Watchlist, ContactForm, NotFound
  services/     # TMDB REST API helpers (api.js)
  store/        # Redux Toolkit store and watchlistSlice
  tests/        # Unit and UI component tests
```

## Scripts
- `npm run dev` — Start the development server
- `npm test` — Run unit and component tests
- `npm run lint` — Run linter checks
- `npm run build` — Build optimized production bundle

## Deployment
Includes SPA routing configs (`vercel.json` for Vercel and `public/_redirects` for Netlify) so client-side routes work on page refresh.
