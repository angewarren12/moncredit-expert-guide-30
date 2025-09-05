import Header from "@/components/Header";
import TargetAudience from "@/components/TargetAudience";
import ImageSection from "@/components/ImageSection";
import Footer from "@/components/Footer";

const TargetAudiencePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-brand-green">
              Public Cible
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez si nos services correspondent à votre profil et vos besoins d'entrepreneur.
            </p>
          </div>
        </div>
        <TargetAudience />
        <ImageSection />
      </main>
      <Footer />
    </div>
  );
};

export default TargetAudiencePage;