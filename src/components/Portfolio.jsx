import { useState } from 'react';
import { Award, BadgeCheck, Download, ExternalLink, FileText, Wrench } from 'lucide-react';
import {
  achievementsData,
  certificationsData,
  profileData,
  skillGroupsData,
} from '../data/portfolioData';

const tabs = [
  { id: 'certifications', label: 'Sertifikasi', icon: BadgeCheck },
  { id: 'achievements', label: 'Prestasi', icon: Award },
  { id: 'skills', label: 'Keahlian', icon: Wrench },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('certifications');

  return (
    <section
      id="portfolio"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
          Dokumen &amp; Kredensial
        </p>
        <h2 className="font-heading text-3xl font-bold text-emerald-50 sm:text-4xl">
          Portofolio
        </h2>
        <p className="max-w-2xl text-sm text-[#94B8A8] sm:text-base">
          Akses CV dan portofolio lengkap dalam format PDF, serta daftar sertifikasi ISO &amp; AK3U, prestasi, dan keahlian teknis.
        </p>
      </div>

      {/* Dokumen PDF: CV & Portofolio */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-emerald-50">
                Curriculum Vitae (CV)
              </h3>
              <p className="text-xs text-[#94B8A8]">
                Ringkasan pengalaman, pendidikan &amp; sertifikasi · PDF
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={profileData.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            >
              <span>Buka</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profileData.cvPdfUrl}
              download="CV-Dio-Faiz-Rizqullah.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#22C55E] px-3 py-2 text-xs font-semibold text-[#020617] transition-colors hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-emerald-50">
                Portofolio Lengkap
              </h3>
              <p className="text-xs text-[#94B8A8]">
                Skripsi EEG, REBA PT PAL Indonesia &amp; dokumentasi · PDF
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={profileData.portfolioPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            >
              <span>Buka</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profileData.portfolioPdfUrl}
              download="Portofolio-Dio-Faiz-Rizqullah.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#22C55E] px-3 py-2 text-xs font-semibold text-[#020617] transition-colors hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Kategori portofolio"
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-emerald-500/25 bg-[#071510]/90 p-1.5 backdrop-blur-sm"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#22C55E] text-[#020617] shadow-[0_0_20px_rgba(34,197,94,0.28)]'
                  : 'text-[#94B8A8] hover:bg-emerald-500/10 hover:text-emerald-100'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'certifications' && (
        <div
          role="tabpanel"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificationsData.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col justify-between rounded-2xl border border-emerald-500/20 bg-[#071510]/85 p-5 backdrop-blur-sm transition-colors hover:border-emerald-400/45"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-950/70 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {cert.tag}
                  </span>
                  <span className="font-mono text-xs text-teal-300">
                    {cert.year}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-emerald-50">
                  {cert.title}
                </h3>
              </div>
              <p className="mt-3 text-xs font-medium text-[#94B8A8]">
                Penerbit: {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'achievements' && (
        <div role="tabpanel" className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {achievementsData.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-6 backdrop-blur-sm"
            >
              <div className="mb-2 flex items-center gap-2 text-emerald-400">
                <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-teal-300">
                  {item.org}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-emerald-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B6D4C6]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'skills' && (
        <div role="tabpanel" className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroupsData.map((group) => (
            <div
              key={group.group}
              className="rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-6 backdrop-blur-sm"
            >
              <h3 className="font-heading mb-4 text-lg font-bold text-emerald-50">
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-emerald-400/25 bg-emerald-950/60 px-3 py-1.5 text-xs font-medium text-emerald-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
