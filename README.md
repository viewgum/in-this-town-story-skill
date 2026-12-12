# In this town story skill

An agent skill that writes "In this town" and "In this world" story scripts for vertical shorts: one impossible rule, life under
it, and the day it turns on someone the narrator loves. It tests the rule, lays the story out on eleven measured beats, picks a
twist kind, writes the narration at the form's pace and checks it with a script checker.

It works in Claude Code, Codex, Gemini CLI, Cursor and other agents that read skills, and in any chat assistant you paste
[SKILL.md](skills/in-this-town-story/SKILL.md) into.

## What is in it

- **The eleven beats** with their share of the runtime and their seconds in a 60 s and a 120 s short:
  [beats.md](skills/in-this-town-story/beats.md). The trouble lands at about 35%, the idea at about 64%, the twist near 74%.
- **The rule test**: five questions a rule passes before it is written ([SKILL.md](skills/in-this-town-story/SKILL.md)).
- **Seven twist kinds**, from the wording gap to the hand-over: [twists.md](skills/in-this-town-story/twists.md).
- **A script checker** for pace and line length: rule first, words against the length aimed at (264 words a minute, so words
  divided by 4.4 gives seconds), sentence length (a median of 7 words), where the trouble and the idea land, the last line, and
  the endings the form never uses. Node 18 or newer, nothing to install:
  [check.mjs](skills/in-this-town-story/check.mjs).
- **The six music cues** under the story: [music.md](skills/in-this-town-story/music.md).
- **Two worked scripts**, beat by beat with their cue sheets: [Don't look](examples/dont-look.md) (about 82 seconds) and
  [Good aim](examples/good-aim.md) (about two minutes). Both are ours; use them to learn the beats, and post your own.
- **One unedited run** of the skill in Claude Code, installed as a plugin, with its checker report:
  [run-2026-11-26-weather.md](examples/run-2026-11-26-weather.md).

## Install

Claude Code:

```bash
claude plugin marketplace add viewgum/in-this-town-story-skill
claude plugin install in-this-town-story-skill@viewgum-in-this-town
```

It is also listed in the [viewgum/skills](https://github.com/viewgum/skills) marketplace. Other agents that read skills:

```bash
npx skills add viewgum/in-this-town-story-skill
```

Or copy `skills/in-this-town-story` into your agent's skills folder.

## Use the checker on its own

```bash
node skills/in-this-town-story/check.mjs --seconds 60 my-script.txt
node skills/in-this-town-story/check.mjs --json my-script.txt
cat my-script.txt | node skills/in-this-town-story/check.mjs
```

Each line is PASS, WARN or FAIL. It exits 0 when nothing fails (WARN lines are advice), 1 when something fails and 2 on bad
input. FAIL covers only a missing rule line and the endings the form never uses (a dream, a moral, a part two, an ask to follow);
the pace and shape thresholds are WARN, and the line-length limits (a median over 9 words, a sentence over 16) are this
repository's own reading of the measured median of 7.

## Where the numbers come from

From ViewGum's guides, which measured 30 transcripts and 15 full video reads of the form: the
[script template](https://viewgum.com/guides/in-this-world-script-template?ref=gh-itw), the
[how-to](https://viewgum.com/guides/how-to-make-in-this-town-videos) and the
[story ideas](https://viewgum.com/guides/in-this-world-story-ideas), with sixty rules that pass the test. The two example scripts
were checked by code against 34 transcripts (no shared run of five or six words), and their rules were searched on the web. This
genre is crowded, so search your own rule before you post it.

## More on the form

Free guides on viewgum.com, one question each:

- [The voice](https://viewgum.com/guides/in-this-town-voice): the pace, the pitch and how to get it.
- [The music](https://viewgum.com/guides/in-this-town-music): the score, the effects and music nobody can claim.
- [Captions and editing](https://viewgum.com/guides/in-this-town-captions-and-editing): the caption style, the cut pace and the CapCut steps.
- [The characters](https://viewgum.com/guides/in-this-town-characters): the hero, the usual cast and a cast of your own.
- [Scary](https://viewgum.com/guides/scary-in-this-town-stories), [sad](https://viewgum.com/guides/sad-in-this-town-stories) and
  [funny](https://viewgum.com/guides/funny-in-this-town-stories) stories: what makes each kind work, with ideas.
- [With AI](https://viewgum.com/guides/how-to-make-in-this-town-videos-with-ai): a script prompt built on the beats, and what to check.
- [Why some look cheap](https://viewgum.com/guides/why-in-this-town-videos-look-cheap): the checks before you post.
- [The meme](https://viewgum.com/guides/in-this-town-meme): the story shorts and the huss, huss, huss parody.
- [This skill in Claude Code](https://viewgum.com/guides/in-this-town-claude-skill): what it asks and how it checks a script.

## More skills and free tools

Sibling skills, each with a template, a checker and worked examples:

- [Rules horror stories](https://github.com/viewgum/rules-horror-story-skill): a horror story told through a list of rules.
- [Stickman history videos](https://github.com/viewgum/stickman-history-video-skill): a true story acted out by stick figures,
  every fact sourced.
- [Quiz shorts](https://github.com/viewgum/quiz-shorts-skill): three answers, a timer and a reveal.

Free tools for the finished short: [add subtitles to a video](https://viewgum.com/tools/add-subtitles-to-video) and the
[safe zone templates](https://viewgum.com/safe-zones) that keep captions clear of each app's buttons.

## License

[CC BY 4.0](LICENSE). Credit "ViewGum" with a link to this repository.

ViewGum also makes In this town shorts from one typed rule: https://viewgum.com/formats/in-this-town-story-maker?ref=gh-itw
