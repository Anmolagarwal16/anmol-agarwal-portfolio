import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container py-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <a href="#home" className="focus-ring font-display text-xl font-semibold">
              <span className="text-gradient">{profile.name}</span>
            </a>
            <p className="mt-2 max-w-sm text-sm text-ink-muted">{profile.title}</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <Mail size={15} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <Github size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <Linkedin size={15} />
            </a>
          </div>

          <p className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
