"use client";

import { useState } from "react";

const palette = [
  "bg-orange-700",
  "bg-indigo-600",
  "bg-emerald-700",
  "bg-gradient-to-br from-fuchsia-600 to-pink-700",
];

function initials(name: string) {
  const words = name.split(/\s+/).filter((w) => w && !w.endsWith("."));
  const picked = (words.length ? words : [name]).slice(0, 2);
  return picked.map((w) => w[0]).join("").toUpperCase();
}

// Shows the photo when there is one, and falls back to initials if it is missing or fails to load.
export default function Avatar({ name, photo }: { name: string; photo?: string }) {
  const [failed, setFailed] = useState(false);
  const color = palette[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length];

  if (photo && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo} alt="" width={48} height={48} onError={() => setFailed(true)} className="h-12 w-12 shrink-0 rounded-full object-cover" />
    );
  }
  return (
    <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${color}`}>
      {initials(name)}
    </span>
  );
}
