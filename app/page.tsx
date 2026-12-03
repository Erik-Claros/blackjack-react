"use client";

import { BlackJackTable } from "@/components/BlackJackTable";

export default function Home() {
  return (
    <div className="h-screen w-full border-10 bg-green-900 border-yellow-950 overflow-hidden ">
      <BlackJackTable />
    </div>
  );
}
