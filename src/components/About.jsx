import { useState } from 'react';
import { Briefcase, GraduationCap, Repeat } from 'lucide-react';
import {
  educationData,
  experienceData,
  profileData,
  statsData,
} from '../data/portfolioData';

export default function About() {
  const [altPose, setAltPose] = useState(false);

  return (
    <>
      <section
        id="about"
        className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Foto Studio Interaktif (2 Pose) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setAltPose((prev) => !prev)}
              onMouseEnter={() => setAltPose(true)}
              onMouseLeave={() => setAltPose(false)}
              aria-label="Ganti pose foto Dio Faiz Rizqullah"
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-emerald-400/30 bg-[#071510] text-left shadow-[0_20px_50px_rgba(16,185,129,0.12)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/dio-crossed.jpg"
                  alt="Dio Faiz Rizqullah pose bersidekap"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    altPose ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <img
                  src="/images/dio-pointing.jpg"
                  alt="Dio Faiz Rizqullah pose menunjuk ke depan"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    altPose ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030A07] via-[#030A07]/60 to-transparent" />
              </div>

              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-emerald-50">
                    {profileData.name}
                  </p>
                  <p className="text-xs text-emerald-300">
                    {altPose ? 'Siap Berkarya & Berdampak' : 'S1 Teknik Industri · UB'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-[#030A07]/85 px-2.5 py-1 text-[11px] text-emerald-300 backdrop-blur-sm">
                  <Repeat className="h-3 w-3" aria-hidden="true" />
                  <span>Ganti Pose</span>
                </span>
              </div>
            </button>
          </div>

          {/* Bio & Statistik */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
                Tentang Saya
              </p>
              <h2 className="font-heading text-3xl font-bold text-emerald-50 sm:text-4xl">
                Mengukur Sistem Kerja, Menjaga Keselamatan &amp; Efisiensi
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#B6D4C6]">
              {profileData.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {statsData.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-emerald-500/20 bg-[#071510]/85 p-4 backdrop-blur-sm"
                >
                  <p className="font-heading text-2xl font-bold text-emerald-400 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-50">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-[#94B8A8]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pendidikan & Pengalaman */}
      <section
        id="experience"
        className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8"
      >
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            Latar Belakang
          </p>
          <h2 className="font-heading text-3xl font-bold text-emerald-50 sm:text-4xl">
            Pendidikan &amp; Pengalaman
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Pendidikan */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-emerald-300">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-emerald-50">
                Pendidikan
              </h3>
            </div>
            {educationData.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-6 backdrop-blur-sm"
              >
                <span className="font-mono text-xs font-medium text-teal-300">
                  {edu.period}
                </span>
                <h4 className="font-heading mt-1 text-lg font-bold text-emerald-50">
                  {edu.institution}
                </h4>
                <p className="text-sm font-medium text-emerald-300">{edu.degree}</p>
                <p className="mt-2 inline-block rounded-md border border-emerald-400/25 bg-emerald-950/60 px-2.5 py-1 font-mono text-xs text-emerald-200">
                  {edu.highlight}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#94B8A8]">
                  {edu.notes}
                </p>
              </div>
            ))}
          </div>

          {/* Pengalaman */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-emerald-300">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-emerald-50">
                Pengalaman Kerja, Lab &amp; Organisasi
              </h3>
            </div>
            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div
                  key={exp.organization}
                  className="rounded-2xl border border-emerald-500/20 bg-[#071510]/85 p-6 backdrop-blur-sm transition-colors hover:border-emerald-400/40"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-heading text-lg font-bold text-emerald-50">
                      {exp.organization}
                    </h4>
                    <span className="font-mono text-xs text-teal-300">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-emerald-300">
                    {exp.role}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#B6D4C6]">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
