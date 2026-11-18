import BookLink from "./BookLink";
import { Bow, Heart } from "./icons";
import { ADD_ONS, SERVICES } from "@/content/site";

function bookMessage(service: string) {
  return `Hi Lexus! I'd love to book ${service} ✨`;
}

// The services list with "Book this" buttons, plus the add-ons card.
export default function PriceMenu() {
  return (
    <div className="services__cols">
      <ul className="menu" data-arrive="leaders">
        {SERVICES.map((s, i) => (
          <li key={s.name} style={{ "--i": i } as React.CSSProperties}>
            <span className="name">{s.name}</span>
            <span className="leader" aria-hidden />
            <span className={s.price.startsWith("$") ? "price" : "price price--ask"}>{s.price}</span>
            <span className="note">{s.note}</span>
            <BookLink className="btn btn--white menu__book" message={bookMessage(s.bookAs ?? s.name)} aria-label={`Book this: ${s.name}`}>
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
  );
}
