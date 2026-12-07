"use client";

import { identify, init, track } from "@bivrotha/sdk";
import { useEffect, useState } from "react";
import { consentStatus, gate, setConsent } from "./consent";

export default function Home() {
  const [consent, setStatus] = useState<string>("unknown");
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    init({ propertyKey: process.env.NEXT_PUBLIC_BIVROTHA_PROPERTY_KEY ?? "", consent: gate });
    setStatus(consentStatus());
    track("page_view", { path: location.pathname }); // held in memory while consent is unknown, sent on accept, dropped on decline
  }, []);

  const choose = (granted: boolean) => {
    setConsent(granted);
    setStatus(consentStatus());
  };

  const signUp = async () => {
    const accountId = "user_123";
    identify({ accountId });
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ accountId, email: "jane@example.com", consent: consentStatus() }),
    });
    const body = JSON.stringify(await res.json());
    setLog((l) => [...l, `POST /api/signup -> ${res.status} ${body}`]);
  };

  return (
    <main>
      <h1>Bivrotha Next.js quickstart</h1>
      <p>Analytics consent: <strong>{consent}</strong></p>
      <button type="button" onClick={signUp}>Sign up as user_123</button>
      <pre>{log.join("\n")}</pre>
      {consent === "unknown" && (
        <div role="dialog" aria-label="Cookie consent" style={{ position: "fixed", bottom: 16, left: 16, right: 16, padding: 16, background: "#111", color: "#fff", borderRadius: 8 }}>
          We use first-party analytics to improve this site.{" "}
          <button type="button" onClick={() => choose(true)}>Accept</button>{" "}
          <button type="button" onClick={() => choose(false)}>Decline</button>
        </div>
      )}
    </main>
  );
}
