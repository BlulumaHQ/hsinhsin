import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { langFromPath } from "@/lib/locale";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Companies from "./pages/Companies";
import CompanyDetail from "./pages/CompanyDetail";
import Founder from "./pages/Founder";
import Community from "./pages/Community";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import CloudNineCollege from "./pages/CloudNineCollege";
import NotFound from "./pages/NotFound";

/** Shared by the browser app and the build-time pre-render (src/entry-server.tsx). */
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/companies/:id" element={<CompanyDetail />} />
      <Route path="/founder" element={<Founder />} />
      <Route path="/community" element={<Community />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cloud-nine-college" element={<CloudNineCollege />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter basename={langFromPath(window.location.pathname) === "zh" ? "/zh" : undefined}>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
