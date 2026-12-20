import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Location } from "@/components/sections/location";
import { Menu } from "@/components/sections/menu";
import { Reservation } from "@/components/sections/reservation";
import { Story } from "@/components/sections/story";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Story />
        <WhyUs />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </>
  );
}
