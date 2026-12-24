# TODO — what Kai needs to do to advance the project

Claude Code can only work inside this repo. Everything below is a step only you can take, in the
order it needs to happen. Tick items off as you go; Claude Code updates this file at the end of
each phase.

## Phase 0 — done (Oct 1–2)

- [x] Import merged, GitHub Pages live at https://kyhuber.github.io/run-with-kai/
- [x] Personal `run-training-analysis` skill uploaded to claude.ai; the Orca skill removed
- [x] Drive folder renamed to `run-health-exports` (same folder ID)
- [x] `ORCA-Dashboard` private and archived
- [x] Official chip time (1:45:51.49) recorded on the Sep 19 row

## Phase 1 — done (Oct 2)

- [x] Orca dashboard frozen at https://kyhuber.github.io/run-with-kai/orca-2026/

## Phase 2 — done

- [x] **Phase 2 merged** (blocks as the unit: `blocks.js`, the block picker, Block 1 as current).
- [x] **Block 1 plan merged (Oct 5).** Edit any session in `blocks.js`, or tell Claude Code what
      to change. The late-October PT visit outranks weeks 4-7.
- [ ] **Block 1 goal pace**, if you want one. It is `null` today, which the brief allows: no goal
      lines, no projected finish. The two benchmarks already project a 5K of roughly 22–23 minutes.
- [x] **The Sep 19 evening exports are merged** (data PR after Phase 2).
- [x] **The Oct 2 exports are merged** with the plan PR: Sep 27 and Oct 1 runs, the Sep 23
      strength session, resting HR and HRV through Oct 1. `DATA_THROUGH` is Oct 1.
- [x] **Personal skill v5 uploaded (Oct 5).**
- [x] **The Oct 5 data PR is merged.** Monday's unscheduled run is logged, Tuesday became a
      recovery run, the strides moved to Thursday, and the Zone 2 cap is 148.
- [ ] **Merge the Oct 7 data PR before Thursday's run.** It logs Wednesday's easy 3.51 mi (139 bpm,
      the 160 BPM playlist experiment), adds your "no pain" account to Monday's run, and marks
      Tuesday "Not run" with a pointer to Wednesday rather than a bare "Missed". `DATA_THROUGH` is
      Oct 6. No session changes.
- [ ] **Still open on Monday's and Wednesday's runs:** any change to your stride, or any swelling
      afterwards? Did Monday's mile 4 run downhill, and was music on? Still open from Oct 1: did
      the early pain change your stride?
- [ ] **Wednesday's strength session** didn't show up on the watch. If you did it, say so; if not,
      Friday still works — the rule is only never the day of, or the day before, a long run.

## Winter 10K block (drafted Nov 28)

- [ ] **Merge the Nov 28 PR** — it logs everything since Oct 19 (12 runs, a ride, three walks, the
      Turkey Trot), moves Block 1's test to the Turkey Trot, and adds the Winter 10K block
      (Nov 28 – Jan 24, ending in a 10K time trial). Edit any session in `blocks.js`, or say what
      to change. `DATA_THROUGH` is Nov 23.
- [ ] **Goal pace for the Winter 10K**, if you want one. It is `null`; the Turkey Trot projects a
      10K of about 42:15 (6:48/mi), but the longest run since the half is 4.91 mi.
- [ ] **A named race** in late January, if you'd rather race than time-trial. Label and date move
      in `blocks.js`.
- [x] **Nov 19-24:** probably coming down with something; feels great now (Nov 28).
- [x] **Knee/quad on the Oct 22 – Nov 24 runs:** no knee pain on any of them (Nov 28).
- [x] **The PT's current plan** is on the strength days: legs Monday, coordination Wednesday, and
      her 170 BPM cadence on easy runs. It replaces the 2024 sheet.
- [ ] **Update the personal skill** in the claude.ai Running project: its strength section still
      describes the April 2024 sheet as a stopgap awaiting her new plan. The new one has arrived.
- [ ] **Her Saturday core slot** is empty on the sheet. If she gave you exercises for it, share them.
- [ ] **Splits:** a Fitness Splits screenshot after the Tuesday sessions is enough to score them.

## Eugene Marathon (planned Dec 11)

- [ ] **Merge the Eugene PR.** It adds the `eugene-2027` block (Jan 25 – Apr 25), keeps the Winter
      block's long runs on the 110% ramp now that Dec 6 is known to have no long run, and adds the
      guardrails, the Sunday readiness check and the run-history step.
- [ ] **Register for Eugene** next week (on Kai's Sunday planning list, Dec 11), and book somewhere
      to stay for Apr 23–25.
- [x] **Peak long run: 18 mi on Apr 4** (Dec 11). The ramp rule is bent to 112.5% for this build.
      Worth showing your PT the long-run progression in `blocks.js`.
- [x] **What Eugene is for:** finish strong and healthy (Dec 11). A time goal can come from the
      benchmarks later.
- [ ] **Add the running check to your Sunday planning chat:** "include my weekly running check".
- [x] **Merge the Dec 10 exports** in the next Claude Code session (`export-2026-12-10-2351.json`
      and its correction `-2353`: the Dec 3, 5 and 10 runs, the Dec 10 strength session, resting HR
      through Dec 10), then publish the run history.

## Before Phase 3 (new views)

- [ ] **`Z2_BAND`** for the aerobic-efficiency chart. Your project notes conflict between
      136–142 bpm and ≤149 bpm. Pick one. Apple's own Zone 2 has since moved to 139–148 (Oct 5).
- [ ] **Meeting-point wording** for the Upcoming view: what a session shows when it has a
      `meetingPoint`, and the default when it does not (the brief proposes "ask Kai"). Never a home
      address, GPS route or start coordinates.

## Before Phase 4 (feel score in the schema)

- [ ] **A few recent exports from `run-health-exports`** for the backward-compatibility check,
      because real exports are never committed to the repo. Share them into the session when
      Phase 4 starts (or confirm the Drive connector can read the folder).

## Phase 6 (move to run.kaihuber.dev) — all yours apart from two small commits

- [ ] **Verify `kaihuber.dev`** in your GitHub account settings under Pages. GitHub shows a TXT
      record to add at GoDaddy. This stops any other repo from claiming a subdomain of your domain.
- [ ] **Add the GoDaddy record:** type CNAME, host `run`, value `kyhuber.github.io`. A real DNS
      record, not GoDaddy forwarding.
- [ ] **Set the custom domain** in `run-with-kai` → Settings → Pages → Custom domain:
      `run.kaihuber.dev`, save. GitHub commits the `CNAME` file to `main` itself.
- [ ] **Enforce HTTPS** once the DNS check passes and the certificate provisions. Browsers force
      HTTPS on every `.dev` domain, so the subdomain will not load at all until the certificate
      exists. That is expected, not a failure. Then open https://run.kaihuber.dev and `/orca-2026/`
      on your phone.
- [ ] Then start a session for Claude Code's part: pull `main` to pick up the `CNAME` commit, add
      `robots.txt`, and update the site URL in the README and the generic skill.
- [ ] **Decide whether `run.kaihuber.dev` appears on the public `kaihuber.dev` landing page.**
      Listing it there works against the friends-only intent.
- [ ] **Share the link with friends.** Old `kyhuber.github.io/ORCA-Dashboard/` links stop working
      once that repo is private.

## Optional

- [ ] Clone the repo locally: `git clone https://github.com/kyhuber/run-with-kai.git`. Preview
      with `python3 -m http.server 8000` in the folder. Run `git pull` before any local edit,
      because cloud sessions push their own branches. Keep any old local clone of `ORCA-Dashboard`
      as an extra backup; it cannot push once that repo is archived.
- [ ] Commit the refactor brief into the repo (for example as `docs/refactor-brief.md`) so future
      sessions do not depend on it being pasted. Say so in a session and Claude Code will add it.

## Open after the Orca block (not blocking the refactor)

- [ ] **Late-October PT visit.** Two things come out of it: her review of the race-day knee
      episode, which the run log says must happen before the next block is built in earnest, and
      a **new strength plan oriented to running and skiing**. Until then, rows 3–10 of her 2024
      sheet are the starting point, as she suggested. Both go in the personal skill, not here.

## Dec 8 data PR

- [ ] **Merge the Dec 8 PR** — it logs Nov 28 (recovery run), Dec 1 (coordination strength, 45 min
      by your account), Dec 2 (easy + strides) and Dec 8 (tempo, with the hardware-store stop),
      applies the Dec 1/2 swap from the Dec 2 handoff, and moves the Zone 2 ceiling to 147 per
      Apple's Dec 8 screen. `DATA_THROUGH` is Dec 1.
- [x] **Dec 3–7, pulled Dec 10:** runs on Dec 3 (Westies) and Dec 5; no Dec 6 long run. Sunday
      Dec 13 is 5.25 (ramp rule), in the Eugene PR.
- [ ] **Swelling** after the Dec 8 tempo — none expected, but not asked.

## Dec 24 data PR

- [ ] **Merge the Dec 24 PR** — it logs the Dec 19 easy run and the Dec 22 threshold session, the
      Dec 21 skiing, the Dec 23 strength session, and resting HR and HRV through Dec 22.
      `DATA_THROUGH` is Dec 22. No changes to upcoming sessions.
- [x] **Dec 20 long run:** skipped on purpose, for snow and closed roads (Dec 24).
- [x] **Knee the morning of Dec 23:** fine (Dec 24).
- [x] **Strength:** done Dec 23, not Dec 21 (Dec 24).
- [ ] **Sunday Dec 27 check:** three runs in a row with a mild knee or quad ache, and two long runs
      lost, so decide the week's color and whether Jan 3 stays at 6.25 mi. The longest run in the
      last 30 days is 5.37 mi, which puts the 110% cap at 5.9.
