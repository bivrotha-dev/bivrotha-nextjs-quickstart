import { Bivrotha } from "@bivrotha/node";

// Built per request so `next build` does not need the secret (the constructor throws without a key).
const client = () =>
  new Bivrotha({
    baseUrl: process.env.BIVROTHA_BASE_URL ?? "https://edge.bivrotha.com",
    propertyId: process.env.BIVROTHA_PROPERTY_ID,
    apiKey: process.env.BIVROTHA_API_KEY ?? "",
  });

export async function POST(req: Request) {
  const { accountId, email, consent } = (await req.json()) as {
    accountId?: string;
    email?: string;
    consent?: string;
  };
  if (!accountId) return Response.json({ error: "accountId required" }, { status: 400 });
  // The SDK is fail-closed: without the visitor's consent nothing is sent.
  const visitor = client().withConsent(consent === "granted" ? ["analytics"] : []);
  const sent = await visitor.track("signed_up", { plan: "free" }, { accountId });
  if (sent) await visitor.identify({ accountId, contact: { email } });
  await visitor.flush(); // track() is queued; send before the function is frozen
  return Response.json(sent ? { sent } : { sent, reason: "no consent" });
}
