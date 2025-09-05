import Header from "@/components/Header";
import About from "@/components/About";
import ImageSection from "@/components/ImageSection";
import Footer from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-brand-green">
              Qui sommes-nous ?
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez notre mission, nos valeurs et notre approche unique de l'accompagnement entrepreneurial.
            </p>
          </div>
        </div>
        <About />
        <ImageSection />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;