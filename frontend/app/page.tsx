import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import WhyZelvora from "@/components/home/WhyZelvora";
import Programs from "@/components/home/Programs";
import Pricing from "@/components/home/Pricing";
import StudentJourney from "@/components/home/StudentJourney";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />

      <Hero />
      <WhyZelvora />
      <Programs />
      <Pricing />
      <StudentJourney />
      <Testimonials />
      <FAQ />

      <Footer />
    </main>
  );
}