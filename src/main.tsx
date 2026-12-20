import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./scss/main.css";
import "./scss/tailwind.css";
import App from "./App.tsx";
import "./utils/i18n.ts";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { toast } from "./components/Toast/ToastGlobal.ts";

const getErrorMessage: Record<string, string> = {
  products: "Couldn't load products. Check your connection and try again.",
  product:
    "Couldn't load product details. Check your connection and try again.",
};

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.state.data !== undefined) return;

      const key = String(query.queryKey[0]);
      const known = getErrorMessage[key];

      const message = known
        ? known
        : error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Check your connection and try again.";

      toast.error(message);
    },
  }),

  mutationCache: new MutationCache({
    onError: () => {
      toast.error("Action failed. Check your connection and try again.");
    },
  }),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
