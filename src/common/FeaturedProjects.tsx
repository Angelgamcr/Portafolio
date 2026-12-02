import { useMemo, useState } from "react";
import {
    ExternalLink,
    Github,
    Search,
    LayoutGrid,
} from "lucide-react";
import SectionLayout from "@/components/SectionLayout";
import { useAppStore } from "@/hooks/useAppStore";

type ProjectCategory = "Web" | "Full Stack" | "APIs" | "Otros";

interface Project {
    id: number;
    name: string;
    description: string;
    category: ProjectCategory;
    image: string;
    technologies: string[];
    demoUrl: string;
    githubUrl?: string;
    featured?: boolean;
}

const projects: Project[] = [
    // {
    //     id: 1,
    //     name: "Portafolio",
    //     category: "Web",
    //     description:
    //         "Sitio personal para presentar proyectos, experiencia y servicios.",
    //     image: "/projects/portfolio.webp",
    //     technologies: ["React", "TypeScript", "CSS"],
    //     demoUrl: "https://angelgamcr.github.io/Portafolio/",
    //     featured: true,
    // },
    {
        id: 2,
        name: "La Pollera",
        category: "Web",
        description:
            "Sitio web para un restaurante, con información y presentación de su oferta.",
        image: "projects/la-pollera.png",
        technologies: ["React", "JavaScript", "CSS"],
        demoUrl: "https://la-pollera.netlify.app/",
        featured: true,
    },
    {
        id: 3,
        name: "Landing Restaurant",
        category: "Web",
        description:
            "Landing page para presentar un restaurante y atraer a sus clientes.",
        image: "projects/landing-restaurant.png",
        technologies: ["React", "JavaScript", "CSS"],
        demoUrl: "https://landing-restaurant-tau.vercel.app/",
        featured: true,
    },
    {
        id: 4,
        name: "BizTrack",
        category: "Full Stack",
        description:
            "Aplicación web para el seguimiento y la gestión de actividades de negocio.",
        image: "projects/biztrack.png",
        technologies: ["React", "TypeScript", "Node.js"],
        demoUrl: "https://biztrack-beta.netlify.app/",
        featured: true,
    },
];

const filters = ["Todos", "Web", "Full Stack", "APIs", "Otros"] as const;

type Filter = (typeof filters)[number];

export default function FeaturedProjects() {
    const { t } = useAppStore();
    const [activeFilter, setActiveFilter] = useState<Filter>("Todos");
    const [search, setSearch] = useState("");

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesCategory = activeFilter === "Todos" || project.category === activeFilter;


            const searchContent = [
                project.name,
                project.description,
                project.category,
                ...project.technologies,
            ]
                .join(" ")
                .toLowerCase();

            const matchesSearch = searchContent.includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });


    }, [activeFilter, search]);

    return (
        <SectionLayout id="proyectos"   >
            {/* <section    id="proyectos"    className="relative overflow-hidden bg-[#080b18] py-24 text-white"  > */}
            {/* Background effects */}
            \<div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-700/10 blur-[120px]" />


            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

                {/* Header */}
                <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <div className="mb-4 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
                            Proyectos{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                                Destacados
                            </span>
                        </h2>
                        <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                            Descubre algunas de las aplicaciones y soluciones que he desarrollado.
                        </p>

                    </div>

                    {/* Filters and search */}
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap gap-2">
                            {filters.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${activeFilter === filter
                                        ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-500/20"
                                        : "border-white/10 bg-slate-900 text-slate-400 hover:border-violet-500 hover:text-white"
                                        }`}
                                >
                                    {filter === "Todos" && (
                                        <LayoutGrid size={13} className="mr-1 inline" />
                                    )}
                                    {filter}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-4 py-2.5">
                            <Search size={16} className="text-slate-500" />

                            <input
                                type="text"
                                placeholder="Buscar proyecto..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <article
                            key={project.id}
                            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#11172a] transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-[0_15px_50px_rgba(124,58,237,0.15)]"
                        >
                            {/* Project image */}
                            <div className="relative h-56 overflow-hidden bg-slate-800">
                                <img
                                    src={project.image}
                                    alt={`Captura de ${project.name}`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#11172a]/80 to-transparent" />

                                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                                    {project.category}
                                </span>
                            </div>

                            {/* Project information: CARD */}
                            <div className="p-5">
                                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-violet-400">
                                    {project.name}
                                </h3>

                                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-5 flex min-h-14 flex-wrap content-start gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-full border border-white/5 bg-slate-800 px-3 py-1.5 text-[11px] font-medium text-slate-300"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div className="mt-5 flex gap-3 border-t border-white/10 pt-4">
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 px-3 py-3 text-xs font-bold text-white transition-all hover:brightness-110"
                                    >
                                        <ExternalLink size={15} />
                                        Visitar sitio web
                                    </a>

                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Ver código de ${project.name}`}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-3 text-xs font-bold text-white transition-all hover:border-violet-400 hover:bg-violet-500/10"
                                        >
                                            <Github size={15} />
                                            Ver código
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Empty state */}
                {filteredProjects.length === 0 && (
                    <div className="rounded-2xl border border-white/10 bg-slate-900 p-12 text-center">
                        <Search className="mx-auto mb-3 text-slate-500" size={30} />
                        <p className="text-slate-400">
                            No se encontraron proyectos.
                        </p>
                    </div>
                )}
            </div>
            {/* </section> */}
        </SectionLayout>


    );
}
