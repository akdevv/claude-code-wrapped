---
name: claude-code-wrapped
description: Turn the user's local Claude Code history into a Spotify-Wrapped-style story of animated cards they can play and share. Use when the user runs /claude-code-wrapped or asks for their Claude Code Wrapped, recap or year in review.
---

# Claude Code Wrapped

Everything runs on the user's machine. Nothing is uploaded.

1. From this skill's base directory, run `node extract.mjs`.
   It reads `~/.claude/projects/*/*.jsonl` and writes `stats.js` next to `player.html`. Large histories take a few seconds.
   If it exits with an error (no history, or no prompts yet), tell the user there is nothing to wrap yet and stop.
2. Open the player: `open player.html` on macOS, `xdg-open player.html` on Linux, `start player.html` on Windows.
3. In two or three lines, tell the user their headline numbers from the script's output line (prompts, active days, streak, personality) and that they can press play, swipe through the cards and share any card. Don't paste `stats.js`.
