import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import VideoSection from "@/components/VideoSection";
import QuickServices from "@/components/QuickServices";
import ImageShowcase from "@/components/ImageShowcase";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import AnimatedSection from "@/components/AnimatedSection";

const Home = () => {
  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        <HeroSlider />
        <AnimatedSection animation="fade-in" delay={200}>
          <QuickServices />
        </AnimatedSection>
        <AnimatedSection animation="slide-up" delay={300}>
          <VideoSection />
        </AnimatedSection>
        <AnimatedSection animation="scale-in" delay={400}>
          <ImageShowcase />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default Home;