import { ArrowUp, Mail } from 'lucide-react';
import { InstagramIcon, LinkedInIcon } from './SocialIcons';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-emerald-500/20 bg-[#020705]/90 px-5 py-10 backdrop-blur-sm sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-lg font-bold text-emerald-50">
            {profileData.brand}
          </p>
          <p className="mt-1 text-xs text-[#94B8A8]">
            © 2026 {profileData.name}. Industrial Engineering · Ergonomics · OHS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Dio Faiz Rizqullah"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 text-[#94B8A8] transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profileData.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram @diofaiz"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 text-[#94B8A8] transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email Dio Faiz Rizqullah"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 text-[#94B8A8] transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-950/60 px-3 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
