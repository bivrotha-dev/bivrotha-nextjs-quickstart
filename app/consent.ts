import type { ConsentGate, ConsentStatus, Purpose } from "@bivrotha/sdk";

// The SDK is fail-closed: until this gate says "granted" it writes no storage and sends nothing.
// The banner's answer is kept in localStorage as the list of purposes the visitor agreed to.
const KEY = "bivrotha-consent";
const listeners = new Set<() => void>();

function answer(): Purpose[] | null {
  if (typeof localStorage === "undefined") return null;
  const v = localStorage.getItem(KEY);
  return v === null ? null : (v.split(",").filter(Boolean) as Purpose[]);
}

export function consentStatus(): ConsentStatus {
  const granted = answer();
  return granted === null ? "unknown" : granted.length > 0 ? "granted" : "denied";
}

export function setConsent(purposes: Purpose[]): void {
  localStorage.setItem(KEY, purposes.join(","));
  for (const fn of listeners) fn();
}

export const gate: ConsentGate = {
  status(purpose) {
    const granted = answer();
    if (granted === null) return "unknown";
    return granted.includes(purpose) ? "granted" : "denied";
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
