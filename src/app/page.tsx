import { Assessment } from "@/components/Assessment";
import { Biography } from "@/components/Biography";
import { Booking } from "@/components/Booking";
import { Coaching } from "@/components/Coaching";
import { Consulting } from "@/components/Consulting";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Insights } from "@/components/Insights";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Coaching />
        <Consulting />
        <Biography />
        <Insights />
        <Assessment />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
