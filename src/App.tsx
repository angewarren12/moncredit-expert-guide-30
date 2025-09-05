import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import FinancementStructureDetailPage from "./pages/FinancementStructureDetailPage";
import InvestissementBoursierDetailPage from "./pages/InvestissementBoursierDetailPage";
import CoachingStrategiqueDetailPage from "./pages/CoachingStrategiqueDetailPage";
import TargetAudiencePage from "./pages/TargetAudiencePage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/qui-sommes-nous" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/financement-structure" element={<FinancementStructureDetailPage />} />
          <Route path="/services/investissement-boursier" element={<InvestissementBoursierDetailPage />} />
          <Route path="/services/coaching-strategique" element={<CoachingStrategiqueDetailPage />} />
          <Route path="/public-cible" element={<TargetAudiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
