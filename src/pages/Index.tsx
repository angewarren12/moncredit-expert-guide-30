import ModernHeader from "@/components/ModernHeader";
import VideoHero from "@/components/VideoHero";
import About from "@/components/About";
import Services from "@/components/Services";
import StatsSection from "@/components/StatsSection";
import TargetAudience from "@/components/TargetAudience";
import Contact from "@/components/Contact";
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
        <VideoHero />
        <About />
        <StatsSection />
        <Services />
        <TargetAudience />
        <Contact />
      </main>
      <ModernFooter />
    </div>
  );
};

export default Index;
