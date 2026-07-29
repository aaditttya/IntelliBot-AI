import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Features from "../../components/Features/Features";
import About from "../../components/About/About";
import Contact from "../../components/Contact/Contact";
import Footer from "../../components/Footer/Footer";
import "../../styles/home.css";

function Home() {
  return (
    <main className="home-page" id="home">
      <div className="page-container">
        <Navbar />
        <Hero />
        <Features />
        <About />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default Home;