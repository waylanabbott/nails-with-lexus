// TODO(later): booking request form that emails Lexus through Resend. Not wired up yet;
// see "Later: request form" in the README for the plan. Nothing imports this file.
//
// Plan when it comes back:
// - Fields: name, phone, optional email (used as reply_to), service, preferred day.
// - A server action reads RESEND_API_KEY and BOOKING_TO_EMAIL (server-only, never NEXT_PUBLIC_).
// - Send with a plain fetch to https://api.resend.com/emails from onboarding@resend.dev until a domain is verified.
// - Honeypot field + a small per-IP rate limit so spam can't burn the 100/day free quota.
//
// "use client";
//
// import { useActionState } from "react";
// import { requestBooking, type RequestState } from "@/app/actions";
// const FORM_SERVICES = ["Builder Gel, long", "Builder Gel, short", "Gel-X", "Gel polish manicure", "Not sure yet"];
// const FORM_DAYS = ["I'm flexible", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
//
// export default function RequestForm() {
//   const [state, action, pending] = useActionState<RequestState, FormData>(requestBooking, { status: "idle" });
//   if (state.status === "sent") return <p>Got it! Lexus will text you back soon.</p>;
//   return (
//     <form action={action} noValidate>
//       <input name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
//       <label>Name <input name="name" autoComplete="name" required /></label>
//       <label>Phone <input name="phone" type="tel" autoComplete="tel" required /></label>
//       <label>Email (optional) <input name="email" type="email" autoComplete="email" /></label>
//       <label>Service <select name="service">{FORM_SERVICES.map((s) => <option key={s}>{s}</option>)}</select></label>
//       <label>Preferred day <select name="day">{FORM_DAYS.map((d) => <option key={d}>{d}</option>)}</select></label>
//       <button disabled={pending}>{pending ? "Sending…" : "Send request"}</button>
//     </form>
//   );
// }
export {};
