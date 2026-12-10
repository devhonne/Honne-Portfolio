// Refreshes src/data/github-activity.json from your GitHub contribution calendar.
// Requires the GitHub CLI (`gh auth login`). Run: npm run update:activity
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const user = process.argv[2] || "devhonne";
const query = `query($login:String!){ user(login:$login){ contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`;

const raw = execFileSync("gh", ["api", "graphql", "-f", `query=${query}`, "-F", `login=${user}`], { encoding: "utf8" });
const cal = JSON.parse(raw).data.user.contributionsCollection.contributionCalendar;
const levels = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

const out = {
  user,
  updated: new Date().toISOString().slice(0, 10),
  total: cal.totalContributions,
  weeks: cal.weeks.map((w) => w.contributionDays.map((d) => [d.date, d.contributionCount, levels[d.contributionLevel]])),
};
writeFileSync(new URL("../src/data/github-activity.json", import.meta.url), JSON.stringify(out));
console.log(`Saved ${out.total} contributions across ${out.weeks.length} weeks for ${user}.`);
