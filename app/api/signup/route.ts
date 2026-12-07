import { Bivrotha } from "@bivrotha/node";

// Built per request so `next build` does not need the secret (the constructor throws without a key).
const client = () =>
  new Bivrotha({
    baseUrl: process.env.BIVROTHA_BASE_URL ?? "https://edge.bivrotha.net",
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
  // The Node SDK sends what you give it, so the server enforces the visitor's choice itself.
  if (consent !== "granted") return Response.json({ sent: false, reason: "no consent" });
  const bivrotha = client();
  await bivrotha.track("signed_up", { plan: "free" }, { accountId });
  await bivrotha.identify({ accountId, contact: { email } });
  return Response.json({ sent: true });
}
