import { softSkillsData } from '../data/manageData';

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="py-20 bg-gradient-to-b from-[#E7EBF0] to-white dark:from-[#082B70] dark:to-[#020B24]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Soft <span className="bg-gradient-to-r from-[#005CFF] to-[#00C1FF] dark:from-[#00E1FF] dark:to-[#005CFF] bg-clip-text text-transparent">Skills</span>
        </h2>

        <div className="h-1 w-24 bg-gradient-to-r from-[#005CFF] to-[#00C1FF] dark:from-[#00E1FF] dark:to-[#005CFF] mx-auto mb-8 rounded-full"></div>

        <p className="max-w-3xl mx-auto text-center text-gray-600 dark:text-gray-300 leading-relaxed mb-12">
          {softSkillsData.description}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          {softSkillsData.skills.map((skill) => (
            <article
              key={skill.name}
              className="group relative overflow-hidden rounded-3xl border border-gray-200 dark:border-[#00E1FF]/20 bg-white/80 dark:bg-[#082B70]/50 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:border-[#00C1FF] hover:shadow-[0_0_35px_rgba(0,225,255,0.28)] dark:hover:border-[#00E1FF]"
            >
              <img
                src={skill.image}
                alt={skill.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(event) => {
                  event.currentTarget.src = `https://dummyimage.com/900x1200/0b2447/ffffff&text=${encodeURIComponent(skill.name)}`;
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#020B24]/90 via-[#020B24]/40 to-transparent transition-opacity duration-500 group-hover:from-[#020B24]/95 group-hover:via-[#020B24]/55" />

              <div className="absolute inset-0 opacity-0 bg-gradient-to-br from-[#005CFF]/20 via-transparent to-[#00E1FF]/20 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10 flex h-60 flex-col justify-end p-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-white/15">
                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#00E1FF]">
                    {skill.name}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}