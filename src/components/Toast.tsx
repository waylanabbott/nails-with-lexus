"use client";

import { useEffect, useState } from "react";
import { Heart } from "./icons";

const EVENT = "nwl:toast";

export function showToast(text: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: text }));
}

export default function Toast() {
  const [message, setMessage] = useState<{ text: string; id: number } | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      clearTimeout(timer);
      setMessage({ text: (e as CustomEvent<string>).detail, id: Date.now() });
      timer = setTimeout(() => setMessage(null), 4200);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && (
        <p key={message.id} className="toast">
          <Heart className="toast__heart" />
          {message.text}
        </p>
      )}
    </div>
  );
}
