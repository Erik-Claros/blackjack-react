"use client";

import { BlackJackTable } from "@/components/BlackJackTable";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <BlackJackTable></BlackJackTable>
    </div>
  );
}
