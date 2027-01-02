import { useState } from "react";

// Emailed through Resend (HQ edge function site-form).
export const CONTACT_URL = "https://uzdjwpkgldzhnoxjeyrw.supabase.co/functions/v1/site-form";

export function useContact() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const send = async (d: { name: string; email: string; phone: string; company: string; subject: string; message: string; trap: string }) => {
    if (d.trap) { setState("done"); return; }
    setState("sending");
    try {
      const { trap: _trap, ...body } = d;
      const res = await fetch(CONTACT_URL, {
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
