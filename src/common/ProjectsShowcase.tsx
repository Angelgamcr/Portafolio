import React, { useState } from "react";

export type ProjectCategory = "All" | "Web Apps" | "SaaS & APIs" | "Frontend";

export interface WebProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
}

const PROJECTS: WebProject[] = [
  {
    id: "biztrack",
    title: "Biztrack",
    category: "SaaS & APIs",
    year: "2026",
    summary:
      "Plataforma web para organizar y dar seguimiento a la información y operaciones de un negocio desde un solo lugar.",
    challenge:
      "Presentar la información del negocio de forma clara y facilitar el seguimiento de sus actividades diarias.",
    solution:
      "Aplicación centralizada con una interfaz responsive, secciones organizadas y componentes reutilizables.",
    highlights: [
      "Información del negocio organizada en un solo espacio",
      "Diseño adaptable a escritorio, tablet y móvil",
      "Navegación clara para consultar y gestionar datos",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    imageUrl: "projects/biztrack.png",
  },
  {
    id: "la-pollera",
    title: "La Pollera",
    category: "Web Apps",
    year: "2026",
    summary:
      "Sitio web para La Pollera, diseñado para presentar el negocio y facilitar a sus clientes el acceso a su información.",
    challenge:
      "Comunicar la identidad del negocio y mostrar su contenido de manera atractiva y sencilla desde cualquier dispositivo.",
    solution:
      "Experiencia web responsive con secciones claras, presentación visual cuidada y navegación intuitiva.",
    highlights: [
      "Presentación clara de la identidad y oferta del negocio",
      "Diseño adaptable a móviles y pantallas grandes",
      "Interfaz sencilla para encontrar información rápidamente",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "projects/la-pollera.png",
  },
];

const CATEGORIES: ProjectCategory[] = ["All", "SaaS & APIs", "Web Apps", "Frontend"];

export const ProjectsShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<WebProject | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-sm font-medium uppercase tracking-wider text-sky-400">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-1">
            Proyectos y sitios web realizados
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Selección de aplicaciones web, plataformas y sitios construidos con enfoque en
            arquitectura mantenible, rendimiento y buena experiencia de uso.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-sky-500 text-slate-950"
                    : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden flex flex-col hover:border-sky-500/50 transition"
          >
            {/* Mockup de ventana web */}
            <div className="relative aspect-video bg-slate-950 border-b border-slate-800 overflow-hidden">
              <div className="h-7 px-3 bg-slate-900 border-b border-slate-800 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                <span className="ml-2 text-[11px] text-slate-400 truncate">
                  {project.liveUrl ?? "proyecto-web"}
                </span>
              </div>
              <img
                src={project.imageUrl}
                alt={`Vista previa de ${project.title}`}
                className="w-full h-[calc(100%-1.75rem)] object-cover object-top group-hover:scale-[1.02] transition duration-300"
              />
            </div>

            {/* Contenido */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-slate-800 text-sky-300 font-medium">
                    {project.category}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  {project.summary}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Acciones */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setActiveProject(project)}
                  className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition"
                >
                  Ver detalles
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition"
                  >
                    Visitar web
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto text-sm text-slate-400 hover:text-white transition"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal de caso de estudio */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs text-sky-400 font-medium">
                  {activeProject.category} • {activeProject.year}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="text-slate-400 hover:text-white text-lg px-2"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <h4 className="font-semibold text-white mb-1">Reto</h4>
                <p className="text-slate-300 leading-relaxed">{activeProject.challenge}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <h4 className="font-semibold text-white mb-1">Solución</h4>
                <p className="text-slate-300 leading-relaxed">{activeProject.solution}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Puntos clave</h4>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {activeProject.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold"
                >
                  Abrir sitio web
                </a>
              )}
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium"
                >
                  Ver repositorio
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};