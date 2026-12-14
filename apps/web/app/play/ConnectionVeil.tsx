"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================================
   "The host went offline" — the honest version of a frozen match screen.

   THE BUG THIS EXISTS FOR. `connected` was rendered on the lobby and nowhere
   else, so during a live match a dropped socket showed NOTHING. The clock only
   moves on `match.clock` from the server, so it freezes at its last value; the
   test bars, the pulse lines and the status tickers freeze with it. The result
   is a match screen that looks exactly like the application hung, with no way
   for the player to tell whether to wait, reload, or give up.

   That matters more now than it did. Stage 0 is the deployment (§12), which
   means the host is a laptop that closes — and a closing laptop is the NORMAL
   way this ends, not an exotic failure.

   TWO STATES, BECAUSE THEY DESERVE DIFFERENT ANSWERS.

     reconnecting  Socket.IO is retrying and usually wins within a second or
                   two. Saying "the host went offline" here would be a lie
                   most of the time, and one the player would catch when it
                   came back. It is a thin bar, not a takeover.

     offline       Sustained. Now it IS the honest word, and it takes the
                   screen — because the match is not continuing behind it and
                   pretending otherwise is the thing being fixed.

   The threshold is time, not retry count: Socket.IO's backoff means a fixed
   number of attempts is a different wall time on every network.

   IT NEVER CLAIMS THE MATCH IS OVER. We do not know that. The gateway may be
   fine and the tunnel may have dropped; on reconnect the client asks
   `match.rejoin` and gets a resync, a real ending, or an explicit "no such
   match" — so this screen's job is to describe the CONNECTION and then get out
   of the way, not to guess the outcome.
   ========================================================================= */

/** Below this, a drop is almost always Socket.IO winning its retry. */
const OFFLINE_AFTER_MS = 8000;

/** How often the veil re-reads the clock. Cheap, and it only runs while mounted. */
const TICK_MS = 1000;

export function ConnectionVeil({ connected }: { connected: boolean }) {
  /* A SELF-CONTAINED TICKER, NOT A TIMER PER STATE CHANGE.
   *
   * The obvious shape is `useEffect(() => setTimeout(...), [connected])` — arm
   * a timer on drop, clear it on return. Written that way, it never fired, and
   * chasing that was worth more than the fix: instrumentation showed the
   * component's render count and its measured downtime BOTH frozen while the
   * page's own timers ticked happily, which looked like React had stopped
   * scheduling.
   *
   * It had not. Dumping `document.body.innerText` — which is what I should have
   * done first instead of inferring from counters — showed the page rendering
   * "NOT SIGNED IN". A transport error was falling through `page.tsx`'s
   * `authError` branches and replacing the whole match screen, so this
   * component was UNMOUNTED, not stuck, and its counters froze because it no
   * longer existed. That bug is fixed at its source in `page.tsx`.
   *
   * The ticker stays anyway, because it is the better shape for this
   * particular component: nothing has to re-fire on a prop change for it to be
   * correct, which is worth having in the one thing whose job is to be right
   * when everything else has stopped working.
   */
  const downSince = useRef<number | null>(null);
  const [, force] = useState(0);

  // performance.now(), not Date.now() — §11's time discipline is not just a
  // server rule, and this is a DURATION.
  if (!connected && downSince.current === null) downSince.current = performance.now();
  if (connected && downSince.current !== null) downSince.current = null;

  useEffect(() => {
    const id = window.setInterval(() => force((n) => n + 1), TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const downFor = downSince.current === null ? 0 : performance.now() - downSince.current;
  if (connected) return null;

  if (downFor < OFFLINE_AFTER_MS) {
    return (
      <div
        role="status"
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-center gap-2 bg-elevated/95 py-1.5 backdrop-blur-sm"
      >
        <span className="bg-clock h-1.5 w-1.5 rotate-45" aria-hidden="true" />
        <span className="font-display text-fg-dim text-11 font-bold tracking-[var(--track-hud)] uppercase">
          Reconnecting
        </span>
      </div>
    );
  }

  return (
    <div
      role="alertdialog"
      aria-label="Connection lost"
      className="fixed inset-0 z-50 grid place-items-center bg-ink/92 px-6 backdrop-blur-sm"
    >
      <div className="border-line clip-corner max-w-md border bg-surface px-7 py-6 text-center">
        <p className="font-display text-fg text-20 font-extrabold tracking-[var(--track-display)] uppercase">
          The host went offline
        </p>
        <p className="text-fg-dim mt-3 text-14 leading-relaxed">
          This match is served from someone&rsquo;s computer, and it stopped answering. The match
          is not running while this is on screen.
        </p>
        <p className="text-fg-faint mt-3 text-13 leading-relaxed">
          It will pick up by itself if the host comes back — nothing here needs a reload.{" "}
          <span className="text-fg-dim">
            Your result was saved up to the last completed submission.
          </span>
        </p>
        {/* No retry button. Socket.IO is already retrying, and a button that
            duplicates an automatic action either does nothing or looks broken
            when the automatic one wins first. */}
        <p className="font-display text-fg-faint mt-4 text-11 font-bold tracking-[var(--track-hud)] uppercase">
          Still trying to reconnect
        </p>
      </div>
    </div>
  );
}
