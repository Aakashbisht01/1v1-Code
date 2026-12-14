import { prisma } from "@1v1/db";
import { ReplayViewer } from "./ReplayViewer";

/* The viewer is a client component: it scrubs, which is interaction. The page
   is a thin shell so the route stays a server component and the log is fetched
   by the browser from /api/replay/<id> — the same bytes the tests read. */
export const dynamic = "force-dynamic";

export default async function ReplayPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;
  const coach = await prisma.submission.findFirst({
    where: { matchId, userId: "interview-practice-bot", verdict: "ACCEPTED", match: { state: "FINISHED" } },
    select: { source: true },
  });
  return <>
    {coach && <details className="mx-auto my-4 max-w-5xl border border-line p-4">
      <summary className="cursor-pointer">View the coach's accepted Python solution</summary>
      <pre className="mt-3 overflow-x-auto text-sm">{coach.source}</pre>
    </details>}
    <ReplayViewer matchId={matchId} />
  </>;
}
