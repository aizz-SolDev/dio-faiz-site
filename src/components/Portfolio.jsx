import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  FolderKanban,
  Wrench,
  X,
} from 'lucide-react';
import {
  achievementsData,
  certificationsData,
  projectsData,
  skillGroupsData,
} from '../data/portfolioData';

const tabs = [
  { id: 'projects', label: 'Proyek', icon: FolderKanban },
  { id: 'certifications', label: 'Sertifikasi', icon: BadgeCheck },
  { id: 'achievements', label: 'Prestasi', icon: Award },
  { id: 'skills', label: 'Keahlian', icon: Wrench },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
          Karya &amp; Kredensial
        </p>
        <h2 className="font-heading text-3xl font-bold text-emerald-50 sm:text-4xl">
          Portofolio
        </h2>
        <p className="max-w-2xl text-sm text-[#94B8A8] sm:text-base">
          Riset ergonomi, evaluasi K3/OHS di industri perkapalan, sertifikasi ISO &amp; AK3U, serta pencapaian akademik dan organisasi.
        </p>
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
      {activeTab === 'projects' && (
        <div role="tabpanel" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-6 backdrop-blur-sm transition-all duration-200 hover:border-emerald-400/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-emerald-50">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B6D4C6]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-lg border border-teal-400/25 bg-teal-950/40 px-2.5 py-1 font-mono text-[11px] text-teal-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-500/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="text-xs text-[#94B8A8]"
                    >
                      #{tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition-colors hover:bg-emerald-500/25"
                >
                  <span>Detail Proyek</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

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

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-400/35 bg-[#071510] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-emerald-500/20 pb-4">
              <div>
                <span className="font-mono text-xs font-semibold text-emerald-400 uppercase">
                  {selectedProject.category}
                </span>
                <h3
                  id="modal-project-title"
                  className="font-heading mt-1 text-2xl font-bold text-emerald-50"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-xs text-[#94B8A8]">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-950/60 text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#B6D4C6]">
              <div>
                <h4 className="font-heading mb-1.5 text-sm font-semibold text-emerald-300">
                  Latar Belakang Masalah
                </h4>
                <p>{selectedProject.problem}</p>
              </div>

              <div>
                <h4 className="font-heading mb-1.5 text-sm font-semibold text-emerald-300">
                  Metodologi
                </h4>
                <p>{selectedProject.methodology}</p>
              </div>

              <div>
                <h4 className="font-heading mb-1.5 text-sm font-semibold text-emerald-300">
                  Hasil Utama
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.results.map((res, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.recommendations.length > 0 && (
                <div>
                  <h4 className="font-heading mb-1.5 text-sm font-semibold text-emerald-300">
                    Rekomendasi Perbaikan
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedProject.recommendations.map((rec, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-heading mb-2 text-sm font-semibold text-emerald-300">
                  Tools &amp; Metode
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-emerald-400/25 bg-emerald-950/70 px-2.5 py-1 font-mono text-xs text-emerald-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
