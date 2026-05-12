"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Courses from "@/components/Courses";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <main className="bg-background text-text-primary overflow-x-hidden">
      <Cursor />
      <Nav />
      <Hero />
      <Philosophy />
      <Courses />
      <Experience />
      <About />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
