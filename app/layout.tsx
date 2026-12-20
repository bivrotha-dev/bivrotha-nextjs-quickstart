import type { ReactNode } from "react";
import { Providers } from "./providers";

export const metadata = { title: "Bivrotha Next.js quickstart" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "2rem auto" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
