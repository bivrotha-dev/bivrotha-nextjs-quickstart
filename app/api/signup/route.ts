import { nextRequest } from "@bivrotha/node/middleware";
import { bivrotha } from "../../../lib/bivrotha";

export async function POST(req: Request) {
  const { accountId, email, eventId } = (await req.json()) as {
    accountId?: string;
    email?: string;
    eventId?: string;
  };
  if (!accountId) return Response.json({ error: "accountId required" }, { status: 400 });
  // Consent and the anonymous id come from the bvr_consent and bvr_aid cookies the browser SDK wrote.
  // The SDK is fail-closed: without the visitor's consent nothing is sent.
  const visitor = nextRequest(bivrotha(), req);
  const sent = await visitor.track("signup", { plan: "free" }, { accountId }, { eventId });
  if (sent) await visitor.identify({ accountId, contact: { email } }); // the edge tokenises the email
  await visitor.flush(); // track() is queued; send before the function is frozen
  return Response.json(sent ? { sent } : { sent, reason: "no consent" });
}
