import Image from "next/image";
import Link from "next/link";
import { blogProblems, blogQuotes, blogSolutions } from "@/content/site-data";

export default function BlogPage() {
  return (
    <>
      <section className="thkk-container thkk-section">
        <div className="thkk-surface overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8Mnx8d2FyfGVufDB8fHx8MTc3MTE0OTkyMHwwixlibrb-4.1.0q80w1080type.jpg"
                alt="Váltás előtt és utána"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="thkk-before-after-overlay absolute inset-y-0 left-0 overflow-hidden">
                <Image
                  src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8NTd8fGhvdXNlfGVufDB8fHx8MTc3MTE0OTk4N3wwixlibrb-4.1.0q80w1080type.jpg"
                  alt="Váltás utáni rendezett állapot"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <span className="thkk-before-after-divider" />
              <div className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">Előtte</div>
              <div className="absolute bottom-3 right-3 rounded-full bg-[#5f3199]/85 px-3 py-1 text-xs font-semibold text-white">Utána</div>
            </div>
            <div className="p-6 md:p-10">
              <p className="thkk-eyebrow">Blog</p>
              <h1 className="thkk-title mt-3 text-3xl text-[#1f3345] md:text-5xl">Váltás előtt és utána</h1>
              <p className="thkk-copy mt-5">
                Szívvel, lélekkel és felelősséggel végezzük társasházak kezelését pécsi központtal,
                regionálisan, hogy a ránk bízott épületek mindig rendezettek, biztonságosak és
                értékállóak maradjanak.
              </p>
            </div>
          </div>

          <div className="grid gap-4 border-t border-[#e0d4ef] p-4 md:grid-cols-2 md:p-6">
            <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/TVG_0440.jpg-masolata-1024x683.jpg"
                alt="Komplex helyzetek kezelése"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#220f33]/38 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#5f3199]">Komplex helyzetek kezelése</p>
            </div>
            <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MzI2fHx3b21lbiUyMHBob25lfGVufDB8fHx8MTc1NjIwMTE1Mnwwixlibrb-4.1.0q80w1080type-1024x683.jpg"
                alt="Közösségi szemlélet"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#220f33]/38 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#5f3199]">Közösségi szemlélet</p>
            </div>
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="grid gap-6 md:grid-cols-2">
          {blogQuotes.map((quote, index) => (
            <article key={quote.author} className="thkk-surface hover-lift p-6 md:p-8">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#d2c1e8]">
                  <Image
                    src={index === 0 ? "/wp-media/IMG_20240417_172705-1.jpg" : "/wp-media/2d0b7f2f-70b3-4c21-8487-dae491a3c86c-1024x1024.jpg"}
                    alt={quote.author}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-[#21425c]">{quote.author}</p>
                  <p className="text-sm text-[#4b5965]">{quote.role}</p>
                </div>
              </div>
              <p className="mt-5 text-2xl leading-relaxed text-[#1f3345]">&quot;{quote.quote}&quot;</p>
            </article>
          ))}
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <h2 className="thkk-title text-2xl text-[#1f3345] md:text-4xl">Szeretné, ha társasházuk nyugodtabb és rendezettebb lenne?</h2>
          <div className="thkk-grid thkk-grid--3 mt-7">
            {blogProblems.map((problem, index) => (
              <article key={problem} className="animate-fade-up rounded-xl border border-[#e3dcca] bg-white px-4 py-4 text-sm text-[#384653]" style={{ animationDelay: `${index * 70}ms` }}>
                ❓ {problem}
              </article>
            ))}
          </div>
          <div className="thkk-copy mt-8 space-y-3">
            {blogSolutions.map((solution) => (
              <p key={solution}>✔ {solution}</p>
            ))}
          </div>
          <p className="mt-7 font-semibold text-[#1f3345]">Ne várjon a következő közgyűlési időszakig. Keressen minket bizalommal!</p>
          <Link
            href="/kapcsolat"
            className="mt-6 inline-flex rounded-full bg-[#21425c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#16334a]"
          >
            Kérjen ingyenes konzultációt
          </Link>
        </div>
      </section>
    </>
  );
}
