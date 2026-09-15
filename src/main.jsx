// main.jsx
// Ye poori React app ka entry point hai — yahan sab kuch start hota hai
//
// VIVA TOPIC: React app ki structure
// - createRoot().render() se React apna kaam shuru karta hai index.html ke "root" div mein
// - StrictMode: development mein extra warnings deta hai — production mein koi effect nahi
//
// VIVA TOPIC: Provider pattern — Providers ki nesting
// - Redux ka <Provider store={store}> — poori app ko global Redux state deta hai
// - <ThemeProvider> — Context API se dark/light theme global state
// - <BrowserRouter> — React Router ke liye zaroori hai URL-based navigation ke liye
// - Andar wale components in sabko useSelector, useTheme, useNavigate se access kar sakte hain

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Redux Provider: poori app ko Redux store access deta hai */}
    <Provider store={store}>
      {/* ThemeProvider: Context API se global dark/light theme */}
      <ThemeProvider>
        {/* BrowserRouter: URL-based routing enable karta hai */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
