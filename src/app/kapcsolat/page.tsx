import { contactReasons } from "@/content/site-data";

import Image from "next/image";

export default function KapcsolatPage() {
  return (
    <>
      <section className="thkk-container thkk-section">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="thkk-surface p-6 md:p-8">
            <p className="thkk-eyebrow">Kapcsolat</p>
            <h1 className="thkk-title mt-3 text-3xl text-[#1f3345] md:text-4xl">Lépjünk kapcsolatba</h1>
            <div className="thkk-copy mt-5 space-y-3">
              <p>
                Telefon: <a href="tel:+36702326464" className="font-semibold text-[#1f3345] hover:text-[#2f5b7f]">+36 70 232 64 64</a>
              </p>
              <p>
                Telefon: <a href="tel:+36707206464" className="font-semibold text-[#1f3345] hover:text-[#2f5b7f]">+36 70 720 64 64</a>
              </p>
              <p>
                E-mail: <a href="mailto:info@thkk.hu" className="font-semibold text-[#1f3345] hover:text-[#2f5b7f]">info@thkk.hu</a>
              </p>
              <p>Terület: Pécs és vonzáskörzete, Kozármisleny</p>
            </div>

            <form className="mt-7 space-y-3" action="#" method="post">
              <input
                type="text"
                placeholder="Név"
                className="w-full rounded-xl border border-[#d8d0bf] bg-white px-4 py-2.5 outline-none ring-[#2f5b7f] focus:ring-2"
              />
              <input
                type="email"
                placeholder="E-mail cím"
                className="w-full rounded-xl border border-[#d8d0bf] bg-white px-4 py-2.5 outline-none ring-[#2f5b7f] focus:ring-2"
              />
              <input
                type="text"
                placeholder="Telefonszám"
                className="w-full rounded-xl border border-[#d8d0bf] bg-white px-4 py-2.5 outline-none ring-[#2f5b7f] focus:ring-2"
              />
              <textarea
                placeholder="Üzenet"
                rows={5}
                className="w-full rounded-xl border border-[#d8d0bf] bg-white px-4 py-2.5 outline-none ring-[#2f5b7f] focus:ring-2"
              />
              <button
                type="submit"
                className="rounded-full bg-[#21425c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#16334a]"
              >
                Üzenet küldése
              </button>
            </form>
          </article>

          <article className="thkk-surface overflow-hidden p-4 md:p-6">
            <h2 className="text-xl font-semibold text-[#1f3345]">Irodánk környezete</h2>
            <p className="thkk-copy mt-2 text-sm">A WordPress oldalon szereplő térképes beágyazás itt is elérhető.</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#d8d0bf]">
              <iframe
                title="THKK térkép"
                src="https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1zcMOpY3M!5e0!6i10"
                className="h-[460px] w-full"
                loading="lazy"
              />
            </div>
          </article>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-grid thkk-grid--4">
          {contactReasons.map((reason, index) => (
            <article
              key={reason.title}
              className="animate-fade-up rounded-2xl border border-[#d7e0e6] bg-white p-5"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3 className="text-lg font-semibold text-[#1f3345]">{reason.title}</h3>
              <p className="thkk-copy mt-2 text-sm">{reason.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
            <Image
              src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8Mzk0fHx5ZWFofGVufDB8fHx8MTc1NjIwMTQ1MHwwixlibrb-4.1.0q80w1080type-1024x683.jpg"
              alt="Közösségi együttműködés"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="hover-lift relative min-h-64 overflow-hidden rounded-2xl border border-[#d7e0e6]">
            <Image
              src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MzI2fHx3b21lbiUyMHBob25lfGVufDB8fHx8MTc1NjIwMTE1Mnwwixlibrb-4.1.0q80w1080type-1024x683.jpg"
              alt="Gyors kommunikáció"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
