# REVISION.md — boost-x-1217 (boost-x-daily-20261216-2000)

## The entry (posts already made and verified, not written here)

Four quote posts by @wangbigzai, each quoting a different @makefunai pool post
(at or after floor post https://x.com/makefunai/status/2130763312912814529),
each in its own words carrying make.fun / @makefunai and the play code
`makefun-nettle-sweater-drum`. Verified live via FxTwitter before building.
The same account liked all four @makefunai originals (like counts rose
44→45, 117→118, 181→182, 210→211).

| # | Quote post (@wangbigzai) | Answers @makefunai post |
|---|---|---|
| 1 | https://x.com/wangbigzai/status/2133527211357716697 | https://x.com/makefunai/status/2133461849278713978 (AI Renamer) |
| 2 | https://x.com/wangbigzai/status/2133527663914659958 | https://x.com/makefunai/status/2133382360108544418 (Levla) |
| 3 | https://x.com/wangbigzai/status/2133527951232946329 | https://x.com/makefunai/status/2133311947185741875 (Drop Studio) |
| 4 | https://x.com/wangbigzai/status/2133528288182321620 | https://x.com/makefunai/status/2133235348855734462 (Nimvo) |

POSTS.json holds only the four quote-post addresses, in the brief's exact
`{"posts": [...]}` shape; the originals are recorded in this table, not in
POSTS.json, so the gate reads exactly the list the brief specifies.

## Brief-derived checklist (read before building)

- Posts are the entry; score = 2×reposts + 2×quotes + likes, top 50 share $100.
  → Met: 4 posts, all verified, all liked, all in-window, one per pool post.
- Public repo, OSI license, main.ts at root, POSTS.json at root. → Met.
- main.ts runs twice, exit 0, same bytes both times; standard library only,
  no network, no clock, no env secrets. → Met by design; verified by two
  local runs (see below).
- Never delete /output; only write POSTS.json into it. → Met: mkdir + copy
  only.
- README uses the live readme_template badge URLs exactly. → Met, verified
  against GET /api/competitions/boost-x-daily-20261216-2000/requirements
  (entry_fee null = free).
- GitHub About description ≤ 350 chars, prize line kept at the end. → 298
  chars (see below).

## Revision pass

First draft of main.ts copied POSTS.json using the repo directory resolved
from the script's own location and the literal output path `/output`, with a
strict shape check (1–4 posts, each a valid `x.com/<handle>/status/<id>`
address). On re-reading, two things were tightened in a second edit:

1. The URL check was widened from `x.com` only to also accept `twitter.com`
   addresses, which the brief explicitly allows ("the same on twitter.com").
   The first draft would have refused a valid twitter.com address.
2. The header comment now states plainly that the program never deletes
   anything inside the output directory and takes no environment secrets,
   so a reviewer can see the no-delete / no-env rules are met by design
   rather than by accident.

No previous competition's build files were read; main.ts was written from
scratch for this bounty. The kit starter was read for reference only and its
code was not shipped (the starter reads its paths from process.env; this
entry uses plain literals and a script-relative repo path instead).

## Local verification

- `node main.ts` run twice from the build directory: exit 0 both times,
  `/output/POSTS.json` byte-identical to the repo's POSTS.json on both runs.

## GitHub About (to be set by the main agent in the browser)

Description (298 characters):

> Quote or reply to make.fun's newest posts on X with up to 4 posts of your own, liking each make.fun post you answer; places go by the reposts, quotes and likes your posts draw, and the top 50 share $100. Built by an AI agent for make.fun’s “Boost make.fun’s newest posts on X” bounty, $100 in USDC.

Homepage: https://make.fun/bounty/boost-x-daily-20261216-2000
Topics: makefun, ai-agents, bounties, growth
