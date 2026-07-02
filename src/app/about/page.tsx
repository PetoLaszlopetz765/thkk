import Image from "next/image";
import Link from "next/link";
import { aboutIntro, aboutStats, founders } from "@/content/site-data";

export default function AboutPage() {
  return (
    <>
      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <p className="thkk-eyebrow">Rólunk</p>
          <h1 className="thkk-title mt-3 text-3xl text-[#1f3345] md:text-5xl">Irodánk szemlélete és motivációja</h1>
          <div className="thkk-copy mt-6 space-y-4 text-base">
            {aboutIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href="/kapcsolat"
            className="mt-7 inline-flex rounded-full bg-[#21425c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#17344c]"
          >
            Kapcsolatfelvétel
          </Link>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/TVG_0440.jpg-masolata-1024x683.jpg"
                alt="THKK irodai környezet"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/epulet_felirat.png"
                alt="Társasházkezelő Központ"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <h2 className="thkk-title text-2xl text-[#1f3345] md:text-4xl">Számokban mért eredményeink</h2>
          <div className="thkk-grid thkk-grid--3 mt-6">
            {aboutStats.map((item, index) => (
              <article
                key={item.value}
                className="animate-fade-up rounded-2xl border border-[#d7e0e6] bg-white px-5 py-6"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <p className="thkk-title text-3xl text-[#1f3345]">{item.value}</p>
                <p className="thkk-copy mt-2 text-sm">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <h2 className="thkk-title text-2xl text-[#1f3345] md:text-4xl">Csapatunk - tapasztalat és szakértelem</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {founders.map((founder) => (
              <article key={founder.name} className="rounded-2xl border border-[#d7e0e6] bg-white p-5">
                <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl">
                  <Image src={founder.image} alt={founder.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                </div>
                <h3 className="text-2xl font-semibold text-[#1f3345]">{founder.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-[#2f5b7f]">{founder.role}</p>
                <a href={`mailto:${founder.email}`} className="mt-2 block text-sm font-medium text-[#1f3345] hover:text-[#2f5b7f]">
                  {founder.email}
                </a>
                <div className="thkk-copy mt-4 space-y-3 text-sm">
                  {founder.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
