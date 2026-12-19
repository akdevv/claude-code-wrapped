# Claude Code Wrapped

Your year in Claude Code as a Spotify-Wrapped-style story: 12 animated cards about your prompts, streaks, late nights, top projects and token bill, with a mascot that runs, types and celebrates along the way.

It runs entirely on your machine. Nothing is uploaded.

![Claude Code Wrapped](landing/og.png)

## Get yours

```sh
npx skills add akdevv/claude-code-wrapped
```

Then type `/claude-code-wrapped` in Claude Code. It reads your history, opens your story in the browser and tells you your headline numbers.

## What you get

- **12 cards:** intro, prompts sent, longest streak, top projects, your coding personality, lines written, top file types, heaviest tool, most-typed words, interrupts, a token receipt and a summary.
- **A story player:** it plays like Instagram stories. Tap or use the arrow keys to move, hold to pause, swipe on phones.
- **Sharing:** every card exports as a PNG, either a 4:5 post or a 9:16 story. **Post on X** and **Post on LinkedIn** open the post box with your text filled in and copy the image, so one ⌘V attaches it. On phones the system share menu attaches it directly.

## Privacy

The skill reads `~/.claude/projects/*/*.jsonl` with a small Node script and writes the totals to a local `stats.js`. The player is a plain HTML file that opens from disk. It fetches Google Fonts and nothing else. Nothing leaves your machine unless you choose to share an image.

## How it works

| Path                                          | What it is                                                                                                                                 |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `skills/claude-code-wrapped/SKILL.md`         | Tells Claude Code how to run the skill.                                                                                                    |
| `skills/claude-code-wrapped/extract.mjs`      | Reads your history and writes `stats.js`. No dependencies.                                                                                 |
| `skills/claude-code-wrapped/player.html`      | The story player and share sheet.                                                                                                          |
| `skills/claude-code-wrapped/wrapped-cards.js` | The card engine: the mascot rig, its motion clips and the 12 SVG cards.                                                                    |
| `landing/`                                    | The landing page, with live preview cards drawn from made-up `sample-stats.js`. `wrapped-cards.js` there is a symlink to the skill's copy. |

## Develop

```sh
node skills/claude-code-wrapped/extract.mjs   # writes your stats.js (git-ignored)
python3 -m http.server 8766                  # open /landing/ or /skills/claude-code-wrapped/player.html
```

The card engine lives only in `skills/claude-code-wrapped/wrapped-cards.js`, so edit it there. The landing page deploys to Vercel; `vercel.json` copies `landing/` with the symlink resolved.

Requires Node 18 or newer.

## License

[MIT](LICENSE)

---

Not affiliated with Anthropic.
