import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import StatusMessage from "./components/StatusMessage";
import "./App.css";

// Route-based code splitting for smaller initial bundle
const Home = lazy(() => import("./pages/Home"));
const Movies = lazy(() => import("./pages/Movies"));
const TVShows = lazy(() => import("./pages/TVShows"));
const MovieDetails = lazy(() => import("./pages/MovieDetails"));
const ProviderPage = lazy(() => import("./pages/ProviderPage"));
const Watchlist = lazy(() => import("./pages/Watchlist"));
const ContactForm = lazy(() => import("./pages/ContactForm"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Suspense fallback={<StatusMessage type="loading" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv-shows" element={<TVShows />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/tv/:id" element={<MovieDetails />} />
          <Route path="/provider/:providerId" element={<ProviderPage />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
