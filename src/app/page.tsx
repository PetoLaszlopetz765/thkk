import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  ClipboardList,
  Handshake,
  MessageSquareMore,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
  Wrench,
} from "lucide-react";
import {
  advantageItems,
  heroContacts,
  highlights,
  serviceCards,
} from "@/content/site-data";

const highlightIcons = [PhoneCall, ShieldCheck, Handshake];
const advantageIcons = [
  ClipboardList,
  Wallet,
  Wrench,
  Scale,
  MessageSquareMore,
  Calculator,
  Building2,
  UserCheck,
];
const serviceIcons = [Building2, Scale, Wallet, MessageSquareMore];

export default function Home() {
  return (
    <>
      <section className="thkk-container thkk-section">
        <div className="thkk-surface overflow-hidden">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="thkk-gradient-plum relative p-7 text-white md:p-12">
              <div className="pointer-events-none absolute -top-24 right-0 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 left-10 h-32 w-32 rounded-full bg-[#d6aa5d]/30 blur-2xl" />

              <p className="thkk-eyebrow animate-fade-up text-white/75">{heroContacts.area}</p>
              <h1 className="thkk-title animate-fade-up mt-3 max-w-3xl text-3xl leading-tight md:text-5xl lg:text-[3.3rem]">
                Társasházkezelés Pécsen és környékén - Megbízható közös képviselet
              </h1>
              <p className="thkk-copy animate-fade-up mt-6 max-w-2xl text-base text-white/90 md:text-[1.05rem]">
                Két szakértő egyesíti ingatlan- és adminisztrációs tapasztalatát, hogy megbízható,
                emberközpontú megoldásokat nyújtson társasházak számára.
              </p>
              <p className="animate-fade-up mt-3 text-sm text-white/80">Társasházkezelés felsőfokon.</p>

              <div className="mt-5 flex items-center gap-2 text-white/90">
                <span className="thkk-icon-badge h-8 w-8 bg-white/20 text-white shadow-none">
                  <Sparkles size={14} />
                </span>
                <span className="text-sm font-semibold">Lila arculat • gyors ügyintézés • személyes jelenlét</span>
              </div>

              <div className="animate-fade-up mt-7 flex flex-wrap gap-3">
                <Link
                  href="/kapcsolat"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d6aa5d] px-6 py-3 text-sm font-semibold text-[#1d3041] transition hover:bg-[#e2ba74]"
                >
                  Kapcsolatfelvétel
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="tel:+36702326464"
                  className="rounded-full border border-white/45 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  {heroContacts.primaryPhone}
                </a>
                <a
                  href="tel:+36707206464"
                  className="rounded-full border border-white/45 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  {heroContacts.secondaryPhone}
                </a>
              </div>
              <p className="mt-6 text-sm text-white/80">
                <a href="mailto:info@thkk.hu" className="underline decoration-white/35 underline-offset-4">
                  {heroContacts.email}
                </a>
              </p>
            </div>

            <div className="relative min-h-72">
              <Image
                src="/wp-media/TVG_0440.jpg-masolata-1024x683.jpg"
                alt="Társasházkezelés Pécs"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover saturate-105"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#261037]/35 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <p className="thkk-eyebrow">Miért válasszon minket?</p>
          <h2 className="thkk-title mt-3 max-w-4xl text-2xl text-[#1f3345] md:text-4xl md:leading-tight">
            Társasházkezelés Pécsett és környékén - Megbízható közös képviselet
          </h2>
          <p className="thkk-copy mt-5 max-w-4xl">
            Tapasztalt csapatunk precíz adminisztrációval és proaktív hozzáállással biztosítja
            közösségének zökkenőmentes működését. Számunkra kiemelten fontos, hogy
            tevékenységünk átlátható, szervezett és emberközpontú maradjon minden helyzetben.
          </p>
          <div className="thkk-grid thkk-grid--3 mt-8">
            {highlights.map((item, index) => {
              const Icon = highlightIcons[index] ?? Sparkles;
              return (
                <article
                  key={item.title}
                  className="thkk-glow-card animate-fade-up rounded-2xl border border-[#d7e0e6] bg-white p-5"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <span className="thkk-icon-badge">
                    <Icon size={16} />
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-[#1f3345]">{item.title}</h3>
                  <p className="thkk-copy mt-2 text-sm">{item.text}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="hover-lift relative min-h-72 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MzI2fHx3b21lbiUyMHBob25lfGVufDB8fHx8MTc1NjIwMTE1Mnwwixlibrb-4.1.0q80w1080type-1024x683.jpg"
                alt="Gyors reagálás"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1227]/40 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#4d2e76]">
                Gyors reagálás
              </p>
            </div>
            <div className="hover-lift relative min-h-72 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MzgyfHx0JUMzJUE5cmslQzMlQTlwfGVufDB8fHx8MTc1NjIwMTIzMHwwixlibrb-4.1.0q80w1080type-1025x1536.jpg"
                alt="Pécs és környéke"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1227]/42 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#4d2e76]">
                Helyi jelenlét
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <h2 className="thkk-title max-w-3xl text-2xl text-[#1f3345] md:text-4xl">
            Szolgáltatásaink előnyei a mindennapi gyakorlatban
          </h2>
          <p className="thkk-copy mt-4 max-w-4xl">
            Komplex társasházkezelési szolgáltatásainkkal minden adminisztratív és működési
            feladatot professzionálisan kezelünk.
          </p>
          <div className="thkk-grid thkk-grid--4 mt-8">
            {advantageItems.map((service, index) => {
              const Icon = advantageIcons[index] ?? Sparkles;
              return (
                <article
                  key={service}
                  className="thkk-glow-card animate-fade-up rounded-2xl border border-[#d7e0e6] bg-white px-4 py-5 text-center text-sm font-semibold text-[#1f3345]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="thkk-icon-badge mx-auto mb-3">
                    <Icon size={16} />
                  </span>
                  {service}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-grid thkk-grid--4">
          {serviceCards.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkles;
            return (
              <article
                key={service.title}
                className="thkk-glow-card animate-fade-up rounded-2xl border border-[#d7e0e6] bg-white p-6"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="thkk-icon-badge">
                  <Icon size={16} />
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#1f3345]">{service.title}</h3>
                <p className="thkk-copy mt-3 text-sm">{service.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="thkk-surface p-6 md:p-8">
            <h3 className="thkk-title text-2xl text-[#1f3345]">Ügyfeleink véleménye</h3>
            <p className="thkk-copy mt-4">
              A Társasházkezelő Központ csapata rendkívül professzionálisan és pontosan végzi
              munkáját. Végre van egy megbízható partnerünk, akikre mindig számíthatunk.
            </p>
            <p className="thkk-copy mt-3">
              Az átlátható pénzügyi jelentések és a gyors problémamegoldás miatt választottuk
              őket. Azóta sokkal nyugodtabban alszunk.
            </p>
          </article>

          <article className="thkk-glow-card rounded-2xl bg-gradient-to-br from-[#f6efe2] via-[#f3eafc] to-[#ece5f7] p-6">
            <h3 className="thkk-title text-2xl text-[#1f3345]">Készen áll a változásra?</h3>
            <p className="thkk-copy mt-3">
              Átfogó szolgáltatásainkkal minden közösség egyedi igényeire szabott megoldásokat
              kínálunk.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kapcsolat"
                className="rounded-full bg-[#5f3199] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4e2782]"
              >
                Kapcsolat
              </Link>
              <Link
                href="/kozos-kepviselo-pecs"
                className="rounded-full border border-[#5f3199] px-5 py-2.5 text-sm font-semibold text-[#5f3199] transition hover:bg-[#5f3199] hover:text-white"
              >
                Gyakori kérdések
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface grid gap-6 p-6 md:grid-cols-[1.05fr_0.95fr] md:p-8">
          <article>
            <p className="thkk-eyebrow">Értékeljen Ön is minket</p>
            <h3 className="thkk-title mt-2 text-2xl text-[#1f3345] md:text-3xl">Kattintson a QR-kódra, vagy olvassa be telefonjával</h3>
            <p className="thkk-copy mt-4">
              Az eredeti oldalon is kiemelt helyen szerepel az értékelés. Itt közvetlenül elérhető,
              hogy a látogatók gyorsan visszajelzést adhassanak.
            </p>
            <a
              href="https://share.google/0rccWGaJanTN1wPyH"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex rounded-full bg-[#5f3199] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4d287e]"
            >
              Értékelés megnyitása
            </a>
            <div className="mt-5 inline-block rounded-2xl border border-[#dacbe9] bg-white p-3">
              <Image
                src="/wp-media/letoltes.png"
                alt="QR kód értékeléshez"
                width={150}
                height={150}
                className="animate-float"
              />
            </div>
          </article>

          <div className="hover-lift relative min-h-80 overflow-hidden rounded-2xl border border-[#d7e0e6]">
            <Image
              src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8Nnx8Y2hhbmdlfGVufDB8fHx8MTc1NjIwNjcyNHwwixlibrb-4.1.0q80w1080type-1-1024x1536.jpg"
              alt="Készen áll a változásra"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#200f30]/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
