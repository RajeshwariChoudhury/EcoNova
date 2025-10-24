import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Features from "../components/Features";
import VolunteerDonate from "../components/VolunteerDonate";
import ContactForm from "../components/ContactForm";
import Testimonials from "../components/Testimonials";
import BlogNews from "../components/BlogNews";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Features />
      <VolunteerDonate />
      <ContactForm />
      <Testimonials />
      <BlogNews />
      <Footer />
      {/* Add any additional components or sections here */}
    </>
  );
}
