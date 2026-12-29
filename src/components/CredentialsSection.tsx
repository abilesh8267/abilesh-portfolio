import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="w-full bg-[#F8F7FB] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Certifications */}
        <div
          id="certifications"
          className="grid grid-cols-1 gap-10 scroll-mt-24 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#6D28D9] tabular-nums">05.</p>
            <h2
              id="credentials-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
            >
              Certifications
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#564E6B]">
              Verified foundational coursework completed through Infosys.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl bg-white p-7 shadow-[0_12px_32px_-20px_rgba(46,16,101,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFB] text-[#6D28D9]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#726A87] tabular-nums">
                      {cert.index}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#6D28D9]">{cert.issuer}</p>
                  <h3 className="mt-1 font-display text-xl font-medium text-[#171324]">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#564E6B]">{cert.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div
          id="achievements"
          aria-labelledby="achievements-heading"
          className="mt-20 border-t border-[#E6E0F0] pt-20 scroll-mt-24 md:mt-24 md:pt-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6D28D9] tabular-nums">06.</p>
              <h2
                id="achievements-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
              >
                Achievements
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#564E6B]">
                National hackathon participation and collaborative engineering experience.
              </p>
            </div>

            <div className="lg:col-span-8">
              {ACHIEVEMENTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white p-8 shadow-[0_12px_32px_-20px_rgba(46,16,101,0.12)] md:p-10"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EFFB] text-[#6D28D9]">
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-[#6D28D9]">
                          {item.role}
                          <span aria-hidden="true" className="mx-2 text-[#C4B5FD]">
                            ·
                          </span>
                          <span className="font-mono tabular-nums text-[#726A87]">
                            {item.year}
                          </span>
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#171324]">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-[60ch] text-[0.96rem] leading-[1.7] text-[#564E6B]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
