"use client";

import { useBivrotha, useTrack } from "@bivrotha/next/client";
import { useEffect, useState } from "react";
import { consentStatus, setConsent } from "./consent";

export default function Demo() {
  const track = useTrack();
  const bv = useBivrotha();
  const [consent, setStatus] = useState<string>("unknown");
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => setStatus(consentStatus()), []);

  const choose = (purposes: ("analytics" | "personalization")[]) => {
    setConsent(purposes); // held events are sent on accept and dropped on decline
    setStatus(consentStatus());
  };

  const signUp = async () => {
    const accountId = "user_123";
    bv?.identify({ accountId });
    track("cta_clicked", { cta: "signup" });
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ accountId, email: "jane@example.com" }),
    });
    const body = JSON.stringify(await res.json());
    setLog((l) => [...l, `POST /api/signup -> ${res.status} ${body}`]);
  };

  return (
    <>
      <p>
        Consent: <strong>{consent}</strong>
      </p>
      <button type="button" onClick={signUp}>
        Sign up as user_123
      </button>
      <pre>{log.join("\n")}</pre>
      {consent === "unknown" && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          style={{ position: "fixed", bottom: 16, left: 16, right: 16, padding: 16, background: "#111", color: "#fff", borderRadius: 8 }}
        >
          We use first-party analytics to improve this site.{" "}
          <button type="button" onClick={() => choose(["analytics", "personalization"])}>
            Accept
          </button>{" "}
          <button type="button" onClick={() => choose([])}>
            Decline
          </button>
        </div>
      )}
    </>
  );
}
