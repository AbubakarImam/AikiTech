import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Architecture } from "@/components/Architecture";
import { TechStack } from "@/components/TechStack";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white font-sans selection:bg-amber-500 selection:text-zinc-950">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Architecture />
        <TechStack />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
