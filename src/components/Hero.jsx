import { useEffect, useState } from 'react';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { InstagramIcon, LinkedInIcon } from './SocialIcons';
import { profileData } from '../data/portfolioData';
import InteractiveLanyard from './InteractiveLanyard';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-5 pt-28 pb-16 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-2">
            <p className="font-mono text-sm font-medium tracking-wider text-teal-300 uppercase">
              Halo, saya
            </p>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-emerald-50 sm:text-5xl lg:text-6xl">
              {profileData.name}
            </h1>
            <p className="font-mono text-lg font-medium text-emerald-400 sm:text-xl">
              {profileData.rotatingRoles[roleIndex]}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[#B6D4C6] sm:text-lg">
            {profileData.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#portfolio"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-[#020617] shadow-[0_0_24px_rgba(34,197,94,0.3)] transition-all duration-200 hover:bg-emerald-400"
            >
              <span>Lihat Portofolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-950/50 px-5 py-3 text-sm font-semibold text-emerald-100 transition-colors duration-200 hover:border-emerald-400/60 hover:bg-emerald-900/50"
            >
              <span>Hubungi Saya</span>
            </a>
            <a
              href={profileData.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/30 bg-[#071510]/90 px-4 py-3 text-sm font-medium text-emerald-200 transition-colors duration-200 hover:border-emerald-400/60 hover:text-emerald-100"
            >
              <FileText className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>CV (PDF)</span>
            </a>
            <a
              href={profileData.portfolioPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/30 bg-[#071510]/90 px-4 py-3 text-sm font-medium text-emerald-200 transition-colors duration-200 hover:border-emerald-400/60 hover:text-emerald-100"
            >
              <FileText className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span>Portofolio (PDF)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3 text-sm text-[#94B8A8]">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-400/80">
              Temukan saya:
            </span>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Dio Faiz Rizqullah"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-[#071510]/80 px-3 py-1.5 text-emerald-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <LinkedInIcon className="h-4 w-4 text-emerald-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profileData.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @diofaiz"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-[#071510]/80 px-3 py-1.5 text-emerald-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <InstagramIcon className="h-4 w-4 text-emerald-400" />
              <span>@diofaiz</span>
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Kirim email ke Dio Faiz Rizqullah"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-[#071510]/80 px-3 py-1.5 text-emerald-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <InteractiveLanyard />
        </div>
      </div>
    </section>
  );
}
