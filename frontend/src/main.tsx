import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { I18nextProvider } from "react-i18next";
import { App } from "./App";
import "./styles.css";
import i18n from "@/i18n";
import { HelmetProvider } from 'react-helmet-async';


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <I18nextProvider i18n={i18n}>
            <App />
          </I18nextProvider>
          <Toaster
            position="bottom-center"
            toastOptions={{
              className:
                "!rounded-[4px] !shadow-none !border !border-border !bg-background !text-foreground",
            }}
          />
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
