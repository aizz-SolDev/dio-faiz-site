import { useState } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { InstagramIcon, LinkedInIcon } from './SocialIcons';
import { profileData } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Mohon lengkapi nama, email, dan pesan terlebih dahulu.');
      return;
    }
    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(`Pesan Portofolio dari ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Nama: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nPesan:\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <div className="mb-10 space-y-2">
        <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
          Kontak
        </p>
        <h2 className="font-heading text-3xl font-bold text-emerald-50 sm:text-4xl">
          Mari Terhubung
        </h2>
        <p className="max-w-xl text-sm text-[#94B8A8] sm:text-base">
          Terbuka untuk diskusi seputar Teknik Industri, Ergonomi, K3/OHS, maupun peluang kerja dan kolaborasi.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Kirim Pesan */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-6 backdrop-blur-sm lg:col-span-7"
        >
          <h3 className="font-heading text-xl font-bold text-emerald-50">
            Kirim Pesan Langsung
          </h3>

          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-medium text-emerald-200"
            >
              Nama Lengkap
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Masukkan nama Anda"
              className="w-full rounded-xl border border-emerald-500/25 bg-[#030A07]/90 px-4 py-2.5 text-sm text-emerald-50 placeholder-[#6B8F7E] focus:border-emerald-400"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-medium text-emerald-200"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="nama@perusahaan.com"
              className="w-full rounded-xl border border-emerald-500/25 bg-[#030A07]/90 px-4 py-2.5 text-sm text-emerald-50 placeholder-[#6B8F7E] focus:border-emerald-400"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-emerald-200"
            >
              Pesan
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tulis keperluan atau topik diskusi Anda..."
              className="w-full rounded-xl border border-emerald-500/25 bg-[#030A07]/90 px-4 py-2.5 text-sm text-emerald-50 placeholder-[#6B8F7E] focus:border-emerald-400"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-400">
              {error}
            </p>
          )}

          {submitted && !error && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-2.5 text-xs text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Aplikasi email Anda disiapkan. Jika tidak terbuka otomatis, hubungi langsung ke {profileData.email}.
              </span>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-[#020617] shadow-[0_0_20px_rgba(34,197,94,0.28)] transition-colors hover:bg-emerald-400"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Kirim Pesan</span>
          </button>
        </form>

        {/* Kanal Kontak Langsung */}
        <div className="space-y-4 lg:col-span-5">
          <a
            href={`mailto:${profileData.email}`}
            className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs text-teal-300">Email</p>
              <p className="truncate text-sm font-semibold text-emerald-50">
                {profileData.email}
              </p>
            </div>
          </a>

          <a
            href={profileData.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-teal-300">WhatsApp / Telepon</p>
              <p className="text-sm font-semibold text-emerald-50">
                {profileData.phone}
              </p>
            </div>
          </a>

          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <LinkedInIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-teal-300">LinkedIn</p>
              <p className="text-sm font-semibold text-emerald-50">
                linkedin.com/in/diofaiz
              </p>
            </div>
          </a>

          <a
            href={profileData.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-[#071510]/85 p-5 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <InstagramIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-teal-300">Instagram</p>
              <p className="text-sm font-semibold text-emerald-50">
                {profileData.instagramHandle}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
