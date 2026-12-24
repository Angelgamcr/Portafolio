import { Button } from "@/components/Button";
import SectionLayout from "@/components/SectionLayout";
import { useAppStore } from "@/hooks/useAppStore";
import { ButtonColor } from "@/types/ButtonColors";
import { Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";

interface ContactSectionProps {
  downloadFile: () => void;
}

export function ContactSection({ downloadFile }: ContactSectionProps) {
  const { t } = useAppStore();

  function getContactMessage(formData: FormData) {
    const subject = String(formData.get("subject"));
    const body = [
      `${t("contact.form.name")}: ${formData.get("name")}`,
      `${t("contact.form.email")}: ${formData.get("email")}`,
      `${t("contact.form.phone")}: ${formData.get("phone")}`,
      `${t("contact.form.subject")}: ${subject}`,
      "",
      `${t("contact.form.detail")}:`,
      formData.get("detail"),
    ].join("\n");

    return { subject, body };
  }

  function handleContactSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const { subject, body } = getContactMessage(new FormData(event.currentTarget));
    const submitter = (event.nativeEvent as SubmitEvent).submitter;

    if (submitter?.getAttribute("value") === "whatsapp") {
      const message = new URLSearchParams({ text: body });

      window.open(
        `https://wa.me/50686456671?${message.toString()}`,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    const mailto = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    console.log(mailto);
    window.location.href = `mailto:angelgamcr@gmail.com?${mailto}`;
  }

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

      <form
        onSubmit={handleContactSubmit}
        className="mt-14 mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-left text-slate-900 shadow-xl transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:p-8"
      >
        <h3 className="text-2xl font-bold">
          {t("contact.form.title")}
        </h3>
        <hr className="my-6 border-slate-200 dark:border-slate-700" />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            {t("contact.form.name")}
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </label>
          <label className="block text-sm font-medium">
            {t("contact.form.email")}
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </label>
          <label className="block text-sm font-medium">
            {t("contact.form.phone")}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </label>
          <label className="block text-sm font-medium">
            {t("contact.form.subject")}
            <input
              name="subject"
              type="text"
              required
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </label>
          <label className="block text-sm font-medium sm:col-span-2">
            {t("contact.form.detail")}
            <textarea
              name="detail"
              rows={5}
              required
              className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </label>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="submit"
            name="contactMethod"
            value="email"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-xl sm:w-auto"
          >
            <Mail size={20} />
            {t("contact.form.submit")}
          </button>

          {/* Boton de WhatsApp */}
          <Button
            color={ButtonColor.GREEN}
            type="submit"
            name="contactMethod"
            value="whatsapp"
          >
            <MessageCircle size={20} />
            {t("contact.whatsapp")}
          </Button>
        </div>
      </form>

    </SectionLayout>
  );
}
