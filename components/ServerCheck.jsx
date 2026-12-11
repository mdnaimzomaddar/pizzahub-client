"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api-client";

export default function ServerCheck() {
  const [result, setResult] = useState("Checking with server...");

  useEffect(() => {
    apiFetch("/api/me")
      .then((data) => setResult(`✅ Server verified you: ${data.user.name} (${data.user.role})`))
      .catch((err) => setResult(`❌ ${err.message}`));
  }, []);

  return (
    <p className="mt-4 rounded-md border bg-white p-3 text-sm text-gray-700">{result}</p>
  );
}