// App.jsx
// Ye root component hai — yahan saari routes define hoti hain
//
// VIVA TOPIC: React Router — Navigation aur Page Structure
// - <Routes> ke andar <Route> components se pages define karte hain
// - path="/movies" pe Movies component render hoga
// - path="/movie/:id" mein :id ek dynamic parameter hai
//   (useParams() hook se pages mein access hota hai)
// - path="*" last mein hota hai — koi bhi route match na ho toh 404 page dikhao
// - Navbar aur Footer <Routes> ke bahar hain — isliye har page pe dono dikhte hain
//
// VIVA TOPIC: Layout Architecture
// App ke bahar BrowserRouter hai (main.jsx mein)
// App ke andar: Navbar (upar), Routes (middle), Footer (neeche)

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import TVShows from "./pages/TVShows";
import MovieDetails from "./pages/MovieDetails";
import ProviderPage from "./pages/ProviderPage";
import Watchlist from "./pages/Watchlist";
import ContactForm from "./pages/ContactForm";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">

      {/* Navbar: har page pe dikhega — Routes ke bahar hai */}
      <Navbar />

      {/* main: yahan current route ka page render hoga */}
      <main className="page-content">
        <Routes>
          <Route path="/"                        element={<Home />} />
          <Route path="/movies"                  element={<Movies />} />
          <Route path="/tv-shows"               element={<TVShows />} />
          <Route path="/movie/:id"              element={<MovieDetails />} />
          <Route path="/tv/:id"                 element={<MovieDetails />} />
          <Route path="/provider/:providerId"   element={<ProviderPage />} />
          <Route path="/watchlist"              element={<Watchlist />} />
          <Route path="/contact"                element={<ContactForm />} />
          <Route path="*"                       element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer: har page ke neeche dikhega */}
      <Footer />

    </div>
  );
}

export default App;
