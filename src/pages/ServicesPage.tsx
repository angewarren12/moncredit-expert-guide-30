import Header from "@/components/Header";
import Services from "@/components/Services";
import ImageSection from "@/components/ImageSection";
import Footer from "@/components/Footer";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-brand-green">
              Nos Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez notre gamme complète de services dédiés au développement de votre entreprise.
            </p>
          </div>
        </div>
        <Services />
        <ImageSection />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;