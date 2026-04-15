import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Profile from "./components/Profile";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-gold selection:text-brand-blue">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Profile />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
