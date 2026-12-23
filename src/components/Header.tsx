import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "../data/portfolio";
import type { Theme } from "../lib/theme";

type HeaderProps = {
  theme: Theme;
  onToggleTheme: MouseEventHandler<HTMLButtonElement>;
};

const SECTION_IDS = ["beranda", "tentang", "proyek", "keahlian", "kontak"] as const;

const navLinkBase = "whitespace-nowrap rounded-sm border-b-2 py-xs font-body text-body-sm transition-colors duration-[180ms] [transition-timing-function:cubic-bezier(0.2,0,0,1)]";
const navLinkIdle = "border-transparent text-muted hover:text-text";
const navLinkActive = "border-primary text-primary";

const mobileLinkBase = "flex min-h-11 items-center rounded-sm px-md py-3 font-body text-body-md transition-colors duration-[180ms] hover:bg-surface-raised";

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [active, setActive] = useState<string>("beranda");
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.38;
      let current: string = "beranda";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = "kontak";

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header ref={headerRef} className="top-0 z-40 sticky bg-surface/95 border-border border-b">
      <div className="flex justify-between items-center gap-md max-[359px]:gap-sm mx-auto px-5 max-[359px]:px-md sm:px-lg max-w-[1200px] h-[72px]">
        <a
          href="#beranda"
          aria-label="MY DIGITAL WORLD — kembali ke beranda"
          onClick={closeMenu}
          className="inline-flex items-center gap-sm px-xs max-[359px]:px-0 py-xs rounded-sm min-h-11 text-text hover:text-primary transition-colors duration-[180ms]">
          <span className="font-title text-pixel-label lg:whitespace-nowrap">YowsDev</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-md">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a key={link.id} href={`#${link.id}`} className={`${navLinkBase} ${isActive ? navLinkActive : navLinkIdle}`} aria-current={isActive ? "location" : undefined}>
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-sm">
          <a
            href="#kontak"
            className="hidden xl:inline-flex justify-center items-center bg-bg hover:bg-primary px-md py-sm border border-primary rounded min-h-10 font-title text-pixel-label text-primary hover:text-on-primary transition-colors duration-[180ms]">
            LET&apos;S TALK
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={theme === "dark" ? "Mode terang" : "Mode gelap"}
            className="inline-flex justify-center items-center bg-surface-raised border border-border hover:border-primary rounded size-11 text-text hover:text-primary transition-colors duration-[180ms]">
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="lg:hidden inline-flex justify-center items-center bg-surface-raised border border-border hover:border-primary rounded size-11 text-text hover:text-primary transition-colors duration-[180ms]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setOpen((value) => !value)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden bg-surface px-lg py-md border-border border-t animate-menu-in">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-sm">
            <a href="#kontak" onClick={closeMenu} className="inline-flex justify-center items-center bg-primary mb-xs px-md py-3 rounded min-h-11 font-title text-on-primary text-pixel-label">
              LET&apos;S TALK
            </a>
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a key={link.id} href={`#${link.id}`} onClick={closeMenu} aria-current={isActive ? "location" : undefined} className={`${mobileLinkBase} ${isActive ? "bg-surface-raised text-primary" : "text-text"}`}>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
