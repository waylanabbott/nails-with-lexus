import Link from "next/link";
import BookLink from "./BookLink";
import { Heart, Instagram } from "./icons";
import { CITIES } from "@/content/cities";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/content/site";

// Footer plus the phone-only sticky book bar, shared by every page.
export default function SiteFooter() {
  return (
    <>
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
          <nav className="footer__areas" aria-label="Areas served">
            <span>Nails for</span>
            {CITIES.map((c) => (
              <Link key={c.slug} href={`/nails/${c.slug}`}>{c.name}</Link>
            ))}
          </nav>
          <div className="footer__row">
            <span>Nails with Lexus · At-home nail salon in Provo, Utah · <Link className="footer__legal" href="/privacy">Privacy</Link></span>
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
