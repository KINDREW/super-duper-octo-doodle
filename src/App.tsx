import { Navbar } from "./features/layout/Navbar";
import { Footer } from "./features/layout/Footer";
import { Hero } from "./features/home/Hero";
import { Marquee } from "./features/home/Marquee";
import { PhotoStrip } from "./features/home/PhotoStrip";
import { HowItWorks } from "./features/home/HowItWorks";
import { CourtsSection } from "./features/courts/CourtsSection";
import { Pricing } from "./features/home/Pricing";
import { FAQ } from "./features/home/FAQ";
import { Contact } from "./features/home/Contact";
import { BookingModal } from "./features/booking/BookingModal";

function Divider() {
  return <div className="border-t border-white/[0.08]" />;
}

export default function App() {
  return (
    <div className="bg-ink min-h-screen">
      <Navbar />
      <Hero />
      <br />
      <br />

      <PhotoStrip />
      <Marquee />
      <HowItWorks />
      <Divider />
      <CourtsSection />
      <Divider />
      <Pricing />
      <Divider />
      <FAQ />
      <Divider />
      <Contact />
      <Footer />
      <BookingModal />
    </div>
  );
}
