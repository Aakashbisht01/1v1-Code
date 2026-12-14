import { expect, test, type Page } from "@playwright/test";
import { execSync } from "node:child_process";

/* ============================================================================
   THE LAPTOP CLOSES MID-MATCH. Does the player find out, or does it just hang?

   Stage 0 is the deployment (§12), so the host is somebody's laptop and it
   WILL close. That makes this the normal ending, not an exotic failure.

   Before the veil, a dropped socket during a live match rendered nothing at
   all: `connected` was shown on the lobby and nowhere else, and the clock only
   moves on `match.clock`, so it froze at its last value along with the test
   bars and the pulse lines. The screen became indistinguishable from a hang,
   and the player had no way to tell whether to wait or reload.

   This asserts the two states separately, because merging them is the mistake:
   a brief drop must NOT claim the host is offline, and a sustained one must.
   ========================================================================= */

const password = "correct-horse-battery-staple";

async function register(page: Page): Promise<string> {
  const handle = `ho_${Math.random().toString(36).slice(2, 7)}`;
  await page.goto("/register");
  await page.fill('input[name="handle"]', handle);
  await page.fill('input[name="email"]', `${handle}@example.com`);
  await page.fill('input[name="password"]', password);
  await page.getByRole("button", { name: /create account/i }).click();
  await page.waitForURL("**/play");
  await expect(page.getByText(/^connected$/i)).toBeVisible({ timeout: 20_000 });
  return handle;
}

test(
  "a live match says the host went offline instead of freezing",
  { tag: "@needs-dev-routes" },
  async ({ browser }) => {
    test.setTimeout(240_000);

    const playerCtx = await browser.newContext();
    const partnerCtx = await browser.newContext();
    const play = await playerCtx.newPage();
    const spar = await partnerCtx.newPage();

    await register(play);
    await spar.goto("/dev/sparring");
    await expect(spar.getByText(/connected · sparring_/i)).toBeVisible({ timeout: 20_000 });

    await play.getByRole("button", { name: /^play$/i }).click();
    await spar.getByRole("button", { name: /join queue/i }).click();
    await play.getByRole("button", { name: /^accept$/i }).click({ timeout: 60_000 });
    await spar.getByRole("button", { name: /^accept$/i }).click();
    await expect(play.locator(".monaco-editor").first()).toBeVisible({ timeout: 60_000 });

    /* Nothing is claimed while the socket is healthy. Asserted so the veil
       cannot pass by being permanently visible — the shape of a check that
       cannot fail. */
    await expect(play.getByText(/the host went offline/i)).toBeHidden();
    await expect(play.getByText(/^reconnecting$/i)).toBeHidden();

    // The laptop closes: the gateway stops answering and does NOT come back.
    execSync("bash scripts/up.sh stop-gateway", { cwd: process.cwd(), stdio: "ignore" });

    try {
      /* A brief drop is a thin bar, not a verdict. This is the half that stops
         the UI from crying wolf every time a WebSocket blips. */
      await expect(play.getByText(/^reconnecting$/i)).toBeVisible({ timeout: 15_000 });
      await expect(play.getByText(/the host went offline/i)).toBeHidden();

      // Sustained: now the honest word, and it takes the screen.
      await expect(play.getByText(/the host went offline/i)).toBeVisible({ timeout: 30_000 });
      await expect(play.getByText(/not running while this is on screen/i)).toBeVisible();

      /* It must never claim an outcome it does not know. The gateway may be
         fine and the tunnel dropped; `match.rejoin` settles that on reconnect,
         not this screen. */
      await expect(play.getByText(/you (won|lost)/i)).toBeHidden();
    } finally {
      execSync("bash scripts/up.sh start-gateway", { cwd: process.cwd(), stdio: "ignore" });
    }

    /* And it clears itself when the host comes back — no reload, as the copy
       promises. A promise in UI copy is an assertion like any other. */
    await expect(play.getByText(/the host went offline/i)).toBeHidden({ timeout: 60_000 });

    await playerCtx.close();
    await partnerCtx.close();
  },
);
