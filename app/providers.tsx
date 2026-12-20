"use client";

import { BivrothaNext } from "@bivrotha/next/client";
import type { ReactNode } from "react";
import { gate } from "./consent";

// A client component, because the consent gate is a function and cannot cross from a server component.
export function Providers({ children }: { children: ReactNode }) {
  return (
    <BivrothaNext
      options={{
        propertyKey: process.env.NEXT_PUBLIC_BIVROTHA_PROPERTY_KEY ?? "",
        consent: gate,
        storage: "cookie", // the anonymous id in the first-party cookie bvr_aid, readable on the server
        consentCookie: true, // the granted purposes in bvr_consent, readable on the server
      }}
    >
      {children}
    </BivrothaNext>
  );
}
