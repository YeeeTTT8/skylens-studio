import Link from "next/link";
import { Globe, Share2, Link as LinkIcon, ExternalLink } from "lucide-react";

const socials = [
  { icon: Globe, href: "#", label: "Instagram" },
  { icon: Share2, href: "#", label: "YouTube" },
  { icon: LinkIcon, href: "#", label: "LinkedIn" },
  { icon: ExternalLink, href: "#", label: "Twitter / X" },
];

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian-2 border-t border-obsidian-4/40 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border border-gold/60 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-gold" />
              </div>
              <span
                className="text-cream font-display text-xl font-semibold tracking-wide"
                style={{ fontFamily: "var(--font-bodoni)" }}
              >
                Skylens Studio
              </span>
            </div>
            <p className="text-stone text-sm leading-relaxed max-w-xs">
              A high-end content production house crafting cinematic visuals
              that elevate brands. Based in Hyderabad, India.
            </p>
            <div className="flex gap-4 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-obsidian-4 flex items-center justify-center text-stone hover:text-gold hover:border-gold/50 transition-all duration-200 cursor-pointer"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-cream text-xs font-medium tracking-widest uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-stone hover:text-gold text-sm transition-colors duration-200 cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream text-xs font-medium tracking-widest uppercase mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-stone text-sm">
              <li>hello@skylens.studio</li>
              <li>+91 98765 43210</li>
              <li className="leading-relaxed">
                Film Nagar, Hyderabad,<br />Telangana 500033
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-rule mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-stone text-xs">
          <p>© {new Date().getFullYear()} Skylens Studio. All rights reserved.</p>
          <p>Crafted with vision. Delivered with precision.</p>
        </div>
      </div>
    </footer>
  );
}
