import { SITE_DATA } from "@/lib/utils";

export function Footer() {
  return (
    <footer
      className="relative z-10 flex flex-col md:flex-row items-center justify-between
                 gap-6 px-16 py-12 border-t border-[rgba(255,0,60,0.1)]"
    >
      {/* Logo */}
      <div className="font-display text-2xl tracking-[0.15em] text-[#f0e8e8]">
        RAM<span className="text-[#ff003c]">SN</span>
      </div>

      {/* Copy */}
      <p className="font-mono text-[0.55rem] tracking-[0.2em] uppercase text-[rgba(240,232,232,0.4)]">
        © {new Date().getFullYear()} {SITE_DATA.name}. All rights reserved.
      </p>

      {/* Socials */}
      <div className="flex gap-6 flex-wrap justify-center">
        {SITE_DATA.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            className="font-mono text-[0.6rem] tracking-[0.15em] uppercase
                       text-[rgba(240,232,232,0.4)] hover:text-[#ff003c]
                       transition-colors duration-300"
          >
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
