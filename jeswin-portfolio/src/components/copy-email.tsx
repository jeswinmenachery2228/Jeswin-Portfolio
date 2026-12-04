"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Shows the address with a copy button, for visitors without a mail app. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* Clipboard unavailable: the address is still visible to copy by hand. */
        }
      }}
      className="mx-auto mt-6 inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-[13.5px] text-muted transition-colors hover:text-ink"
    >
      {email}
      {copied ? <Check className="size-4 text-blue" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : "Copy email address"}
      </span>
    </button>
  );
}
