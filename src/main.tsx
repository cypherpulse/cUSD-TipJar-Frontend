import { createRoot } from "react-dom/client";
import { AppKitProvider } from "./config/appkit";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <AppKitProvider>
    <App />
  </AppKitProvider>
);
