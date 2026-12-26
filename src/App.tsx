import { useActiveSection } from "@/hooks/useActiveSection";
import { ArrowUp, MessageCircle } from "lucide-react";
import { AboutSection } from "./common/AboutSection";
import { ContactSection } from "./common/ContactSection";
import { EducationSection } from "./common/EducationSection";
import { ExperienceSection } from "./common/Experience/ExperienceSection";
import FeaturedProjects from "./common/FeaturedProjects";
import { HomeSection } from "./common/HomeSection";
import { SkillSection } from "./common/Skill/SkillSection";
import { FloatingButton } from "./components/FloatingButton";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useAppStore } from "./hooks/useAppStore";
import { downloadFile } from "./libs/downloadPDF";

function App() {
  const { activeId, scrollToSection } = useActiveSection();
  const { t } = useAppStore();
  return (
    <>
      <div className="relative min-h-dvh bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300 ">

        {/* Boton flotante para escribir por WhatsApp */}
        <FloatingButton
          ariaLabel={t("common.sendWhatsapp")}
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
          ariaLabel={t("nav.home")}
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
