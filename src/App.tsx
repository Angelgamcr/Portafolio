import { downloadFile } from "./libs/downloadPDF";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingButton } from "./components/FloatingButton";
import { AboutSection } from "./common/AboutSection";
import { ExperienceSection } from "./common/Experience/ExperienceSection";
import { SkillSection } from "./common/Skill/SkillSection";
import { EducationSection } from "./common/EducationSection";
import { ContactSection } from "./common/ContactSection";
import { HomeSection } from "./common/HomeSection";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ArrowUp, MessageCircle } from "lucide-react";
import FeaturedProjects from "./common/FeaturedProjects";

function App() {
  const { activeId, scrollToSection } = useActiveSection();

  return (
    <>
      <div className="relative min-h-dvh bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300 ">
        
        {/* Boton flotante para escribir por WhatsApp */}
        <FloatingButton
          onClick={() =>
            window.open(
              "https://wa.me/50686456671",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >  
          <MessageCircle size={24} className="text-white dark:text-slate-200" />
        </FloatingButton>

        {/* Boton flotante para ir al inicio */}
        <FloatingButton
          className={`${activeId === "home" ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}
          positionClassName="right-4 bottom-20"
          onClick={() => scrollToSection("home")}
        >  
          <ArrowUp size={24} className="text-white dark:text-slate-200" />
        </FloatingButton>

        {/* Home Section */}
        <HomeSection />

        {/* Navigation */}
        <Header />

        {/* About Section */}
        <AboutSection />

        {/* Projects Section */}
        <FeaturedProjects />

        {/* Experience Section */}
        <ExperienceSection />

        {/* Skills Section */}
        <SkillSection />

        {/* Education & Certifications */}
        <EducationSection />

        {/* Contact CTA */}
        <ContactSection downloadFile={downloadFile} />

        {/* Footer */}
        <Footer />
        
      </div>
    </>
  );
}

export default App;
