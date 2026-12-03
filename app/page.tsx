import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { Experience } from "@/components/experience";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { HowIBuild } from "@/components/how-i-build";
import { Statement } from "@/components/statement";
import { Stack } from "@/components/stack";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { LenisProvider } from "@/components/lenis-provider";
import { Thread } from "@/components/thread";

export default function Page() {
  return (
    <LenisProvider>
      <Nav />
      <main className="relative">
        <Thread />
        <Hero />
        <SelectedWork />
        <Experience />
        <Services />
        <Testimonials />
        <Statement />
        <HowIBuild />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </LenisProvider>
  );
}
