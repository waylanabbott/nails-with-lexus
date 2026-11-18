import Link from "next/link";
import Image from "next/image";
import BookLink from "./BookLink";
import BookingSteps from "./BookingSteps";
import Header from "./Header";
import JsonLd from "./JsonLd";
import Motion from "./Motion";
import PriceMenu from "./PriceMenu";
import SiteFooter from "./SiteFooter";
import Toast from "./Toast";
import { Heart, Instagram, Plus } from "./icons";
import { CITIES, type City } from "@/content/cities";
import { galleryPhotos } from "@/content/photos";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export default function CityPage({ city }: { city: City }) {
  const photos = city.photos.map((file) => {
    const photo = galleryPhotos.find((p) => p.file === file);
    if (!photo) throw new Error(`City page ${city.slug} lists ${file}, which isn't in the gallery`);
    return photo;
  });
  const others = CITIES.filter((c) => c.slug !== city.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Nails with Lexus", path: "/" },
            { name: `Nails for ${city.name}`, path: `/nails/${city.slug}` },
          ]),
          faqSchema(city.faq),
        ]}
      />
      <Header />
      <Motion />
      <Toast />

      <main id="top">
        <section className="city-hero" aria-labelledby="city-title">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Nails with Lexus</Link></li>
                <li aria-current="page">Nails for {city.name}</li>
              </ol>
            </nav>
            <h1 id="city-title" className="city-hero__title display">
              <span className="rise"><span>{city.h1}</span></span>
            </h1>
            <p className="city-hero__where follow">{city.where}</p>
            <div className="hero__ctas follow" style={{ "--i": 1 } as React.CSSProperties}>
              <BookLink magnetic>
                <Instagram />
                Book on Instagram
              </BookLink>
              <a href="#prices" className="btn btn--ghost">See prices</a>
            </div>
            <ul className="city-photos" aria-label="Recent sets">
              {photos.map((p, i) => (
                <li key={p.file} className="tile follow" style={{ "--i": i + 2 } as React.CSSProperties}>
                  <figure className="m-0">
                    <div className="tile__frame">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        width={p.width}
                        height={p.height}
                        placeholder="blur"
                        blurDataURL={p.blurDataURL}
                        sizes="(min-width: 900px) 300px, 46vw"
                        preload={i === 0}
                      />
                    </div>
                    <figcaption><Heart />{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section city-focus" aria-labelledby="focus-title">
          <div className="wrap city-focus__grid">
            <h2 id="focus-title" className="section-title display text-[var(--cherry)] m-0">{city.focus.heading}</h2>
            <div data-arrive="rise">
              {city.focus.body.map((para) => (
                <p key={para} className="lede">{para}</p>
              ))}
              <p className="city-focus__more">
                <Link className="link" href="/#sets">See all the sets</Link>
              </p>
            </div>
          </div>
        </section>

        <section id="prices" className="section services" aria-labelledby="prices-title">
          <div className="wrap">
            <h2 id="prices-title" className="section-title display m-0">The menu</h2>
            <p className="lede">Same prices for every town. Add-ons go on any set.</p>
            <PriceMenu />
          </div>
        </section>

        <BookingSteps />

        <section id="faq" className="section faq" aria-labelledby="faq-title">
          <div className="wrap faq__grid">
            <h2 id="faq-title" className="section-title display text-[var(--cherry)] m-0">{city.name} questions</h2>
            <div>
              {city.faq.map((item) => (
                <details key={item.q} className="qa" name="faq">
                  <summary>
                    {item.q}
                    <span className="plus" aria-hidden><Plus /></span>
                  </summary>
                  <div className="answer"><p>{item.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section area area--compact" aria-labelledby="others-title">
          <div className="wrap">
            <h2 id="others-title" className="section-title display m-0">Nearby, too</h2>
            <p className="lede">
              Lexus takes clients from Draper to Mapleton, all from her at-home salon in Provo.
            </p>
            <ul className="city-links">
              {others.map((c) => (
                <li key={c.slug}><Link href={`/nails/${c.slug}`}>Nails for {c.name}</Link></li>
              ))}
              <li><Link href="/">Nails with Lexus home</Link></li>
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
