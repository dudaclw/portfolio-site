import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WebProjects from "@/components/WebProjects";
import DevProjects from "@/components/DevProjects";
import Stack from "@/components/Stack";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WebProjects />
        <DevProjects />
        <Stack />
        <Process />
        <Contact />
      </main>
    </>
  );
}
