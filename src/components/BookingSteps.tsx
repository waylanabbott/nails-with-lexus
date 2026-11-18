import BookLink from "./BookLink";
import { Instagram } from "./icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/content/site";

const STEPS = [
  { title: "Pick your set", body: "Screenshot a favorite from the gallery or bring your own inspo." },
  { title: `DM @${INSTAGRAM_HANDLE}`, body: "Tell Lexus the service you want and the days that work for you." },
  { title: "Get your time and address", body: "Your appointment time and the address come by DM once you're booked." },
];

export default function BookingSteps() {
  return (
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
  );
}
