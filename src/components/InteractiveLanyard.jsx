import { useRef, useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function InteractiveLanyard() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [drag, setDrag] = useState({ x: 0, y: 0, dragging: false });
  const startRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (drag.dragging) {
      const dx = Math.max(-28, Math.min(28, e.clientX - startRef.current.x));
      const dy = Math.max(-20, Math.min(24, e.clientY - startRef.current.y));
      setDrag((prev) => ({ ...prev, x: dx, y: dy }));
    }

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerDown = (e) => {
    startRef.current = { x: e.clientX - drag.x, y: e.clientY - drag.y };
    setDrag((prev) => ({ ...prev, dragging: true }));
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = () => {
    setDrag({ x: 0, y: 0, dragging: false });
  };

  const handlePointerLeave = () => {
    if (!drag.dragging) {
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    }
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[320px] flex-col items-center select-none">
      {/* Tali Lanyard */}
      <div className="flex flex-col items-center">
        <div
          className="h-14 w-10 rounded-t-sm border-x border-emerald-400/40 bg-gradient-to-b from-emerald-950 via-emerald-800/70 to-emerald-600/80 shadow-inner"
          style={{
            transform: `translate3d(${drag.x * 0.25}px, 0, 0) rotate(${drag.x * 0.25}deg)`,
            transition: drag.dragging ? 'none' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-[8px] tracking-widest text-emerald-200/80 [writing-mode:vertical-rl]">
              DIOFAIZ
            </span>
          </div>
        </div>
        {/* Klip Metalik */}
        <div className="z-10 -mt-1 flex h-5 w-8 items-center justify-center rounded-md border border-emerald-300/40 bg-gradient-to-b from-slate-600 to-slate-800 shadow-md">
          <div className="h-2 w-4 rounded-full border border-emerald-300/50 bg-[#030A07]" />
        </div>
      </div>

      {/* Kartu ID 3D Interaktif */}
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `perspective(900px) translate3d(${drag.x}px, ${drag.y}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(${drag.x * 0.18}deg)`,
          transition: drag.dragging
            ? 'none'
            : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative -mt-1 w-full cursor-grab overflow-hidden rounded-2xl border border-emerald-400/35 bg-gradient-to-b from-[#0A1F16]/95 via-[#06140E]/95 to-[#040D09]/98 p-4 shadow-[0_24px_60px_rgba(16,185,129,0.18)] active:cursor-grabbing"
      >
        {/* Kilau Hologram Aurora */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(45, 212, 191, 0.28), transparent 55%)`,
          }}
        />

        {/* Lubang Slot Lanyard */}
        <div className="mx-auto mb-3 h-2 w-12 rounded-full border border-emerald-400/30 bg-[#030A07]" />

        <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/20 pb-2.5">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-emerald-400">
              INDUSTRIAL ENGINEER
            </p>
            <p className="text-[11px] text-[#94B8A8]">Universitas Brawijaya · IPK 3.46</p>
          </div>
          <ShieldCheck className="h-5 w-5 text-teal-300" aria-hidden="true" />
        </div>

        <div className="relative z-10 my-3.5 overflow-hidden rounded-xl border border-emerald-400/25 bg-[#04100B]">
          <img
            src="/images/dio-crossed.jpg"
            alt="Potret Dio Faiz Rizqullah mengenakan seragam EWD-PI Laboratory"
            className="h-56 w-full object-cover object-top"
            draggable={false}
          />
          <div className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full border border-emerald-400/30 bg-[#030A07]/85 px-2.5 py-1 text-[10px] font-medium text-emerald-300 backdrop-blur-sm">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>EWD-PI Lab</span>
          </div>
        </div>

        <div className="relative z-10 space-y-1.5">
          <h2 className="font-heading text-lg font-bold tracking-tight text-emerald-50">
            DIO FAIZ RIZQULLAH
          </h2>
          <p className="font-mono text-[11px] text-teal-300">
            ERGONOMICS · OHS / AK3U · DATA ANALYSIS
          </p>
          <div className="flex items-center justify-between pt-2 text-[10px] text-[#94B8A8]">
            <span>ID: UB-IE-2250607</span>
            <span className="text-emerald-400/90">Arahkan / Tarik Kartu</span>
          </div>
        </div>
      </div>
    </div>
  );
}
