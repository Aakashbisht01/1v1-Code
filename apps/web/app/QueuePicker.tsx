"use client";

import { useEffect, useState } from "react";
import {
  COMPANY_NAMES, COMPANY_QUESTIONS, INTERVIEW_QUESTIONS, INTERVIEW_SOURCE,
  QueueJoinSchema, type QueueSelection, type Company,
} from "@1v1/proto";

const preferenceKey = "1v1.queueSelection";
const ranked: QueueSelection = { mode: "RANKED" };

export function readQueueSelection(): QueueSelection {
  if (typeof window === "undefined") return ranked;
  let saved: QueueSelection = ranked;
  try {
    const parsed = QueueJoinSchema.safeParse(JSON.parse(localStorage.getItem(preferenceKey) ?? "null"));
    if (parsed.success) saved = parsed.data;
  } catch { /* Storage is optional. */ }
  const query = new URLSearchParams(window.location.search);
  if (query.get("mode") === "interview") {
    const company = COMPANY_NAMES.find(name => name === query.get("company"))
      ?? (saved.mode === "INTERVIEW" ? saved.company : "Google");
    const opponent = query.get("opponent") ?? (saved.mode === "INTERVIEW" ? saved.opponent : "bot");
    return { mode: "INTERVIEW", company, opponent: opponent === "human" ? "human" : "bot" };
  }
  return saved;
}

export function useQueueSelection() {
  const [selection, setSelection] = useState<QueueSelection>(ranked);
  useEffect(() => { setSelection(readQueueSelection()); }, []);
  function choose(value: QueueSelection) {
    setSelection(value);
    try { localStorage.setItem(preferenceKey, JSON.stringify(value)); } catch { /* Storage is optional. */ }
    const url = new URL(window.location.href);
    if (url.searchParams.has("mode")) {
      url.searchParams.delete("mode");
      window.history.replaceState({}, "", url);
    }
  }
  return { selection, choose };
}

const field = "focus-ring border-line bg-black/30 text-fg rounded-sm border px-3 py-2 text-sm";
export function QueuePicker({ selection, choose }: {
  selection: QueueSelection; choose: (next: QueueSelection) => void;
}) {
  const interview = selection.mode === "INTERVIEW" ? selection : null;
  return (
    <section aria-label="Match settings" className="border-line bg-surface flex flex-col gap-4 border p-4">
      <label className="text-fg-dim flex flex-col gap-1 text-xs">
        Game mode
        <select className={field} value={interview ? "INTERVIEW" : "RANKED"}
          onChange={e => choose(e.target.value === "INTERVIEW"
            ? { mode: "INTERVIEW", company: "Google", opponent: "bot" } : ranked)}>
          <option value="RANKED">Ranked duel</option>
          <option value="INTERVIEW">Company interview practice</option>
          <option disabled>Blitz · coming later</option>
          <option disabled>Best of 3 · coming later</option>
        </select>
      </label>
      {interview && <>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-fg-dim flex flex-col gap-1 text-xs">
            Company
            <select className={field} value={interview.company}
              onChange={e => choose({ ...interview, company: e.target.value as Company })}>
              {COMPANY_NAMES.map(company => <option key={company}>{company}</option>)}
            </select>
          </label>
          <label className="text-fg-dim flex flex-col gap-1 text-xs">
            Opponent
            <select className={field} value={interview.opponent}
              onChange={e => choose({ ...interview, opponent: e.target.value === "bot" ? "bot" : "human" })}>
              <option value="bot">Interview bot</option>
              <option value="human">Real player</option>
            </select>
          </label>
        </div>
        <p className="text-fg-dim text-sm">
          {interview.opponent === "bot"
            ? "The bot submits at the selected question’s estimated interview time."
            : `Wait for another player preparing for ${interview.company}.`} Practice is unrated.
        </p>
        <details className="text-fg-dim text-sm">
          <summary className="focus-ring cursor-pointer text-player">{interview.company} · 15 questions</summary>
          <ul className="my-3 grid gap-2">
            {COMPANY_QUESTIONS[interview.company].map(slug => {
              const q = INTERVIEW_QUESTIONS[slug]!;
              return <li key={slug} className="flex flex-wrap justify-between gap-x-2">
                <a className="text-fg hover:underline" href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noreferrer">{q.title}</a>
                <span>{q.difficulty} · {q.minutes} min</span>
              </li>;
            })}
          </ul>
          <a className="underline" href={INTERVIEW_SOURCE} target="_blank" rel="noreferrer">Company question source</a>
        </details>
      </>}
    </section>
  );
}

