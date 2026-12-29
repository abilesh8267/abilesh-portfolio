import { SKILLS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full bg-[#F8F7FB] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#6D28D9] tabular-nums">03.</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
            >
              Technical Skills
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#564E6B]">
              An honest overview of the programming languages and core domains I study and build
              with today.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#E6E0F0] border-y border-[#E6E0F0]">
              {SKILLS.map((skill) => (
                <li
                  key={skill.name}
                  className="grid grid-cols-1 gap-4 py-6 transition-colors duration-150 sm:grid-cols-12 sm:items-center sm:gap-6 md:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-xs text-[#726A87] tabular-nums">
                      {skill.index}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-[#171324]">
                        {skill.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#6D28D9]">{skill.level}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#564E6B] sm:col-span-5">
                    {skill.description}
                  </p>

                  {/* Honest 4-segment visual meter — no fabricated percentage claims */}
                  <div
                    className="flex items-center gap-1.5 sm:col-span-2 sm:justify-end"
                    aria-label={`${skill.name} proficiency: ${skill.level}`}
                  >
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        aria-hidden="true"
                        className={`h-1.5 w-5 rounded-full transition-colors ${
                          step <= skill.strengthSteps ? 'bg-[#6D28D9]' : 'bg-[#E2DAF0]'
                        }`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
