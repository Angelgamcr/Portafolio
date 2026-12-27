import { Button } from "@/components/Button";
import SectionLayout from "@/components/SectionLayout";
import { SocialBrandButton } from "@/components/SocialBrandButton";
import { useAppStore } from "@/hooks/useAppStore";
import { ButtonColor } from "@/types/ButtonColors";
import { Download, Mail } from "lucide-react";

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
    window.open(
      `mailto:angelgamcr@gmail.com?${mailto}`,
      "_blank",
      "noopener,noreferrer"
    );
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

        <SocialBrandButton brand="linkedin" href="https://linkedin.com/in/angelgamcr" variant="lockup" asButton />
        <SocialBrandButton brand="github" href="https://github.com/angelgamcr" variant="lockup" asButton />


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
          <Button
            type="submit"
            name="contactMethod"
            aria-label="Email"
            value="email"
            color={ButtonColor.BLUE}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-md outline-none transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:translate-y-0 dark:bg-blue-500 dark:hover:bg-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-800 sm:w-auto sm:flex-1"
          >
            <Mail size={20} />
            {t("contact.form.submit")}
          </Button>

          {/* Boton de WhatsApp */}
          <Button
            color={ButtonColor.LIGHT}
            type="submit"
            name="contactMethod"
            value="whatsapp"
            className="flex w-full items-center justify-center border border-green-200 !bg-green-50 !text-green-800 !shadow-md outline-none hover:-translate-y-0.5 hover:!border-green-300 hover:!bg-green-100 hover:!shadow-lg focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 active:translate-y-0 dark:!border-green-700 dark:!bg-green-950 dark:!text-green-200 dark:hover:!border-green-600 dark:hover:!bg-green-900 dark:focus-visible:ring-green-400 dark:focus-visible:ring-offset-slate-800 sm:w-auto sm:flex-1"
          >
            <img
              src={"/icons/whatsapp/whatsapp_logo.svg"}
              alt={'Whatsapp'}
              width={24}
              height={24}
              // className={`${imgSizeClass} ${size}`}
              decoding="async"
            />
            {t("contact.whatsapp")}
          </Button>
        </div>
      </form>

    </SectionLayout>
  );
}
