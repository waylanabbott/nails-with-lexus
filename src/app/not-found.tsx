import Link from "next/link";
import { Heart } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="notfound">
      <Heart className="notfound__heart" />
      <h1 className="display">Oops, that page chipped.</h1>
      <p>Let&apos;s get you back to the good stuff.</p>
      <Link href="/" className="btn btn--cherry">Back to Nails with Lexus</Link>
    </main>
  );
}
