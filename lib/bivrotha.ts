import { Bivrotha } from "@bivrotha/node";

// Built per call so `next build` does not need the secret (the constructor throws without a key).
// BIVROTHA_API_KEY, BIVROTHA_PROPERTY_ID and BIVROTHA_TEST come from the environment.
export const bivrotha = () => new Bivrotha();
