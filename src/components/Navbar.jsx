import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const navLinks = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'portfolio', label: 'Portofolio' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-4 right-0 left-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Navigasi utama"
        className="flex w-full max-w-3xl items-center justify-between rounded-full border border-emerald-500/25 bg-[#030A07]/85 px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.55)] backdrop-blur-md"
      >
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="font-heading flex items-center gap-2 text-sm font-bold tracking-tight text-emerald-50"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]" />
          <span>{profileData.brand}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                      : 'text-[#94B8A8] hover:bg-emerald-500/10 hover:text-emerald-100'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-500/25 text-emerald-200 transition-colors hover:bg-emerald-500/15 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute top-16 right-4 left-4 mx-auto max-w-sm rounded-2xl border border-emerald-500/30 bg-[#05110C]/95 p-3 shadow-2xl backdrop-blur-lg md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleLinkClick(link.id)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'text-[#94B8A8] hover:bg-emerald-500/10 hover:text-emerald-50'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
