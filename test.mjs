// Tests for the script checker and the examples. Run: node test.mjs (Node 18 or newer, no dependencies).
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import { checkScript, sentences, wordCount, WORDS_PER_SECOND } from "./skills/in-this-town-story/check.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const CHECK = here("./skills/in-this-town-story/check.mjs");
const run = (args, input) => spawnSync(process.execPath, [CHECK, ...args], { input, encoding: "utf8" });
const narration = (file) => readFileSync(here(file), "utf8").split("```text\n")[1].split("\n```")[0];
const level = (report, check) => report.results.find((r) => r.check === check)?.level;
let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
};

test("both examples pass with no FAIL, at their own length", () => {
  for (const [file, seconds] of [["./examples/dont-look.md", 82], ["./examples/good-aim.md", 110]]) {
    const text = narration(file);
    const report = checkScript(text, { seconds });
    assert.equal(report.results.filter((r) => r.level === "FAIL").length, 0, file);
    assert.equal(level(report, "rule first"), "PASS", file);
    assert.equal(level(report, "length vs target"), "PASS", file);
    assert.equal(run(["--seconds", String(seconds)], text).status, 0, file);
  }
});

test("a script that does not open on the rule fails", () => {
  const report = checkScript("My sister was the best.\nIn this town, nobody sleeps.\n");
  assert.equal(level(report, "rule first"), "FAIL");
  assert.equal(run([], "My sister was the best.\n").status, 1);
});

test("the endings the form never uses fail", () => {
  for (const line of ["Then I woke up.", "And that's when I learned to share.", "Part two tomorrow.", "Follow for more."]) {
    const report = checkScript(`In this town, every shadow keeps one secret for you.\nI had a sister.\n${line}\n`);
    assert.ok(report.results.some((r) => r.level === "FAIL" && r.check === "never"), line);
  }
});

test("pace and length: words divided by 4.4 give seconds, a far target warns", () => {
  assert.equal(WORDS_PER_SECOND, 4.4);
  const text = `In this town, a fire only burns while somebody's watching it.\n${"I watched it. ".repeat(40)}\n`;
  const report = checkScript(text, { seconds: 60 });
  assert.equal(report.seconds, Math.round(report.words / 4.4));
  assert.equal(level(report, "length vs target"), "WARN");
});

test("long sentences warn, short ones pass", () => {
  const long = "In this town, the rain counts.\nI ran down the long gray road past the old mill and the farm and the school and the church and the bakery.\n";
  assert.equal(level(checkScript(long), "long sentences"), "WARN");
  assert.equal(level(checkScript("In this town, the rain counts.\nI ran.\n"), "long sentences"), "PASS");
});

test("sentences split on line ends and after stops; words count contractions once", () => {
  assert.deepEqual(sentences('Then she stopped. "One. Two." I backed away.'), ["Then she stopped.", '"One.', 'Two."', "I backed away."]);
  assert.equal(wordCount("Bea's eyes don't open."), 4);
  // A story may follow someone: only an ask to the viewer fails.
  assert.ok(!checkScript("In this town, the fog follows whoever lies.\nI followed it home.\n").results.some((r) => r.check === "never"));
});

test("bad usage exits 2, json is parseable", () => {
  assert.equal(run(["--seconds", "x"], "In this town, ok.\n").status, 2);
  assert.equal(run([], "   \n").status, 2);
  const out = run(["--json"], "In this town, the snow remembers footprints for a year.\n");
  assert.equal(JSON.parse(out.stdout).sentences, 1);
});

console.log(`\n${passed} tests passed`);
