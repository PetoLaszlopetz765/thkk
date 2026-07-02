import Image from "next/image";
import Link from "next/link";
import { faqItems } from "@/content/site-data";

export default function FaqPage() {
  return (
    <>
      <section className="thkk-container thkk-section">
        <div className="thkk-surface overflow-hidden">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 md:p-10">
              <p className="thkk-eyebrow">Gyakori kérdések</p>
              <h1 className="thkk-title mt-3 text-3xl text-[#1f3345] md:text-5xl">Társasházkezelés Pécs - Stabil és átlátható közös képviselet</h1>
              <p className="thkk-copy mt-5">
                Teljeskörű társasházkezelés pénzügyi biztonsággal, jogi megfeleléssel és helyi jelenléttel.
                Az alábbi útmutató bemutatja, hogyan működik a professzionális közös képviselet,
                mikor érdemes váltani, milyen költségekkel kell számolni, és mire érdemes figyelni
                a döntés előtt.
              </p>
            </div>
            <div className="relative min-h-72">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MXx8Q2hvb3NlfGVufDB8fHx8MTc3MTA2MzExM3wwixlibrb-4.1.0q80w1080type.jpg"
                alt="Közös képviselő váltás"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface space-y-8 p-6 md:p-10">
          <article>
            <h2 className="thkk-title text-2xl text-[#1f3345] md:text-3xl">Mit jelent a társasházkezelés?</h2>
            <p className="thkk-copy mt-3">
              A társasházkezelés egy komplex, több területet érintő szolgáltatás, amely biztosítja az
              épület pénzügyi, műszaki és jogi stabilitását.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-[#4b5965] md:grid-cols-2">
              <li>• közös költség kezelése és nyilvántartása</li>
              <li>• teljes pénzügyi könyvelés</li>
              <li>• közgyűlések szervezése és lebonyolítása</li>
              <li>• határozatok végrehajtása</li>
              <li>• karbantartási munkák koordinálása</li>
              <li>• szerződések kezelése</li>
              <li>• jogi ügyintézés</li>
            </ul>
          </article>

          <article>
            <h2 className="thkk-title text-2xl text-[#1f3345] md:text-3xl">Hogyan történik a közös képviselő váltás?</h2>
            <ol className="thkk-copy mt-4 list-decimal space-y-2 pl-5 text-sm">
              <li>Rendkívüli vagy éves közgyűlés összehívása.</li>
              <li>Napirendi pont rögzítése.</li>
              <li>Szavazás a tulajdoni hányad alapján.</li>
              <li>Jegyzőkönyv elkészítése.</li>
              <li>Átadás-átvételi folyamat.</li>
            </ol>
            <p className="thkk-copy mt-3 text-sm">Megfelelő előkészítéssel a váltás 30-60 nap alatt lezárható.</p>
          </article>

          <article>
            <h2 className="thkk-title text-2xl text-[#1f3345] md:text-3xl">Mennyibe kerül a társasházkezelés Pécsen?</h2>
            <p className="thkk-copy mt-3">
              A díj függ a lakásszámtól, az épület állapotától, a szolgáltatási csomagtól, a műszaki
              igényektől és a könyvelési komplexitástól.
            </p>
            <p className="thkk-copy mt-2 text-sm">A cél nem a legalacsonyabb ár, hanem a stabil működés és a hosszú távú értékmegőrzés.</p>
          </article>

          <article>
            <h2 className="thkk-title text-2xl text-[#1f3345] md:text-3xl">Miért fontos a helyi jelenlét Pécsen?</h2>
            <p className="thkk-copy mt-3">
              A helyi jelenlét gyors reagálást biztosít műszaki problémák esetén. Ismerjük a helyi
              szolgáltatókat és az önkormányzati ügyintézés menetét, ami jelentős működési előnyt ad.
            </p>
          </article>
        </div>
      </section>

      <section className="thkk-container thkk-section">
        <div className="thkk-surface p-6 md:p-10">
          <h2 className="thkk-title text-2xl text-[#1f3345] md:text-4xl">Gyakori kérdések</h2>
          <div className="mt-6 space-y-3">
            {faqItems.map((item) => (
              <details key={item.q} className="rounded-xl border border-[#d8d0bf] bg-white p-4">
                <summary className="cursor-pointer list-none pr-6 text-base font-semibold text-[#1f3345]">❓ {item.q}</summary>
                <p className="thkk-copy mt-2 text-sm">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="hover-lift relative min-h-72 overflow-hidden rounded-2xl border border-[#d7e0e6]">
              <Image
                src="/wp-media/cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MXx8Q2hvb3NlfGVufDB8fHx8MTc3MTA2MzExM3wwixlibrb-4.1.0q80w1080type.jpg"
                alt="Merjen váltani"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#231235]/40 via-transparent to-transparent" />
            </div>
            <article className="rounded-2xl border border-[#dacbe9] bg-gradient-to-br from-[#f7f1ff] to-[#efe6fb] p-5">
              <p className="thkk-eyebrow">Kiemelt útmutató</p>
              <h3 className="thkk-title mt-2 text-2xl text-[#1f3345]">A váltás sokszor nem kockázat, hanem biztonsági lépés</h3>
              <p className="thkk-copy mt-3 text-sm">
                Ha nincs rendszeres elszámolás, nehézkes a kommunikáció vagy elmaradnak a szükséges
                karbantartások, érdemes megvizsgálni az alternatívákat. A megfelelő közös képviselő
                hosszú távon értéket és nyugalmat teremt.
              </p>
            </article>
          </div>

          <div className="mt-8 rounded-2xl bg-[#f6efe2] p-6">
            <h3 className="thkk-title text-2xl text-[#1f3345]">Merjen váltani</h3>
            <p className="thkk-copy mt-3">
              A megfelelő társasházkezelő kiválasztása hosszú távon értéket és nyugalmat teremt,
              akárcsak egy jól megválasztott biztosítás.
            </p>
            <Link
              href="/kapcsolat"
              className="mt-5 inline-flex rounded-full bg-[#21425c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#16334a]"
            >
              Kérjen személyre szabott ajánlatot
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
