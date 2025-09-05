import ModernHeader from "@/components/ModernHeader";
import AccelerateHero from "@/components/AccelerateHero";
import About from "@/components/About";
import VideoSection from "@/components/VideoSection";
import Services from "@/components/Services";
import StatsSection from "@/components/StatsSection";
import EnhancedTargetAudience from "@/components/EnhancedTargetAudience";
import EnhancedContactSection from "@/components/EnhancedContactSection";
import ModernFooter from "@/components/ModernFooter";
import SEOHead from "@/components/SEOHead";
import { organizationSchema } from "@/components/StructuredData";

const Index = () => {
  return (
    <div className="min-h-screen smooth-scroll">
      <SEOHead 
        title="Mon Conseiller Crédit - Expert en Financement Entrepreneurial"
        description="Cabinet de conseil spécialisé dans l'accompagnement des entrepreneurs. Devenez bancable, rentable et stratégique avec nos services de financement structure, investissement boursier et coaching stratégique."
        structuredData={organizationSchema}
      />
      <ModernHeader />
      <main>
        <AccelerateHero />
        <About />
        <VideoSection />
        <Services />
        <StatsSection />
        <EnhancedTargetAudience />
        <EnhancedContactSection />
      </main>
      <ModernFooter />
    </div>
  );
};

export default Index;
