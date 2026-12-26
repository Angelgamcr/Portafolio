import SectionLayout from "@/components/SectionLayout";
import { useAppStore } from "@/hooks/useAppStore";
import {
  ExternalLink,
  Search
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";

type ProjectCategory = "Web" | "Full Stack" | "APIs" | "Otros";

interface Project {
  id: number;
  name: string;
  descriptionKey: string;
  category: ProjectCategory;
  mobileImage: string;
  desktopImage: string;
  technologies: string[];
  demoUrl: string;
  githubUrl?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Huddle App",
    category: "Web",
    descriptionKey: "featured.huddleDescription",
    mobileImage: "projects/huddle-app-mobile.webp",
    desktopImage: "projects/huddle-app-pc.webp",
    technologies: ["React", "TypeScript", "CSS", "Vercel", "Supabase"],
    demoUrl: "https://v0-huddle-app.vercel.app/",
    featured: true,
  },
  {
    id: 2,
    name: "La Pollera",
    category: "Web",
    descriptionKey: "featured.polleraDescription",
    mobileImage: "projects/la-pollera-mobile.webp",
    desktopImage: "projects/la-pollera-pc.webp",
    technologies: ["React", "JavaScript", "CSS"],
    demoUrl: "https://la-pollera.netlify.app/",
    featured: true,
  },
  {
    id: 3,
    name: "Landing Restaurant",
    category: "Web",
    descriptionKey: "featured.landingRestaurantDescription",
    mobileImage: "projects/landing-restaurant-mobile.webp",
    desktopImage: "projects/landing-restaurant-pc.webp",
    technologies: ["React", "JavaScript", "CSS"],
    demoUrl: "https://landing-casa-oliva.vercel.app/",
    featured: true,
  },
  {
    id: 4,
    name: "BizTrack",
    category: "Full Stack",
    descriptionKey: "featured.bizTrackDescription",
    mobileImage: "projects/biztrack-mobile.webp",
    desktopImage: "projects/biztrack-pc.webp",
    technologies: ["React", "TypeScript", "Node.js"],
    demoUrl: "https://biztrack-cr.netlify.app/",
    featured: true,
  },
];
const filters = ["Todos", "Web", "Full Stack", "APIs", "Otros"] as const; // eslint-disable-line @typescript-eslint/no-unused-vars
type Filter = (typeof filters)[number];

export default function FeaturedProjects() {
  const { t } = useAppStore();
  const [activeFilter, /*setActiveFilter*/] = useState<Filter>("Todos");
  const [search,/* setSearch*/] = useState("");

  // const getFilterLabel = (filter: Filter) => {
  //   const labels: Record<Filter, string> = {
  //     Todos: t("featured.filters.all"),
  //     Web: t("featured.filters.web"),
  //     "Full Stack": t("featured.filters.fullStack"),
  //     APIs: t("featured.filters.apis"),
  //     Otros: t("featured.filters.other"),
  //   };

  //   return labels[filter];
  // };

  const getCategoryLabel = useCallback((category: ProjectCategory) => {
    const labels: Record<ProjectCategory, string> = {
      Web: t("featured.filters.web"),
      "Full Stack": t("featured.filters.fullStack"),
      APIs: t("featured.filters.apis"),
      Otros: t("featured.filters.other"),
    };

    return labels[category];
  }, [t]);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeFilter === "Todos" ||
        project.category === activeFilter;

      const searchContent = [
        project.name,
        t(project.descriptionKey),
        getCategoryLabel(project.category),
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!normalizedSearch ||
          searchContent.includes(normalizedSearch))
      );
    });
  }, [activeFilter, search, t, getCategoryLabel]);

  return (
    <SectionLayout
      id="proyectos"
      className="bg-gradient-to-br from-slate-300/50 to-slate-300/30 transition-colors duration-300 dark:from-slate-950 dark:to-slate-900"
    // className="bg-white dark:bg-slate-800/50 transition-colors duration-300"

    >

      <div className="relative mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>

            <div className="mb-4 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
            <h2 className="mb-8 text-4xl font-bold text-slate-900 dark:text-white">
              {t("featured.title")}{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                {t("featured.featured")}
              </span>
            </h2>
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {t("featured.subtitle")}
            </p>
          </div>

          {/* FILTERS PARA PROJECTS */}
          {/* <div className="flex flex-col gap-3">
            <div
              className="flex flex-wrap gap-2"
              aria-label={t("featured.filters.label")}
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    activeFilter === filter
                      ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-500/20"
                      : "border-slate-300 bg-slate-100 text-slate-600 hover:border-violet-500 hover:text-violet-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-violet-500 dark:hover:text-white"
                  }`}
                >
                  {filter === "Todos" && (
                    <LayoutGrid size={13} className="mr-1 inline" />
                  )}
                  {getFilterLabel(filter)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-4 py-2.5 dark:border-white/10 dark:bg-slate-900">
              <Search size={16} className="text-slate-500" />
              <input
                type="text"
                placeholder={t("featured.searchPlaceholder")}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 dark:text-white"
              />
            </div>
          </div> */}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-[0_15px_50px_rgba(124,58,237,0.15)] dark:border-white/10 dark:bg-[#11172a]"
            >
              <div className="relative aspect-video overflow-hidden border-b border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex h-7 items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 dark:border-slate-800 dark:bg-slate-900">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {project.demoUrl ?? t("showcase.webProjectFallback")}
                  </span>
                </div>
                <picture>
                  <source
                    media="(min-width: 768px)"
                    srcSet={project.desktopImage}
                    type="image/webp"
                  />
                  <img
                    src={project.mobileImage}
                    alt={`${t("featured.imageAlt", { name: project.name })}`}
                    loading="lazy"
                    className="h-[calc(100%-1.75rem)] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent dark:from-[#11172a]/80" />

                <span className="absolute right-4 top-10 rounded-full border border-white/20 bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                  {getCategoryLabel(project.category)}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
                  {project.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {t(project.descriptionKey)}
                </p>

                <div className="mt-5 flex min-h-14 flex-wrap content-start gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] font-medium text-slate-700 dark:border-white/5 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 px-3 py-3 text-xs font-bold text-white transition-all hover:brightness-110"
                  >
                    <ExternalLink size={15} />
                    {t("featured.visit")}
                  </a>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("featured.codeAria", {
                        name: project.name,
                      })}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 px-3 py-3 text-xs font-bold text-slate-700 transition-all hover:border-violet-400 hover:bg-violet-500/10 dark:border-white/20 dark:text-white"
                    >
                      <img
                        src={`icons/Github/GitHub_Invertocat_White_Clearspace.svg`}
                        alt={'GitHub'}
                        className={`h-6 w-6 min-h-[21px] min-w-[21px] object-contain`}
                        decoding="async"
                      />
                      {t("featured.code")}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100 p-12 text-center dark:border-white/10 dark:bg-slate-900">
            <Search
              className="mx-auto mb-3 text-slate-500"
              size={30}
            />
            <p className="text-slate-600 dark:text-slate-400">
              {t("featured.empty")}
            </p>
          </div>
        )}
      </div>
    </SectionLayout>
  );
}