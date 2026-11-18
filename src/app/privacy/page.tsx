import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy | Nails with Lexus",
  description: "What this site collects: anonymous, cookieless page view counts. No forms, no accounts, no cookies.",
  alternates: { canonical: "/privacy" },
};

// Keep this page true to the code: if a form, cookie or new tracker is ever added, update it first.
export default function Privacy() {
  return (
    <>
      <Header />
      <main id="top" className="legal">
        <div className="wrap">
          <h1 className="display">Privacy</h1>
          <p className="lede">Short version: this site doesn&apos;t use cookies, has no forms or accounts, and only counts anonymous page views.</p>

          <h2>Page views</h2>
          <p>
            The site uses{" "}
            <a className="link" href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">
              Vercel Web Analytics
            </a>{" "}
            to count visits: which page was viewed, the referring site, and general details like country, browser and
            device type. It doesn&apos;t use cookies and doesn&apos;t identify you.
          </p>

          <h2>No forms, no cookies</h2>
          <p>
            There are no forms, logins or newsletters, and the site sets no cookies, so there&apos;s no cookie banner.
            The &ldquo;Book this&rdquo; buttons copy a message to your own clipboard; nothing is sent to us.
          </p>

          <h2>Booking on Instagram</h2>
          <p>
            Booking happens in Instagram DMs. When you tap a Book button you leave this site, and{" "}
            <a className="link" href="https://privacycenter.instagram.com/policy" target="_blank" rel="noopener noreferrer">
              Instagram&apos;s privacy policy
            </a>{" "}
            applies to anything you send there.
          </p>

          <h2>Hosting</h2>
          <p>
            The site is hosted by Vercel, which processes standard request data (like IP addresses) to deliver pages and
            protect the site from abuse.
          </p>

          <h2>Questions</h2>
          <p>
            Message <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@{INSTAGRAM_HANDLE}</a> on
            Instagram.
          </p>

          <p className="legal__updated">Last updated November 18, 2026. <Link className="link" href="/">Back to the site</Link></p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
