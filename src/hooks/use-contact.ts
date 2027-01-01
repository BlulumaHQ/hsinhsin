import { useState } from "react";

// Same Formspree form as the Contact page.
const FORMSPREE_URL = "https://formspree.io/f/mwvrklpb";

export function useContact() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const send = async (d: { name: string; email: string; phone: string; company: string; subject: string; message: string; trap: string }) => {
    if (d.trap) { setState("done"); return; }
    setState("sending");
    try {
      const { trap: _trap, ...body } = d;
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...body, _subject: "HSIN HSIN Website Inquiry", _source: "HSIN HSIN Homepage" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };
  return { state, send };
}
