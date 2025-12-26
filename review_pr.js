import fetch from "node-fetch";
import OpenAI from "openai";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

async function fetchPRDiff(owner, repo, prNumber) {
  const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `token ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github.v3.diff",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch PR diff");
  }

  return await res.text();
}

async function reviewDiff(diff) {
  const prompt = `
You are a senior software engineer reviewing a pull request.

Review the following diff and provide:
1. Potential bugs
2. Readability issues
3. Suggested improvements

Be concise and actionable.

Diff:
${diff}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
  });

  return response.choices[0].message.content;
}

async function main() {
  const [owner, repo, prNumber] = process.argv.slice(2);

  if (!owner || !repo || !prNumber) {
    console.log("Usage: node review_pr.js <owner> <repo> <pr_number>");
    process.exit(1);
  }

  console.log("📥 Fetching PR diff...");
  const diff = await fetchPRDiff(owner, repo, prNumber);

  console.log("🤖 Reviewing code...\n");
  const review = await reviewDiff(diff);

  console.log("🧠 AI Code Review:\n");
  console.log(review);
}

main().catch(console.error);
