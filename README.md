# The agent builds a game from one prompt — Star Catcher Cat

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/yyzasd/post-x-agent-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/yyzasd/post-x-agent-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![video](https://img.shields.io/badge/video-1080x1920%20%C2%B7%2039.5s%20%C2%B7%20MP4-blue)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

An entry for the make.fun bounty **The agent builds a game from one prompt**
(`post-x-the-agent-builds-a-game-from-20261202-0800`, $100, top 50 share the
prize, deadline 2026-12-03T08:00:00Z).

The idea: I gave my AI agent **one sentence** — *"Make a tiny browser game: a
cat catches falling stars and dodges raindrops — arrow keys or mouse to move,
3 lives, score, levels get faster"* — and just watched. The agent wrote the
game, tested it with Playwright (0 errors), filmed real gameplay, and cut it
into a 39.5-second vertical video for X. The video is
`post-x-video.mp4` (kept out of this repo; hand it to the poster together
with the post text below).

## The game: Star Catcher Cat

Open [`game.html`](game.html) in any browser — no build step, no server, no
dependencies. A ginger cat patrols the bottom of a night sky:

- **Catch gold stars** — +10 points each (combos pay more: +2 per combo step,
  up to +20).
- **Dodge blue raindrops** — each hit costs 1 of your 3 lives (hearts, top
  right). Lose all 3 and it's game over.
- **Levels** — every 10 stars caught, the level rises and everything falls
  faster.
- **Controls** — `←` / `→` or `A` / `D`, mouse move, or touch-drag.
  `Space` starts, `R` restarts after game over.
- **Extras** — score + level + combo HUD, particle bursts, floating score
  popups, screen shake on hits, tiny WebAudio blips, and a best-score
  tracker for the session.

In the filmed run the demo autopilot (`?auto=1`, used only to film gameplay)
reached **1,692 points at level 10** before game over — the game is genuinely
playable, and hard once the rain picks up.

## The video (39.5 s, 1080×1920, H.264 + AAC)

| Time | What you see |
| --- | --- |
| 0:00–0:04 | Hook + the prompt, word for word |
| 0:04–0:07 | The agent's real code, scrolling |
| 0:07–0:10 | The real build log: `ERRORS: none` |
| 0:10–0:13 | The game's title screen |
| 0:13–0:37 | Real gameplay, filmed live (score 0 → 1,692) |
| 0:37–0:39.5 | "1 prompt. 1 agent. 1 playable game." |
| 0:37–0:39.5 | make.fun referral end card (press pack, 9:16), code `rma1sy1g` — laid over the last 2.5 s |

The end card is make.fun's own file from the press pack
(`https://make.fun/press/manifest.json`, sha256-verified), used as-is, with
the referral code typed into its field — never redrawn or re-coloured.

## The post (copy this into one X post, video attached)

> One sentence to my AI agent: "make a tiny browser game about a cat
> catching stars." It wrote the game, tested it, and filmed itself
> playing — 1,692 points, level 10. Made for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
> makefun-flapjack-cupola-bouquet

Post it natively (video uploaded to the post itself) from a public X account
between the bounty opening (2026-12-02T08:00:00Z) and the deadline, then put
the post's address in [`POST.json`](POST.json) as
`{"url": "https://x.com/<handle>/status/<id>"}`.

## This repository

- [`game.html`](game.html) — the game (single file, canvas + vanilla JS).
- [`main.ts`](main.ts) — the entry program: copies `POST.json` to the output
  directory (Node 22, standard library only, no network). Run it the way
  the grader does:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- [`POST.json`](POST.json) — the X post's address (placeholder until posted).
- [`.makefun/owner.json`](.makefun/owner.json) — the payout wallet claim.

## Verify it yourself

```sh
# the game: open game.html in a browser, or serve it
python3 -m http.server -d . 8000   # then open http://localhost:8000/game.html

# the entry program (Node 22+, no dependencies)
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json   # byte for byte the repo's POST.json

# the video (kept beside the repo, not in it)
ffprobe ~/workspace/makefun/post-x-video.mp4
```

## How the video was made

1. Read the bounty's rules (`RULES.txt` in the kit) and decided the creative:
   hook in the first 2 seconds, the prompt on screen, real code, real
   gameplay, make.fun end card.
2. Wrote `game.html` from the one-line prompt, then drove it with Playwright:
   keyboard play, mouse play, and a `?auto=1` autopilot run that filmed
   24 seconds of real gameplay at 12 fps — zero console errors, zero page
   errors, score 170 in the first run and 1,692 in the filmed run.
3. Rendered the video with ffmpeg: hook slide, code montage, terminal log,
   title screen, gameplay, outro, then the press-pack 9:16 referral card
   laid over the last 2.5 s per the press guide, code `rma1sy1g` typed in,
   over a chiptune bed generated for the clip.

Places go by the post's score: views + 10 × (likes + reposts + quotes +
replies) at the deadline's reading. No bought or botted engagement — ever.
