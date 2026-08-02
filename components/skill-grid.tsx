const DEVICON_BASE_URL =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

interface Skill {
  title: string;
  img: string;
}

interface SkillGridProps {
  title: string;
  skills: Skill[];
}

export function SkillGrid({ title, skills }: SkillGridProps) {
  return (
    <div>
      <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-4 sm:mb-6 underline decoration-teal-400">
        {title}
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 sm:gap-6">
        {skills.map(({ title: skillTitle, img }) => (
          <div
            key={skillTitle}
            className="flex flex-col items-center p-3 sm:p-4 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-lg hover:border-teal-400/50 transition-all duration-300 group"
          >
            <img
              src={img.startsWith('http') ? img : `${DEVICON_BASE_URL}${img}`}
              alt={`${skillTitle} logo`}
              className="size-11 mb-2 group-hover:scale-110 transition-transform"
            />
            <span className="text-xs sm:text-xs text-slate-300 text-center font-medium">
              {skillTitle}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
