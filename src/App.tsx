import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WebProjects from "@/components/WebProjects";
import DevProjects from "@/components/DevProjects";
import Stack from "@/components/Stack";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Spotlight from "@/components/Spotlight";
import CommandPalette from "@/components/CommandPalette";

export default function App() {
  return (
    <>
      <Spotlight />
      <Nav />
      <main>
        <Hero />
        <WebProjects />
        <DevProjects />
        <Stack />
        <Process />
        <Contact />
      </main>
      <CommandPalette />
    </>
  );
}
