import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Tomorrow from "./components/Tomorrow/Tomorrow";
import ProgressSection from "./components/ProgressSection/ProgressSection";
import Services from "./components/Services/Services";
import Testimonial from "./components/Testimonial/Testimonial";
import Newsletter from "./components/Newsletter/Newsletter";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Tomorrow />
      <ProgressSection />
      <Services />
      <Testimonial />
      <Newsletter />
      <Footer />
    </>
  );
}
