import Hero from "../../componente/home/Hero";
import Features from "../../componente/home/Features";
import Professors from "../../componente/home/Professors";
import Footer from "../../componente/footer/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex-grow">
        <Hero />
        <Features />
        <Professors />
      </main>
      <Footer />
    </div>
  );
}
