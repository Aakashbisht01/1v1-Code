import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { PrismaClient, type Topic } from "@prisma/client";
import { COMPANY_QUESTIONS, INTERVIEW_QUESTIONS } from "@1v1/proto";
import { INTERVIEW_BANK } from "../src/interview-bank.ts";

const topics: Record<string, Topic> = {};
for (const [topic, slugs] of Object.entries({
  DP: "climbing-stairs coin-change decode-ways longest-palindromic-substring maximum-subarray maximum-product-subarray",
  GREEDY: "best-time-to-buy-and-sell-stock candy container-with-most-water jump-game meeting-rooms-ii merge-intervals trapping-rain-water",
  STRINGS: "first-unique-character-in-a-string group-anagrams longest-common-prefix longest-substring-without-repeating-characters minimum-window-substring valid-anagram valid-palindrome valid-parentheses",
})) for (const slug of slugs.split(" ")) topics[slug] = topic as Topic;

export async function seedInterview(db: PrismaClient) {
  for (const [company, slugs] of Object.entries(COMPANY_QUESTIONS)) {
    if (new Set(slugs).size !== 15 || slugs.length !== 15 || slugs.some(s => !INTERVIEW_BANK[s])) {
      throw new Error(`Incomplete interview track for ${company}`);
    }
  }
  for (const [id, exercise] of Object.entries(INTERVIEW_BANK)) {
    const meta = INTERVIEW_QUESTIONS[id]!;
    const slug = "interview-" + id;
    const tests = exercise.cases.map(([input, expected], ordinal) => {
      const result = spawnSync("python3", ["-c", exercise.reference], { input, encoding: "utf8", timeout: 5000 });
      if (result.status !== 0 || result.stdout.trimEnd() !== expected) {
        throw new Error(`Incorrect reference output for ${slug}, case ${ordinal + 1}`);
      }
      return { ordinal, isSample: ordinal < 2, input, expected };
    });
    const fields = {
      title: meta.title, statement: exercise.statement, topic: topics[id] ?? "MATH",
      rating: { Easy: 1000, Medium: 1500, Hard: 1900 }[meta.difficulty] ?? 1500,
      inputFormat: exercise.input, outputFormat: exercise.output, constraints: exercise.constraints,
      note: `Interview practice target: ${meta.minutes} minutes (estimate).`, validatorKey: slug,
    };
    await db.problem.upsert({
      where: { slug },
      create: { slug, ...fields, testCases: { create: tests } },
      update: { ...fields, testCases: { deleteMany: {}, create: tests } },
    });
  }
  await db.user.upsert({
    where: { id: "interview-practice-bot" },
    create: { id: "interview-practice-bot", handle: "Interview Coach", isGuest: true },
    update: {},
  });
  console.log(`Seeded ${Object.keys(INTERVIEW_BANK).length} interview problems for 10 companies.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const db = new PrismaClient();
  try { await seedInterview(db); } finally { await db.$disconnect(); }
}

