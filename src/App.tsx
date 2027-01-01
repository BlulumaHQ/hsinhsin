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

const App = () => (
  <HelmetProvider>
      <LanguageProvider>
          <BrowserRouter basename={langFromPath(window.location.pathname) === "zh" ? "/zh" : undefined}>
            <AppRoutes />
          </BrowserRouter>
      </LanguageProvider>
  </HelmetProvider>
);

export default App;
