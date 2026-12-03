"use client";

import { BlackJackTable } from "@/components/BlackJackTable";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-green-900 border-10 border-yellow-950 ">
      <BlackJackTable />
    </div>
  );
}
