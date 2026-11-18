/*
Mode:        Persuade (Instagram visitors on phones -> book a set)
World:       a fresh gel coat and a love note. Ballet-pink ground like a sheer builder gel, cherry red
             because "red is always a good idea", white hearts and bows stamped on top. Photos sit in
             almond-tip frames, the nail shape itself is the repeating device.
Palette:     pink #f7d6db / blush #fdeef0 grounds, oxblood ink #3b0d14, cherry #c8102e for actions and
             full cherry bands, oxblood #2a0a0f dark band. Light, like her bright salon.
Type:        Cherry Bomb One (bubbly display, set huge) + Figtree body.
Hero:        type sandwich: giant "Nails with Lexus", the reveal slider standing inside the letters with
             an outline copy in front, hearts and bows floating at three depths, a rotating badge.
Signature:   1) reveal slider sweeps on its own, then follows the scroll until you grab it
             2) Draper -> Mapleton route line draws itself, heart beating at Provo
             3) her captions light up word by word as you scroll
*/
import Image from "next/image";
import BookLink from "@/components/BookLink";
import CompareSlider from "@/components/CompareSlider";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Toast from "@/components/Toast";
import { Bow, Heart, HeartOutline, Horse, Instagram, Mountain, Plus, Ranch, Sparkle, Wave, Whisk } from "@/components/icons";
import { aboutPhoto, comparePairs, galleryPhotos } from "@/content/photos";
import { ADD_ONS, INSTAGRAM_HANDLE, INSTAGRAM_URL, SERVICE_AREA, SERVICES } from "@/content/site";

const HOME = "Provo";

const FAQ = [
  {
    q: "What's the difference between Builder Gel and Gel-X?",
    a: "Builder Gel is a strong gel built right over your natural nails to add strength and shape. Gel-X uses soft gel tips to add length right away. Not sure which one you want? Send Lexus a photo of your nails and she'll help you pick.",
  },
  {
    q: "Where is the salon?",
    a: "It's an at-home nail salon in Provo. For privacy, the address is shared once your appointment is booked.",
  },
  {
    q: "Do you take clients outside of Provo?",
    a: "Yes! Clients come from all over, Draper down to Mapleton. If you're somewhere in between, you're close.",
  },
  {
    q: "How do I book?",
    a: `DM @${INSTAGRAM_HANDLE} on Instagram with the set you want and the days that work for you. The "Book this" buttons on the price list copy a message for you, so you can just paste it in.`,
  },
  {
    q: "Can I bring inspo pics?",
    a: "Yes, please. Send them in your DM so Lexus can plan your set before you sit down.",
  },
  {
    q: "How much is nail art?",
    a: "Art is $1–5 per nail, depending on the detail. French tips and chrome or cat eye are $10 add-ons on any set.",
  },
];

const LOVES = [
  { icon: Mountain, label: "The outdoors" },
  { icon: Horse, label: "Horses" },
  { icon: Ranch, label: "Ranch life" },
  { icon: Wave, label: "Lake days" },
  { icon: Whisk, label: "Cooking and baking" },
];

const STEPS = [
  { title: "Pick your set", body: "Screenshot a favorite from the gallery or bring your own inspo." },
  { title: `DM @${INSTAGRAM_HANDLE}`, body: "Tell Lexus the service you want and the days that work for you." },
  { title: "Get your time and address", body: "She'll confirm your spot and send the address. See you in the chair!" },
];

const FLOATERS = [
  { kind: "heart", depth: 10, cls: "floater--far", style: { left: "44%", top: "8%", width: "2.2rem", "--i": 1, "--rot": "-10deg" } },
  { kind: "bow", depth: 18, cls: "floater--far", style: { right: "34%", top: "14%", width: "3.6rem", "--i": 2, "--rot": "8deg" } },
  { kind: "heart", depth: 26, cls: "", style: { right: "4%", top: "46%", width: "3rem", "--i": 3, "--rot": "12deg" } },
  { kind: "sparkle", depth: 20, cls: "floater--sparkle", style: { left: "44%", top: "70%", width: "1.6rem", "--i": 4, "--rot": "30deg" } },
  { kind: "bow", depth: 44, cls: "floater--near", style: { left: "52%", top: "86%", width: "5.5rem", "--i": 5, "--rot": "-8deg" } },
  { kind: "heart", depth: 52, cls: "floater--near", style: { right: "2%", top: "10%", width: "4.2rem", "--i": 6, "--rot": "-14deg" } },
] as const;

const BAND = ["Builder Gel", "Gel-X", "Chrome", "Cat eye", "French tips", "Nail art"];

function FloaterIcon({ kind }: { kind: string }) {
  if (kind === "bow") return <Bow />;
  if (kind === "sparkle") return <Sparkle />;
  return <Heart />;
}

function bookMessage(service: string) {
  return `Hi Lexus! I'd love to book ${service} ✨`;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: "Nails with Lexus",
  description: "At-home nail salon in Provo, Utah specializing in Builder Gel and Gel-X.",
  image: "/photos/02-cherry-red.jpg",
  address: { "@type": "PostalAddress", addressLocality: "Provo", addressRegion: "UT", addressCountry: "US" },
  areaServed: SERVICE_AREA.map((city) => ({ "@type": "City", name: `${city}, UT` })),
  priceRange: "$30–$50",
  sameAs: [INSTAGRAM_URL],
  employee: { "@type": "Person", name: "Lexus Abbott", jobTitle: "Licensed nail technician" },
  makesOffer: SERVICES.map((s) => ({
    "@type": "Offer",
    price: s.price.replace("$", ""),
    priceCurrency: "USD",
    itemOffered: { "@type": "Service", name: s.name },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <Motion />
      <Toast />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero" data-depth-stage aria-labelledby="hero-title">
          <div className="floaters" aria-hidden>
            {FLOATERS.map((f, i) => (
              <span key={i} className={`floater ${f.cls}`} style={{ ...f.style, "--depth": f.depth } as unknown as React.CSSProperties}>
                <FloaterIcon kind={f.kind} />
              </span>
            ))}
          </div>
          <div className="wrap hero__grid">
            <h1 id="hero-title" className="hero__title display">
              <span className="rise"><span style={{ "--i": 0 } as React.CSSProperties}>Nails</span></span>
              <span className="rise l2"><span style={{ "--i": 1 } as React.CSSProperties}><small>with</small>Lexus</span></span>
            </h1>

            <div className="hero__stage">
              <div className="hero__stage-in">
                <CompareSlider pairs={comparePairs} />
              </div>
              <div className="hero__badge follow" style={{ "--i": 3 } as React.CSSProperties} aria-hidden>
                <div className="badge-wrap">
                  <svg className="badge" viewBox="0 0 100 100">
                    <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none" />
                    <text><textPath href="#ring">At-home nail salon · Provo, Utah · </textPath></text>
                  </svg>
                  <Heart className="badge-heart" />
                </div>
              </div>
            </div>

            {/* Outline copy in front of the slider so the photo reads as standing inside the letters */}
            <div className="hero__title-front display" aria-hidden>
              <span className="rise"><span style={{ "--i": 0 } as React.CSSProperties}>Nails</span></span>
              <span className="rise l2"><span style={{ "--i": 1 } as React.CSSProperties}><small>with</small>Lexus</span></span>
            </div>

            <div className="hero__copy">
              <p className="follow" style={{ "--i": 0 } as React.CSSProperties}>
                Builder Gel and Gel-X from a cozy at-home nail salon in Provo. Neutral, but never boring.
              </p>
              <div className="hero__ctas follow" style={{ "--i": 1 } as React.CSSProperties}>
                <BookLink magnetic>
                  <Instagram />
                  Book on Instagram
                </BookLink>
                <a href="#sets" className="btn btn--ghost">See the sets</a>
              </div>
              <p className="hero__corner follow" style={{ "--i": 2 } as React.CSSProperties}>
                Provo, Utah · Draper to Mapleton
              </p>
            </div>
          </div>
        </section>

        <div className="band-clip" aria-hidden>
        <div className="band">
          {[0, 1].map((n) => (
            <div key={n} className="band__track">
              {BAND.map((word) => (
                <span key={word} className="inline-flex items-center gap-[1.4rem]">
                  {word}
                  <Heart />
                </span>
              ))}
            </div>
          ))}
        </div>
        </div>

        {/* ---------- Statement ---------- */}
        <section className="section statement" aria-label="A note from Lexus">
          <Heart className="statement__heart" />
          <div className="wrap">
            <p className="statement__text display">
              {"Neutral, but never boring. Red is always a good idea.".split(" ").map((w, i) => (
                <span key={i}><span className="w">{w}</span> </span>
              ))}
              <em>
                {"And a little cherry moment never hurt anyone.".split(" ").map((w, i) => (
                  <span key={i}><span className="w">{w}</span> </span>
                ))}
              </em>
            </p>
            <p className="statement__sign"><Heart className="w-4 text-[var(--cherry)]" /> xo, Lexus</p>
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="sets" className="section gallery" aria-labelledby="sets-title">
          <div className="wrap">
            <div className="gallery__head">
              <div>
                <h2 id="sets-title" className="section-title display text-[var(--cherry)] m-0">The sets</h2>
                <p className="lede">Real sets from Lexus&apos;s chair. Pick a style to narrow it down.</p>
              </div>
            </div>
            <Gallery photos={galleryPhotos} />
          </div>
        </section>

        {/* ---------- Services & pricing ---------- */}
        <section id="prices" className="section services" aria-labelledby="prices-title">
          <div className="wrap">
            <h2 id="prices-title" className="section-title display m-0">The menu</h2>
            <p className="lede">Simple prices, no surprises. Add-ons go on any set.</p>
            <div className="services__cols">
              <ul className="menu" data-arrive="leaders">
                {SERVICES.map((s, i) => (
                  <li key={s.name} style={{ "--i": i } as React.CSSProperties}>
                    <span className="name">{s.name}</span>
                    <span className="leader" aria-hidden />
                    <span className="price">{s.price}</span>
                    <span className="note">{s.note}</span>
                    <BookLink
                      className="btn btn--white menu__book"
                      message={bookMessage(s.bookAs ?? s.name)}
                      aria-label={`Book ${s.name}`}
                    >
                      <Heart className="w-4" />
                      Book this
                    </BookLink>
                  </li>
                ))}
              </ul>
              <div className="services__addons" data-arrive="tilt">
                <Bow className="services__bow" />
                <h3>Add a little extra</h3>
                <ul className="menu menu--small" data-arrive="leaders">
                  {ADD_ONS.map((s, i) => (
                    <li key={s.name} style={{ "--i": i } as React.CSSProperties}>
                      <span className="name">{s.name}</span>
                      <span className="leader" aria-hidden />
                      <span className="price">{s.price}</span>
                      {s.note && <span className="note">{s.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- How to book ---------- */}
        <section className="howto" aria-labelledby="howto-title">
          <div className="wrap">
            <h2 id="howto-title" className="howto__title display">How to book</h2>
            <ol className="steps" data-arrive="slots">
              {STEPS.map((step, i) => (
                <li key={step.title} style={{ "--i": i, "--r": `${(i - 1) * 2}deg` } as React.CSSProperties}>
                  <span className="steps__num display" aria-hidden>{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="howto__ctas">
              <BookLink magnetic>
                <Instagram />
                Message Lexus
              </BookLink>
              <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                or visit @{INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="wrap about__grid">
            <div className="about__photo">
              <div className="frame" data-arrive="wipe">
                <Image
                  src={aboutPhoto.src}
                  alt={aboutPhoto.alt}
                  width={aboutPhoto.width}
                  height={aboutPhoto.height}
                  placeholder="blur"
                  blurDataURL={aboutPhoto.blurDataURL}
                  sizes="(min-width: 900px) 460px, 90vw"
                />
              </div>
              <span className="about__sticker">Just married!</span>
            </div>
            <div className="about__text" data-arrive="rise">
              <h2 id="about-title" className="section-title display text-[var(--cherry)] m-0">Hi, I&apos;m Lexus</h2>
              <p className="lede">
                I&apos;m a licensed nail tech with a little at-home salon in Provo. I grew up in Arizona, moved to
                Utah, and got married this year.
              </p>
              <p>
                When I&apos;m not doing nails you&apos;ll find me outside: with the horses, soaking up ranch life, or out
                on the lake. I love cooking and baking too, so expect some recipe talk while you&apos;re in my chair.
                Come as you are, bring your inspo, and leave with a set you can&apos;t stop looking at.
              </p>
              <ul className="loves" aria-label="Things Lexus loves">
                {LOVES.map(({ icon: Icon, label }) => (
                  <li key={label}><Icon />{label}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Service area ---------- */}
        <section id="area" className="section area" aria-labelledby="area-title">
          <div className="wrap area__grid">
            <div>
              <h2 id="area-title" className="section-title display m-0">Draper to Mapleton</h2>
              <p className="lede">
                The chair is in Provo, and clients drive in from all along I-15. If your town is on the line,
                you&apos;re close.
              </p>
              <p className="area__note">
                The salon is in Lexus&apos;s home in Provo. You&apos;ll get the address once your appointment is booked.
              </p>
            </div>
            <ol className="route" data-arrive="route" aria-label="Towns served, north to south">
              {SERVICE_AREA.map((town, i) => (
                <li key={town} className={town === HOME ? "home" : undefined} style={{ "--i": i } as React.CSSProperties}>
                  {town === HOME && <Heart />}
                  {town}
                  {town === HOME && <small>home base</small>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section className="section reviews" aria-labelledby="reviews-title">
          <div className="wrap">
            <h2 id="reviews-title" className="section-title display text-[var(--cherry)] m-0">Kind words</h2>
            <p className="lede">
              Reviews are coming soon. Been in Lexus&apos;s chair? She&apos;d love to hear how your set is holding up.
            </p>
            <ul className="slots" data-arrive="slots">
              {[0, 1, 2].map((i) => (
                <li key={i} className="slot" style={{ "--i": i, "--r": `${(i - 1) * 3}deg` } as React.CSSProperties}>
                  <div>
                    <HeartOutline />
                    <p>Your review could live here</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section faq" aria-labelledby="faq-title">
          <div className="wrap faq__grid">
            <div>
              <h2 id="faq-title" className="section-title display text-[var(--cherry)] m-0">Good questions</h2>
              <p className="lede">Still wondering? DM Lexus, she&apos;s happy to help.</p>
            </div>
            <div>
              {FAQ.map((item) => (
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
      </main>

      <footer className="footer">
        <div className="wrap">
          <p className="footer__big">See you in the chair.</p>
          <div className="footer__ctas">
            <BookLink className="btn btn--cherry">
              <Instagram />
              Book on Instagram
            </BookLink>
            <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@{INSTAGRAM_HANDLE}</a>
          </div>
          <div className="footer__row">
            <span>Nails with Lexus · At-home nail salon in Provo, Utah</span>
            <span>Made with <Heart className="inline w-3 align-[-1px] text-[var(--cherry)]" title="love" /> in Provo</span>
          </div>
        </div>
      </footer>

      <div className="bookbar" data-show="false">
        <BookLink>
          <Instagram />
          Book on Instagram
        </BookLink>
        <a href="#prices" className="btn btn--ghost">Prices</a>
      </div>
    </>
  );
}
