import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Mail, Linkedin } from "lucide-react";

// Footer.jsx
// - TailwindCSS + Framer Motion + lucide-react expected in the project
// - Theme color: orange (uses orange gradient)
// - 3D tilt effect based on mouse movement + soft floating background shapes

export default function Footer() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tz: 0 });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    function handleMove(e) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top; // y position within element
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -10; // rotateX range -10..10
      const ry = ((x - cx) / cx) * 12; // rotateY range -12..12
      const tz = Math.min(12, Math.hypot(rx, ry));
      setTilt({ rx, ry, tz });
    }

    function handleLeave() {
      setTilt({ rx: 0, ry: 0, tz: 0 });
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    el.addEventListener("touchmove", (ev) => {
      if (ev.touches && ev.touches[0]) handleMove(ev.touches[0]);
    });

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const floating = {
    initial: { y: 0 },
    animate: { y: [0, -8, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-tr from-orange-600 via-orange-500 to-orange-400 text-white">
      {/* floating decorative blobs */}
      <motion.div
        className="pointer-events-none absolute -left-24 -top-24 w-72 h-72 rounded-full mix-blend-multiply opacity-30 blur-3xl"
        variants={floating}
        initial="initial"
        animate="animate"
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(255,200,120,0.85), rgba(255,120,30,0.2))" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full mix-blend-multiply opacity-25 blur-3xl"
        variants={{ initial: { y: 0 }, animate: { y: [0, 6, 0] } }}
        initial="initial"
        animate="animate"
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle at 70% 70%, rgba(255,230,180,0.8), rgba(255,140,60,0.15))" }}
      />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Branding + short text */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shadow-sm transform-gpu hover:scale-105 transition">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="4" fill="white" fillOpacity="0.12" />
                  <path d="M6 12h12" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">Sunflare Studio</h3>
                <p className="text-sm text-orange-100/90">Design + Frontend with warm energy</p>
              </div>
            </div>
            <p className="text-sm text-orange-50/90 max-w-md">A handcrafted footer with rich 3D interaction, animated accents and an energetic orange theme. Works great on landing pages and apps.</p>
          </div>

          {/* Center: interactive 3D contact card */}
          <div className="flex justify-center">
            <motion.div
              ref={cardRef}
              className="relative w-full max-w-md md:max-w-sm rounded-2xl p-6 backdrop-blur-md bg-white/6 border border-white/10 shadow-2xl"
              style={{
                transformStyle: "preserve-3d",
                perspective: 1200,
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.tz}px)`,
                transition: "transform 0.12s cubic-bezier(.2,.8,.2,1)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* subtle inner glow */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03), 0 8px 40px rgba(15,23,42,0.45)' }} />

              <div className="relative z-10">
                <h4 className="text-lg font-semibold">Let's build something sunny ☀️</h4>
                <p className="mt-2 text-sm text-orange-50/90">Reach out for collaborations, builds and creative experiments.</p>

                <div className="mt-4 flex gap-3 items-center">
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-600 shadow-lg text-sm font-medium transform-gpu hover:translate-y-[-2px] transition">Contact</a>

                  <motion.a
                    whileHover={{ y: -4 }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-sm"
                    href="mailto:hello@sunflare.studio"
                    aria-label="Email"
                  >
                    <Mail size={16} /> <span className="sr-only">Email</span>
                  </motion.a>

                  <motion.a whileHover={{ y: -4 }} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-sm" href="#github" aria-label="Github">
                    <Github size={16} />
                  </motion.a>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 text-xs text-orange-50/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/40 shadow-sm" />
                    <span>Performance optimized</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white/40 shadow-sm" />
                    <span>Accessible & responsive</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: quick links + social */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex gap-4">
              <a className="text-sm hover:underline" href="#about">About</a>
              <a className="text-sm hover:underline" href="#services">Services</a>
              <a className="text-sm hover:underline" href="#work">Work</a>
            </div>

            <div className="flex gap-3 items-center">
              <motion.a whileHover={{ scale: 1.12 }} href="https://twitter.com" aria-label="Twitter" className="p-2 rounded-md bg-white/6 border border-white/8">
                <Twitter size={18} />
              </motion.a>
              <motion.a whileHover={{ scale: 1.12 }} href="https://linkedin.com" aria-label="LinkedIn" className="p-2 rounded-md bg-white/6 border border-white/8">
                <Linkedin size={18} />
              </motion.a>
              <motion.a whileHover={{ scale: 1.12 }} href="https://github.com" aria-label="Github" className="p-2 rounded-md bg-white/6 border border-white/8">
                <Github size={18} />
              </motion.a>
            </div>

            <div className="text-xs text-orange-50/80">© {new Date().getFullYear()} Sunflare Studio</div>
          </div>
        </div>

        {/* bottom curvy wave */}
        <div className="mt-12">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-14 block">
            <path d="M0,0 C300,100 900,0 1200,80 L1200,120 L0,120 Z" fill="#fff" fillOpacity="0.06"></path>
          </svg>
        </div>
      </div>

      {/* small credit - accessible but subtle */}
      <div className="absolute left-4 bottom-3 text-xs text-orange-50/60">Designed with ☀️ — Sunflare</div>
    </footer>
  );
}
