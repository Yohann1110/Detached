"use client";

// framer-motion reserved for future animations

const links = [
  { label: "Pratique", href: "#philosophy" },
  { label: "Cours", href: "#courses" },
  { label: "À propos", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Tarifs", href: "#pricing" },
];

const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="bg-dark text-white/60 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold text-white mb-3">Detached</h3>
            <p className="font-inter text-sm text-white/40 italic leading-relaxed">
              Revenez à l&apos;essentiel.
            </p>
            <div className="mt-6 flex gap-4">
              {/* Social icons (decorative) */}
              <a
                href="mailto:hello@detached.fr"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent transition-colors duration-200"
                aria-label="Email"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M1 5 L8 9.5 L15 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="11.5" cy="4.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-inter text-xs tracking-[0.2em] uppercase text-white/30 mb-6">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="font-inter text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-inter text-xs tracking-[0.2em] uppercase text-white/30 mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@detached.fr"
                className="font-inter text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                hello@detached.fr
              </a>
              <p className="font-inter text-sm text-white/30">Studio de yoga</p>
              <p className="font-inter text-sm text-white/30">
                Lun–Sam · 7h–20h
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/8 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-white/25">
            Detached © 2026
          </p>
          <p className="font-inter text-xs text-white/50">
            Site conçu par{" "}
            <a
              href="https://codorea.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors duration-200"
            >
              Codorea
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
