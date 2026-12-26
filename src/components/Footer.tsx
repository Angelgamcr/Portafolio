import { useAppStore } from "@/hooks/useAppStore";
import { Mail } from "lucide-react";


export function Footer() {
	const { t } = useAppStore();
	const currentYear = new Date().getFullYear();

	return (
		<section
			id="footer"
			className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white py-10 text-center"
		>
			<footer className="space-y-4">
				<div className="flex flex-col sm:flex-row gap-2 sm:gap-6 justify-center items-center text-slate-300 dark:text-slate-400">
					<a
						aria-label={t("common.sendEmail")}
						href="mailto:angelgamcr@gmail.com"
						className="flex items-center gap-2 hover:text-white transition"
					>
						<Mail size={20} />
						angelgamcr@gmail.com
					</a>
					<span className="hidden sm:block">•</span>

					<a
						href="tel:+50686456671"
						className="flex items-center gap-2 hover:text-white transition"
					>
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
						>
							<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
						</svg>
						+506 8645 6671
					</a>
					<span className="hidden sm:block">•</span>
					<span>Costa Rica</span>
				</div>

				<p className="text-slate-400 dark:text-slate-500 text-sm">
					{t("footer.builtWith")}
				</p>

				<div className="mx-auto flex max-w-5xl flex-col">
					<p className="text-sm text-slate-200 dark:text-slate-300">
						© 2025-{currentYear} Ángel Gamboa. {t("footer.rightsReserved")}
					</p>
				</div>
			</footer>
		</section>
	);
}