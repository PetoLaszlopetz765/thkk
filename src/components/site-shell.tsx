import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { domainItems, navItems } from "@/content/site-data";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const domainMap: Record<string, string> = {
    "thkk.hu": "https://www.thkk.hu/home/kapcsolat",
    "tarsashazkezelespecs.hu": "https://tarsashazkezelespecs.hu/home/kapcsolat",
    "pecstarsashazkezeles.hu": "https://pecstarsashazkezeles.hu/home/kapcsolat",
    "kozoskepviseletpecs.hu": "https://kozoskepviseletpecs.hu/home/kapcsolat",
    "tarsashazkezelokozpont.hu": "https://tarsashazkezelokozpont.hu/home/kapcsolat",
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#d8d0bf] bg-[#f7f3ea]/92 shadow-[0_8px_20px_rgba(33,66,92,0.05)] backdrop-blur-md">
        <div className="thkk-container flex items-center justify-between gap-3 py-3 md:py-4">
          <Link href="/" className="flex items-center gap-3 text-[#1e3448]">
            <Image
              src="/wp-media/cropped-logo_fent_nev_lila.png"
              alt="Társasházkezelő Központ"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-[#d6aa5d]/60 bg-white"
            />
            <span className="hidden sm:block">
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#7d6541]">
                Társasházkezelés Pécs és környéke
              </span>
              <span className="block pt-0.5 font-serif text-lg leading-none text-[#1e3448]">
                Precizitás, Hatékonyság, Gondoskodás
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#21425c] md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-2 py-1 transition hover:bg-[#efe3cf] hover:text-[#21425c]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/kapcsolat"
            className="hidden items-center gap-1 rounded-full bg-[#5f3199] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4e2782] md:inline-flex"
          >
            <Sparkles size={12} />
            Kapcsolatfelvétel
          </Link>

          <details className="relative md:hidden">
            <summary className="list-none rounded-full border border-[#21425c] px-3 py-1 text-sm font-semibold text-[#21425c]">
              Menü
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#d8d0bf] bg-[#fffdf8] p-2 shadow-lg">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#21425c] hover:bg-[#f0e8d9]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </header>

      <main className="flex-1 py-3 md:py-6">{children}</main>

      <footer className="mt-8 border-t border-[#d8d0bf] bg-[#efe7d9] py-10">
        <div className="thkk-container grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="thkk-title text-xl text-[#1d3346] md:text-2xl">Társasházkezelő Központ</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#45535f]">
              Társasházkezelés Pécs és környéke területén, emberközpontú szemlélettel és
              átlátható folyamatokkal.
            </p>
            <p className="mt-4 text-sm text-[#45535f]">info@thkk.hu | +36 70 232 64 64 | +36 70 720 64 64</p>
            <a
              href="https://www.facebook.com/profile.php?id=61579222675656&sk=about"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f2e7ff] px-3 py-1.5 text-sm font-semibold text-[#5f3199] hover:bg-[#e8d7fb]"
            >
              <span aria-hidden>f</span>
              Facebook
            </a>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2a4a67]">Elérhető domainek</h4>
            <ul className="mt-3 space-y-1.5 text-sm text-[#45535f]">
              {domainItems.map((domain) => (
                <li key={domain}>
                  <a href={domainMap[domain]} target="_blank" rel="noreferrer" className="hover:text-[#21425c]">
                    {domain}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#596673]">© 2025 Társasházkezelő Központ. Minden jog fenntartva.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
