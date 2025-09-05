import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import VideoSection from "@/components/VideoSection";
import QuickServices from "@/components/QuickServices";
import ImageShowcase from "@/components/ImageShowcase";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSlider />
        <QuickServices />
        <VideoSection />
        <ImageShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default Home;