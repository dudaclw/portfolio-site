import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import ServiceTable from "@/components/ServiceTable";
import ProcessSteps from "@/components/ProcessSteps";
import Apps from "@/components/Apps";
import About from "@/components/About";
import Faq from "@/components/Faq";
import BriefingForm from "@/components/BriefingForm";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function App() {
  return (
    <>

      <Header />
      <main>
        <Hero />
        <ProjectGrid />
        <ServiceTable />
        <Apps />
        <ProcessSteps />
        <About />
        <Faq />
        <BriefingForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
