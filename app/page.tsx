import { anonymousIdFrom, consentFrom } from "@bivrotha/next/server";
import { cookies } from "next/headers";
import { bivrotha } from "../lib/bivrotha";
import Demo from "./demo";

type Features = { features?: { key: string; value?: number }[] };

// Reads the visitor's cookies, so it renders on every request.
export default async function Home() {
  const jar = await cookies();
  const subject = anonymousIdFrom(jar); // bvr_aid, written by the browser SDK once analytics is granted
  const personalize = consentFrom(jar).includes("personalization"); // bvr_consent
  let fashion = false;
  if (subject && personalize) {
    try {
      const { features = [] } = (await bivrotha().features(subject, ["affinity:*"], {
        purpose: "personalization",
      })) as Features;
      fashion = features.some((f) => f.key === "affinity:commerce.fashion" && (f.value ?? 0) > 0.5);
    } catch {
      // policy_denied or an unreachable edge: show the default
    }
  }
  return (
    <main>
      <h1>Bivrotha Next.js quickstart</h1>
      <h2>{fashion ? "Fashion picks for you" : "Welcome"}</h2>
      <Demo />
    </main>
  );
}
