// SPDX-License-Identifier: AGPL-3.0-or-later

import type { ReactNode } from "react";

export const metadata = { title: "Vestra" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 24 }}>{children}</body>
    </html>
  );
}
