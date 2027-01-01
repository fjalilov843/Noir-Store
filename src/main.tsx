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
import axios from "axios";
import { toast } from "./components/Toast/ToastGlobal.ts";
import { toAppError } from "./utils/appError.ts";
import i18next from "./utils/i18n.ts";
import { Provider } from "react-redux";
import { store } from "./redux/store.ts";
import { CartProvider } from "./context/CartProvider.tsx";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.state.data !== undefined) return;
      const e = toAppError(error);
      toast.error(i18next.t(e.key));
    },
  }),

  mutationCache: new MutationCache({
    onError: (error) => {
      const e = toAppError(error);
      toast.error(i18next.t(e.key));
    },
  }),

  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,

      retry: (failureCount, error) => {
        if (!axios.isAxiosError(error)) return false;

        if (!error.response) return false;

        const status = error.response.status;

        if (status >= 400 && status < 500) return false;

        return failureCount < 1;
      },
    },

    mutations: {
      retry: 0,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </Provider>
  </StrictMode>,
);
