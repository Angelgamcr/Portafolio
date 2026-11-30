import { Download, Github, Linkedin } from "lucide-react";
import { useAppStore } from "@/hooks/useAppStore";
import SectionLayout from "@/components/SectionLayout";
import { Button, ButtonColor } from "@/components/Button";

interface ContactSectionProps {
  downloadFile: () => void;
}

export function ContactSection({ downloadFile }: ContactSectionProps) {
  const { t } = useAppStore();

  return (
    <SectionLayout
      id="contact"
      className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white"
      classNameDiv="max-w-4xl text-center"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        {t("contact.title")}
      </h2>
      <p className="text-xl text-slate-300 dark:text-slate-400 mb-12">
        {t("contact.subtitle")}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">

        {/* Boton de Github */}
        <Button
          color={ButtonColor.BLUE}
          tag={'a'}
          href="https://linkedin.com/in/angelgamcr"
        >
          <Linkedin size={20} />
          {t("contact.linkedin")}
        </Button>

        {/* Boton de Github */}
        <Button
          color={ButtonColor.LIGHT}
          tag={'a'}
          href="https://github.com/angelgamcr"
        >
          <Github size={20} />
          {t("contact.github")}
        </Button>
      
        {/* Boton de descargar CV */}
        <Button
          onClick={downloadFile}
          color={ButtonColor.TRANSPARENT}
        >
          <Download size={20} />
          {t("contact.download")}
        </Button>

      </div>

    </SectionLayout>
  );
}
