"use client";

import { BOOK_URL } from "@/content/site";
import { showToast } from "./Toast";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** When set, this message is copied first so the visitor can paste it into the DM. */
  message?: string;
  magnetic?: boolean;
  "aria-label"?: string;
};

// Every Book button on the site. Opens the Instagram DM thread in a new tab/app,
// so the page (and the toast) stay put behind it.
export default function BookLink({ children, className = "btn btn--cherry", message, magnetic, ...rest }: Props) {
  function onClick() {
    if (!message) return;
    // Started inside the click so the browser counts it as a user gesture.
    navigator.clipboard
      ?.writeText(message)
      .then(() => showToast("Message copied, just paste it in the DM."))
      .catch((err) => {
        console.warn("Clipboard copy failed", err);
        showToast("Opening Instagram. Tell Lexus which set you'd love!");
      });
  }

  return (
    <a
      href={BOOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
      data-magnetic={magnetic ? "" : undefined}
      aria-label={rest["aria-label"]}
    >
      {children}
    </a>
  );
}
