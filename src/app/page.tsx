import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Entrance } from "@/components/entrance";
import { Hero } from "@/components/sections/hero";
import { Signature } from "@/components/sections/signature";
import { Universe } from "@/components/sections/universe";
import { Build } from "@/components/sections/build";
import { Cases } from "@/components/sections/cases";
import { Research } from "@/components/sections/research";
import { About } from "@/components/sections/about";
import { Community } from "@/components/sections/community";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Entrance />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Signature />
        <Universe />
        <Build />
        <Cases />
        <Research />
        <About />
        <Community />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
