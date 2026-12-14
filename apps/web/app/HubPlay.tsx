"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QueuePicker, useQueueSelection } from "./QueuePicker";

/* ============================================================================
   The PLAY control — the largest element on the Hub, with the mode selector
   attached (§7).

   §6.1 says PLAY transforms in place into a queue card rather than navigating.
   That transformation lives on /play, which owns the socket; this is the
   entry point, and pressing it goes there and queues immediately so the
   player never presses PLAY twice for one intent.

   The mode selector REMEMBERS THE LAST MODE (§7), in localStorage rather than
   on the server: it is a preference about this browser, it must be readable
   before first paint to avoid the control flickering from one mode to another,
   and it is not worth a round trip.

   Blitz and Bo3 are Phase 4 and DEFERRED IN FULL (§12). They appear disabled
   rather than hidden for the same reason the rail shows Phase 3B items: a
   control that changes shape as features land teaches players to re-read it.
   ========================================================================= */

export function HubPlay() {
  const router = useRouter();
  const { selection, choose } = useQueueSelection();
  const [going, setGoing] = useState(false);

  const start = () => {
    setGoing(true);
    const query = new URLSearchParams({ queue: "1" });
    if (selection.mode === "INTERVIEW") {
      query.set("mode", "interview");
      query.set("company", selection.company);
      query.set("opponent", selection.opponent);
    }
    router.push("/play?" + query.toString());
  };

  return (
    <div className="border-line clip-corner flex flex-col border bg-surface">
      <QueuePicker selection={selection} choose={choose} />
      <button
        type="button"
        onClick={start}
        disabled={going}
        className="focus-ring group font-display text-ink bg-p1 hover:bg-p1 flex-1 px-8 py-10 text-[48px] font-extrabold leading-none tracking-[var(--track-display)] uppercase transition-transform duration-[160ms] hover:scale-[1.02] active:scale-[0.97] disabled:opacity-70"
      >
        {going ? "…" : "Play"}
      </button>


    </div>
  );
}
