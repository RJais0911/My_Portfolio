import { projectData } from '../data/manageData';

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-[#F7FAFF] to-white dark:from-[#020B24] dark:to-[#081B44]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="bg-gradient-to-r from-[#005CFF] to-[#00C1FF] dark:from-[#00E1FF] dark:to-[#005CFF] bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#005CFF] to-[#00C1FF] dark:from-[#00E1FF] dark:to-[#005CFF] mx-auto rounded-full"></div>
          <p className="max-w-3xl mx-auto mt-6 text-gray-600 dark:text-gray-300 leading-relaxed">
            A few selected projects that reflect my work in frontend architecture, API integration, secure authentication, and AI-assisted workflows.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projectData.map((project, index) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-3xl border border-gray-200/80 dark:border-[#00E1FF]/15 bg-white/90 dark:bg-[#082B70]/50 p-6 md:p-7 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#00C1FF] hover:shadow-[0_0_40px_rgba(0,225,255,0.25)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#005CFF]/5 via-transparent to-[#00E1FF]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-5">
                  <div>
                    <div className="mb-3 inline-flex items-center rounded-full bg-[#005CFF]/10 px-3 py-1 text-xs font-semibold text-[#005CFF] dark:bg-[#00E1FF]/10 dark:text-[#00E1FF]">
                      Project 0{index + 1}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-[#005CFF] dark:group-hover:text-[#00E1FF] transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <span className="inline-flex w-fit rounded-full border border-[#00C1FF]/20 bg-[#00C1FF]/10 px-3 py-1 text-xs font-semibold text-[#005CFF] dark:text-[#00E1FF]">
                    {project.period}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 transition-colors duration-300 group-hover:border-[#00C1FF]/30 group-hover:text-[#005CFF] dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:group-hover:text-[#00E1FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="space-y-3">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-[#005CFF] to-[#00C1FF] dark:from-[#00E1FF] dark:to-[#005CFF] shadow-[0_0_10px_rgba(0,225,255,0.45)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}