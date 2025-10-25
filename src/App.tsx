// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Desktop from "./pages/Desktop";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();
<Route path="/" element={<Desktop />} />

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Globala toasts */}
        <Toaster />
        <Sonner />

        {/* Global router */}
        <BrowserRouter>
          <Routes>
            {/* Start i "Windows/desktop"-läget */}
            <Route path="/" element={<Desktop />} />
            {/* Fånga allt annat */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
