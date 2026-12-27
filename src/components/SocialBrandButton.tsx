import { useAppStore } from "@/hooks/useAppStore";

export type BrandName = "github" | "linkedin";
export type BrandVariant = "mark" | "lockup";


const BRAND_ASSETS = {
  github: {
    label: "common.githubProfile",
    alt: "GitHub",
    mark: {
      size: "h-8 w-8 min-w-8 min-h-8",
      dark: `icons/github/GitHub_Invertocat_White_Clearspace.svg`, // tema dark -> logo blanco
      light: `icons/github/GitHub_Invertocat_Black_Clearspace.svg`, // tema white -> logo oscuro
    },
    lockup: {
      size: "h-6 w-6 min-w-6 min-h-6",
      dark: `icons/github/GitHub_Lockup_White_Clearspace.svg`,
      light: `icons/github/GitHub_Lockup_Black_Clearspace.svg`,
    },
  },
  linkedin: {
    label: "common.linkedinProfile",
    alt: "LinkedIn",
    mark: {
      size: "h-7 w-7 min-w-7 min-h-7",
      dark: `icons/linkedin/LI-In-Bug.png`,
      light: `icons/linkedin/LI-In-Bug.png`,
    },
    lockup: {
      size: "h-5 w-5 min-w-5 min-h-5",
      dark: `icons/linkedin/LI-Logo.png`,
      light: `icons/linkedin/LI-Logo.png`,
    },
  },
} as const;

interface SocialBrandButtonProps {
  brand: BrandName;
  href: string;
  /** "mark" = solo logo | "lockup" = logo + texto de marca */
  variant?: BrandVariant;
  /** Muestra estilo de botón con borde y fondo (ideal para CTAs) */
  asButton?: boolean;
  className?: string;
}

export function SocialBrandButton({
  brand,
  href,
  variant = "mark",
  asButton = false,
  className = "",
}: SocialBrandButtonProps) {
  const { theme, t } = useAppStore();
  const asset = BRAND_ASSETS[brand];
  const size = asset[variant].size;
  const src = asset[variant][theme];

  // Reglas de marca aplicadas:
  // - Alto contraste según tema (sin sombras, degradados ni filtros CSS).
  // - LinkedIn: altura mínima de 21px y clear space >= tamaño del [in].
  // - GitHub: Invertocat o lockup sin distorsionar proporciones.
  const imgSizeClass =
    variant === "lockup"
      ? "w-auto object-contain"
      : "object-contain";

  const surfaceClass = asButton
    ? "border-2 border-neutral-300 bg-white hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800 p-2"
    : // Área de respeto (clear space) para el modo solo logo
    "p-3 hover:opacity-85";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(asset.label)}
      className={`inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2
        ${surfaceClass} 
        ${className}
        `}
    >
      <img
        src={src}
        alt={asset.alt}
        // width={20}
        // height={20}
        className={`${imgSizeClass} ${size}`}
        decoding="async"
      />
    </a>
  );
}