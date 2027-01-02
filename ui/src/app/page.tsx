// SPDX-License-Identifier: AGPL-3.0-or-later

"use client";

import { useEffect, useState } from "react";
import { commands, type AppInfo } from "@/bindings";

// Spike 0.1: call one typed Rust command and render the result.
export default function Home() {
  const [info, setInfo] = useState<AppInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // tauri-specta 2.0 returns the value directly and rejects on a command error.
    commands
      .appInfo()
      .then(setInfo)
      .catch((e) => setError(String(e)));
  }, []);

  return (
    <main>
      <h1>Vestra (spike)</h1>
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
      {!info && !error && <p>Calling Rust…</p>}
      {info && (
        <dl>
          <dt>Name</dt>
          <dd>{info.name}</dd>
          <dt>Version</dt>
          <dd>{info.version}</dd>
          <dt>Data dir</dt>
          <dd>{info.dataDir}</dd>
        </dl>
      )}
    </main>
  );
}
