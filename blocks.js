// Run with Kai — training blocks.
//
// Every block's plan lives here; index.html only renders. data.js loads first, so a block can read
// window.GOAL_PACE where the refactor brief says to (the Orca block does); later blocks carry their
// own goalPace, or null. One goal pace per block, and nowhere else.
//
// Shape of a block:
//   id            URL-safe name, used in the page's #block= hash
//   name          what the header shows after "Run with Kai ·"
//   focus         one line on what the block is for
//   start, end    Pacific dates, inclusive. Weeks are 7-day spans from start, the last clipped
//                 to end, so a block that starts on a Monday has Monday-to-Sunday weeks.
//   test          { date, label, distanceMi } — what the block ends in. Riegel projections target
//                 distanceMi, the countdown counts to date, and a logged run on that date
//                 covering 90% of the distance is the block's result.
//   goalPace      "m:ss" per mile, or null. Null means no goal lines, no bands and no projected
//                 finish — the page renders none of them rather than inventing a number.
//   paceZones     per-type pace bands for the plan's sessions, decimal min/mi (optional)
//   weekPhases    one label per week for the schedule headings (optional)
//   plan          sessions in the shape index.html has always used:
//                 {date, day, type, desc, dist, useGoal?, quality?, easyPace?, skipped?, meetingPoint?,
//                  adjusted?}
//                 Empty until Kai supplies the sessions; the page never invents workouts.
//                 `adjusted` is one line on why a session changed after the plan was written,
//                 starting with the date of the change. The page prints it under the session.
//   raceDayPlan   optional { openSec, segments:[...] }. Renders on the test day only, and only
//                 when the block has a goal pace, because every band is an offset from it.
//   archive       optional path to a frozen copy of the page as it stood when the block ended

window.BLOCKS = [
  {
    id:"orca-2026", name:"Orca Half",
    focus:"Eight weeks from a standing start to the Brooks Orca Half Marathon.",
    start:"2026-07-27", end:"2026-09-19",
    test:{date:"2026-09-19", label:"Orca Half Marathon", distanceMi:13.10938},
    // The brief has this block read its goal from data.js, where it was set from the Aug 22
    // benchmark. Reset it there, not here.
    goalPace: window.GOAL_PACE || null,
    // Easy was 8:50-9:20, which is not easy: it sits ~20 bpm above the true Zone 2
    // anchor of 10:00-10:30 at 136-142 bpm, so following it turned every recovery
    // day into a tempo day and left the aerobic base with nothing to grow on.
    // Reset again on Aug 27 from 10:00-10:30 to 9:30-10:15. That anchor was set at
    // 136-142 bpm; the Aug 27 run held 9:45/mi at 142 and 9:33/mi average at 144,
    // so the old band now reads a legitimate Zone 2 effort as too fast on pace
    // while the heart rate says otherwise. The band is what moved, not the effort:
    // easy days are still judged on HR, and Zone 2 remains the actual target.
    // Long stays 8:40-9:10 -- roughly 60-90 s/mi slower than goal pace, which is
    // where a long run belongs.
    paceZones:{
      Easy:[9.5,10.25], Group:[9.0,9.5], Tempo:[7.667,7.917],
      Long:[8.667,9.167], Interval:[6.917,7.333]
    },
    weekPhases:["Rebuild", "Rebuild", "Build", "Benchmark", "Peak build", "Peak", "Taper begins", "Race week"],
    plan:[
      {date:"2026-07-28", day:"Tue", type:"Easy", desc:"Easy run", dist:3},
      {date:"2026-07-30", day:"Thu", type:"Group", desc:"Group run — fixed pace, 5K", dist:3.1},
      {date:"2026-08-01", day:"Sat", type:"Tempo", desc:"1mi WU + 2mi tempo + 1mi CD", dist:4},
      {date:"2026-08-02", day:"Sun", type:"Long", desc:"Long run, easy pace", dist:6},
      {date:"2026-08-04", day:"Tue", type:"Interval", desc:"1mi WU + 6×400m + 1mi CD", dist:4.75},
      {date:"2026-08-06", day:"Thu", type:"Group", desc:"Group run — fixed pace, 5K", dist:3.1},
      {date:"2026-08-08", day:"Sat", type:"Tempo", desc:"1mi WU + 2mi tempo + 1mi CD", dist:4},
      {date:"2026-08-09", day:"Sun", type:"Long", desc:"Long run, easy pace", dist:7},
      {date:"2026-08-11", day:"Tue", type:"Interval", desc:"1mi WU + 5×800m + 1mi CD", dist:6},
      {date:"2026-08-13", day:"Thu", type:"Group", desc:"Group run — fixed pace, 5K", dist:3.1},
      {date:"2026-08-15", day:"Sat", type:"Tempo", desc:"1mi WU + 3mi tempo + 1mi CD", dist:5},
      {date:"2026-08-16", day:"Sun", type:"Long", desc:"Long run, last 2mi @ goal pace", dist:8},
      {date:"2026-08-17", day:"Mon", type:"Rest", desc:"Rest — recovery from 9 mi Sunday", dist:0},
      {date:"2026-08-18", day:"Tue", type:"Easy", desc:"Easy run — conversational, no pace targets", dist:4},
      {date:"2026-08-20", day:"Thu", type:"Interval", desc:"Sharpener: 1mi WU + 4×400m @ 10K effort + 1mi CD", dist:3.5},
      {date:"2026-08-22", day:"Sat", type:"Benchmark", desc:"10K time trial — flat out-and-back, morning", dist:6.2},
      {date:"2026-08-23", day:"Sun", type:"Long", desc:"Long run — flat, steady effort (decoupling test)", dist:7.5},
    // Weeks 5-7 rebuilt Aug 23, after the benchmark. The original build asked for
    // 26.1 mi in week 5 against the 14.09 actually run in week 4 -- an 85% jump,
    // and the ramp rate is the injury Kai is most exposed to. It also carried
    // three hard sessions a week, including a 4mi tempo the day before the long
    // run. The benchmark settled that speed is not the limiter (7:07/mi for the
    // closing 3.01 mi, alone, in direct sun); untested endurance is. So: the
    // Saturday tempos are gone, 1-mile repeats become goal-pace work at the pace
    // actually being trained for, and the freed volume goes to genuinely easy
    // aerobic miles. Long runs are untouched -- they are the point.
    // 53.6 mi across W5-W7 against the 73.8 originally planned.
      // No band of its own: this session was written before the floor idea existed and
      // is judged on the plain useGoal range it was actually set under. The `quality`
      // block is only what lets the page score the two goal-pace miles instead of the
      // four-mile average -- 8:27 / 6:54 / 6:37 / 8:57 averages to a textbook 7:45.
      {date:"2026-08-25", day:"Tue", type:"Tempo", desc:"1mi WU + 2mi @ goal pace + 1mi CD", dist:4, useGoal:true,
       quality:{dist:2, where:"middle"}},
      {date:"2026-08-27", day:"Thu", type:"Easy", desc:"Easy run — solo, no group. True Zone 2, hold back.", dist:4},
      // The closing 2 mi carry their own band. Two things meet on this run: it is
      // the longest of the cycle, and the last time goal pace was asked for
      // (Aug 25) it came back 55 s/mi hot with 8:49 spent above 170 bpm. Finishing
      // surges are a standing pattern -- last year's Orca closed with a 6:58 mile.
      // The whole-run target cannot say this: 8 easy miles and 2 at goal pace
      // average to a number that describes neither. Offsets are seconds per mile
      // against GOAL_PACE so the band follows the goal and no pace is written twice.
      {date:"2026-08-30", day:"Sun", type:"Long", desc:"Long run — last 2mi @ goal pace, not faster", dist:10,
       quality:{dist:2, where:"last", slowestSec:8, fastestSec:-7}},
      {date:"2026-09-01", day:"Tue", type:"Tempo", desc:"1mi WU + 3mi @ goal pace + 1mi CD", dist:5, useGoal:true,
       quality:{dist:3, where:"middle"}},
      {date:"2026-09-03", day:"Thu", type:"Easy", desc:"Easy run — solo, no group. True Zone 2, hold back.", dist:4},
      // The hardest session in the plan: three goal-pace miles with five still to run
      // after them, at the top of the volume curve. Distance is unchanged -- Aug 30
      // returned eight miles at 9:02/mi with no cardiac drift at all, which is the
      // evidence for going to 11.5, and long runs are what this block is for.
      //
      // What changes is the band. Sep 1 asked for goal pace under the plain range and
      // came back 12 s/mi slow at 166-170 bpm, two days after the long run; Aug 25
      // asked the same way and came back 55 s/mi fast. The band that has actually
      // held is Aug 30's -- a slow edge to aim at and a floor to stop the surge --
      // so it carries over here, where the miles land mid-run and there is a lot of
      // running left to pay for them.
      // startMi pins the effort to miles 6-8. "Middle 3" left the one decision that
      // actually shapes the run -- when to start -- to be made while running it. Five
      // easy miles first puts the block about 45 minutes in, which is close to where
      // mile 6 of the race falls at goal pace, and leaves 3.5 miles to run afterwards.
      // Those 3.5 are the point: finishing easy after a hard effort is the habit Kai
      // does not have, and a block at the end would just be a fitness test he kicks.
      //
      // easyPace bands everything outside the effort. Without it the only pace on the
      // card is the Long zone for the whole run, which is an average across three miles
      // at 7:46 and eight at 9:15 and describes neither. Slightly easier than Aug 30's
      // 9:02 because there is a goal-pace block coming and miles to run after it.
      //
      // startMi is instruction, not scoring: qualitySegment still finds the effort as
      // the fastest contiguous block, so running it at miles 7-9 still reads correctly.
      {date:"2026-09-06", day:"Sun", type:"Long", desc:"Peak long run, goal pace at miles 6-8", dist:11.5,
       quality:{dist:3, where:"middle", startMi:6, slowestSec:8, fastestSec:-7},
       easyPace:[9.0, 9.75]},
      // 4x800m at goal pace is the wrong session for the limiter. Speed was settled by
      // the Aug 22 benchmark -- 7:21/mi for six miles, alone, in direct sun -- and repeats
      // with recovery between them train precisely the thing that is not the problem.
      // What is unsettled is holding a pace. Four goal-pace attempts this cycle have
      // produced one clean execution: Aug 30's two miles. Aug 25 ran 55 s/mi too fast,
      // Sep 1 came back 12 s/mi slow with a 6:39 stop through the middle of it, and Sep 6
      // was taken by an unplanned climb before it started.
      //
      // So: two continuous miles, the distance he has actually executed, eleven days out.
      // It is less total stress than four 800s at the same pace with rest between them,
      // it rehearses the one thing race day asks for, and it is a session he can win --
      // which counts, because pacing confidence is as much the limiter as the legs are.
      // It carries the Aug 30 band and floor rather than the plain useGoal range that
      // Aug 25 and Sep 1 were both set under and both missed.
      {date:"2026-09-08", day:"Tue", type:"Tempo", desc:"1mi WU + 2mi @ goal pace + 1mi CD", dist:4,
       quality:{dist:2, where:"middle", startMi:2, slowestSec:8, fastestSec:-7},
       easyPace:[9.0, 9.75]},
      // Thursdays name the session and say nothing about the company. The Westies meet
      // Thursday or Sunday, Kai rarely knows which until the week is on him, and Sep 3
      // he ran alone on a scheduling conflict -- so whether a run is solo or with the
      // club is not a property the plan can know in advance, and not one it needs. The
      // run gets recorded either way. What the old Group type did was worse than
      // guessing: it scored the day against 3.1 mi at 9:00-9:30, which would have
      // called Sep 3's well-run 4.02 at 9:58 and 141 bpm a miss.
      {date:"2026-09-10", day:"Thu", type:"Easy", desc:"Easy run — true Zone 2, hold back", dist:3.1},
      // Same shape as Aug 30, which is the one goal-pace session that has held its band,
      // so it carries the same floor.
      //
      // Flat and familiar is now part of the session, not a nicety. This is the last
      // rehearsal before the race, and the last two long runs have both had their
      // quality taken by something outside the plan -- a watch that stopped recording
      // on Sep 1, an unfamiliar path that climbed on Sep 6. Neither was a fitness
      // problem and both cost the session anyway. Six days out there is no time to
      // spend on a third.
      {date:"2026-09-13", day:"Sun", type:"Long", desc:"Long run, last 2mi @ goal pace — flat, familiar route", dist:8,
       quality:{dist:2, where:"last", slowestSec:8, fastestSec:-7},
       easyPace:[9.0, 9.75]},
    // Race week as modified after the Sep 15 PT visit. Nothing about the running changes --
    // no distance, type or session moves -- because the plan already had Tue and Wed as rest,
    // which happens to give the quad the recovery it needs before it works again.
    // What changes is what he does on the runs that were already there: foam roll first, then
    // two cues -- knee steered straight ahead, and the landing absorbed rather than stiff. The
    // Sep 13 in-run fix was foot-strike, and both Kai and the PT read that as the wrong focus;
    // it pulled attention off the thing that needed correcting, and foot strike still is not
    // his to manage.
    //
    // This said "one cue, not two" until Sep 17, which was right for as long as the verbal
    // summary of the Sep 15 visit was all there was. Her written follow-up that evening added
    // the second cue. Two parts, both hers.
      // Not run. Kai was in pain and used the day to get in front of his PT instead --
      // which is the monitoring rule working exactly as written, not a lapse. The visit
      // is what produced the cue the rest of this week runs on.
      {date:"2026-09-14", day:"Mon", type:"Easy", desc:"Easy run", dist:3,
       skipped:"Rested and saw the PT — the right call"},
      // Same reasoning as week 7, and it matters more here: the last run before a race
      // should not be contingent on anyone else.
      // Strides are neuromuscular priming, not a workout: four 20-second pickups two
      // days out let him feel race pace on fresh legs at a cost of about 80 seconds of
      // running. They are also the last time he touches that pace before the start.
      // Unchanged in distance and structure, and now also the dress rehearsal: it is the only
      // run between the PT visit and the race, so it is the one chance to find out whether the
      // cue survives the strides, when effort and cadence rise. Also the day to taste the gel --
      // for tolerance, not fatigue, which 3.1 easy miles will not produce.
      // Run, and logged: 3.14 mi at 9:16/mi. No knee pain, which is the answer that mattered.
      // The export describes the cue as knee tracking alone, so whether the soft-landing half
      // got rehearsed is unconfirmed -- see the run note in data.js.
      {date:"2026-09-17", day:"Thu", type:"Easy",
       desc:"Shakeout — foam roll first, easy and short, then 4×20s strides at race pace. Rehearse both cues — knee straight, landing soft; test the race gel.", dist:3.1},
      {date:"2026-09-18", day:"Fri", type:"Rest", desc:"Rest — main carb-loading day, spread across meals", dist:0},
      {date:"2026-09-19", day:"Sat", type:"Race", desc:"🏁 ORCA HALF MARATHON — 7am start. Foam roll in warmup, both cues all day: knee straight, landing soft.", dist:13.1, useGoal:true},
    ],
    // Segment boundaries in miles; the labels are written per unit because
    // "Mile 1" and "the first 1.6 km" are different idioms, not a conversion.
    // Race pacing, as segments with their own bands rather than one number for 13.1 mi.
    // Offsets are seconds against GOAL_PACE, so the whole plan moves if the goal is reset
    // and no pace is ever written twice.
    //
    // Not even pace, deliberately, and for three reasons that are all in the data:
    //
    //   The opening miles climb. Holding goal PACE up a grade means spending more than
    //   goal EFFORT to do it, and buying 20 seconds there costs minutes after mile 10.
    //
    //   Going out fast is his documented failure. Aug 25 asked for goal pace and came
    //   back 55 s/mi quicker, and a start line with adrenaline and a training partner on
    //   it is a stronger pull than a solo Tuesday evening.
    //
    //   Closing hard is his documented strength. Last year's Orca, untrained, negative
    //   split and finished with a 6:58 mile off an 8:30 average; Aug 30 ran mile 9 in
    //   7:33 off eight easy miles. A plan that leaves something for the last 5K is
    //   playing to the thing he actually does.
    //
    // The bands average out to GOAL_PACE across the distance, so this is a redistribution
    // of the same effort, not a slower race.
    //
    // `from`/`to` are the mile markers each segment covers, added Sep 19 so the result card
    // can score the race against these same bands without re-stating them. `to:99` on the
    // closing segment catches the fractional final split whatever the watch measured.
    raceDayPlan:{openSec:8, segments:[
      {mi:"Miles 1–2", km:"First 3.2 km", head:"let the hill have them",
       from:1, to:2, slowSec:18, fastSec:8,
       body:"The only climbing of the day. Run it by effort and let the pace be what it is — "
          + "this is the one place where being slower than goal is the plan working, not failing. "
          + "If mile 1 comes up under {fastest}, you have made the classic mistake: ease off now. "
          + "You cannot bank time in a half, you can only borrow it at a terrible rate."},
      {mi:"Miles 3–6", km:"3.2–9.7 km", head:"settle onto {goal}",
       from:3, to:6, slowSec:3, fastSec:0,
       body:"Flat from here. Find the pace and let it feel almost easy — three or four words at a "
          + "time, not a sentence. Heart rate should sit in the low-to-mid 160s. If you are at "
          + "{hot} bpm by mile 5, you are ahead of yourself: give back 5–10 sec/mi and take it later."},
      {mi:"Miles 7–10", km:"9.7–16.1 km", head:"the honest stretch",
       from:7, to:10, slowSec:0, fastSec:-4,
       body:"This is where it starts costing, and where the race is actually decided. Hold the "
          + "pace, don't chase it. Every mile here past the eighth is longer than any goal-pace "
          + "effort you have run in training."},
      // Softened Sep 15. "Now you empty it" was written before the Sep 13 knee pain and the
      // PT visit that followed, and it sat badly beside a card that now says the default is to
      // finish. The closing speed is real and worth naming -- but it is conditional on the knee
      // being quiet, and the honest version says so rather than making the last two miles a test
      // of nerve. Goal framing is unchanged: solid effort, feel good. The clock was never the point.
      {mi:"Miles 11–13.1", km:"16.1–21.1 km", head:"spend what is left",
       from:11, to:99, slowSec:-4, fastSec:-12,
       body:"If the knee has stayed quiet, this is where you spend it — you have closed hard in "
          + "every genuine effort on record, a 6:58 final mile here last year and 7:33 for mile 9 "
          + "off eight miles on Aug 30. If it has not, let go of the number instead and run it in. "
          + "Finishing this one well is the whole goal; the time is not."},
    ]},
    archive:"orca-2026/",
  },
  {
    id:"speed-2026", name:"Speed block",
    focus:"5K speed on the Orca base, with the long run kept through the block.",
    start:"2026-10-03", end:"2026-11-27",
    // Confirmed by Kai on Oct 1: a time trial on the block's last day. He may register for a
    // named race later, in which case label and date move here.
    //
    // Moved Nov 28 to the Thanksgiving Turkey Trot. The Nov 15 time trial was not run, and Kai
    // said on Nov 26 that the race stands as the block's 5K, so the block ends the day after it.
    // Left on Nov 15, the page would have read that day's easy 3.91 mi as the test result.
    test:{date:"2026-11-26", label:"Turkey Trot 5K", distanceMi:3.10686},
    goalPace:null,
    // Bands for the plan's session types, decimal min/mi. Easy and Long are the Orca block's
    // Zone 2 calibration, with Long eased 20 s/mi because the block starts off a race and a quad
    // episode; heart rate at or under Apple's Zone 2 ceiling (HR_ZONES in index.html, 148 as of
    // Oct 5) stays the real test of an easy day, and the page prints it on every upcoming easy
    // and long run. Interval and
    // Tempo are effort bands, not a goal: the two benchmarks project a 5K between 21:57 (from
    // the Aug 22 10K) and 23:02 (from the Orca half over 13.1 mi, with the walk inside it), so
    // 5K effort sits at 7:00-7:24/mi and 10K effort at 7:30-7:51. They move if the first
    // interval session says they should.
    paceZones:{
      Easy:[9.5,10.25], Group:[9.0,9.5], Long:[9.0,9.75],
      Tempo:[7.5,7.85], Interval:[7.0,7.4]
    },
    weekPhases:["Rebuild", "Rebuild", "Build", "Build", "Peak", "Sharpen", "Test week", "Turkey Trot"],
    // Drafted Oct 5 by Claude Code from the skill's principles and the run log, for Kai to approve
    // or edit: 3-4 runs a week, Tuesday quality, Thursday easy with the club run substituting
    // when it falls there, an optional short Saturday, a Sunday long run that climbs 5-6-7-8 and
    // then backs off, and strength twice a week on Monday and Wednesday -- never the day of or
    // the day before the long run. Nothing is scheduled on Oct 3-4, which were already past when
    // the plan was written. The weeks run Saturday to Friday because the block starts on a
    // Saturday. The PT visit later in October outranks any of this; until then the ramp stays
    // conservative and every run carries the cue.
    //
    // Adjusted Oct 5 after an unscheduled Monday run (4.02 mi, 154 bpm, closing at 7:30), the
    // third run since the half to finish at tempo pace or faster. Tuesday becomes a pure recovery
    // run, its strides move to Thursday, and the first long run asks for an even finish. Week 1
    // is now Mon/Tue/Thu, about 10.5 mi if all three happen, against 7.4 in the Saturday-to-Friday
    // week before it (Sep 27 and Oct 1); still well inside what the Orca block built, and the
    // long-run check is not in play this week.
    plan:[
      // Week 1 (Oct 3-9) — Rebuild. Two runs: the block opens mid-week.
      {date:"2026-10-06", day:"Tue", type:"Easy", desc:"Recovery run — the slowest run of the week, conversational the whole way. If heart rate won't stay in Zone 2, slow down or walk a minute. Foam roll first; cue on.", dist:3,
       adjusted:"Changed Oct 5: strides moved to Thursday, because Monday's unplanned run already closed at 7:30. Skip today if the knee or quad hurts in a way that changes your stride, or if there's any swelling.",
       // The Oct 7 pull shows no workout on Oct 6. Kai gave no reason, so none is written; the
       // line only says where the easy run went, so the row does not read as a bare "Missed".
       skipped:"No run Tuesday. An easy 3.5 mi followed on Wednesday, logged below."},
      {date:"2026-10-07", day:"Wed", type:"Strength", desc:"Strength — 20-30 min of the single-leg base from the PT's sheet (bridges, single-leg squats, lateral lunges, balance, hops)", dist:0},
      {date:"2026-10-08", day:"Thu", type:"Easy", desc:"Easy run + 4×20 s strides — true Zone 2, hold back, then four relaxed pickups on flat ground with a full walk back between. Club run substitutes if it falls on Thursday; skip the strides then", dist:3.5,
       adjusted:"Changed Oct 5: the strides moved here from Tuesday."},
      // Week 2 (Oct 10-16) — Rebuild. First long run of the block and the first reps.
      {date:"2026-10-10", day:"Sat", type:"Easy", desc:"Easy run, short — the optional fourth day. Skip it if the legs say so", dist:3},
      {date:"2026-10-11", day:"Sun", type:"Long", desc:"Long run, easy — flat and familiar, even pace to the end with no fast finish. Carry a gel and use it around 40 min, as on race day", dist:5,
       adjusted:"Changed Oct 5: 'no fast finish' added. All three runs since the half closed at tempo pace or faster."},
      {date:"2026-10-12", day:"Mon", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-13", day:"Tue", type:"Interval", desc:"1 mi WU + 6×400 m at 5K effort (90 s easy jog between) + 1 mi CD — hard but controlled, solo is fine", dist:4},
      {date:"2026-10-14", day:"Wed", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-15", day:"Thu", type:"Easy", desc:"Easy run — true Zone 2, hold back. Club run substitutes", dist:4},
      // Week 3 (Oct 17-23) — Build.
      {date:"2026-10-17", day:"Sat", type:"Easy", desc:"Easy run, short + 4×20 s strides — optional", dist:3},
      {date:"2026-10-18", day:"Sun", type:"Long", desc:"Long run, easy — flat and familiar, finish easy rather than kicking", dist:6},
      {date:"2026-10-19", day:"Mon", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-20", day:"Tue", type:"Interval", desc:"1 mi WU + 5×600 m at 5K effort (2 min easy jog between) + 1 mi CD", dist:4.5},
      {date:"2026-10-21", day:"Wed", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-22", day:"Thu", type:"Easy", desc:"Easy run — true Zone 2, hold back. Club run substitutes", dist:4},
      // Week 4 (Oct 24-30) — Build. The PT visit is expected around here: nothing novel this week,
      // and whatever she says replaces what follows.
      {date:"2026-10-24", day:"Sat", type:"Easy", desc:"Easy run, short — optional", dist:3},
      {date:"2026-10-25", day:"Sun", type:"Long", desc:"Long run, easy — flat and familiar, finish easy; gel around 40 min", dist:7},
      {date:"2026-10-26", day:"Mon", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-27", day:"Tue", type:"Tempo", desc:"1 mi WU + 2 mi at 10K effort (steady and even, not a race) + 1 mi CD", dist:4},
      {date:"2026-10-28", day:"Wed", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-10-29", day:"Thu", type:"Easy", desc:"Easy run — true Zone 2, hold back. Club run substitutes", dist:4},
      // Week 5 (Oct 31-Nov 6) — Peak. The longest run of the block and the longest reps.
      {date:"2026-10-31", day:"Sat", type:"Easy", desc:"Easy run, short + 4×20 s strides — optional", dist:3},
      {date:"2026-11-01", day:"Sun", type:"Long", desc:"Long run, easy — the longest of the block. Flat, familiar, fuelled; finish easy", dist:8},
      {date:"2026-11-02", day:"Mon", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-11-03", day:"Tue", type:"Interval", desc:"1 mi WU + 4×800 m at 5K effort (2 min easy jog between) + 1 mi CD — even reps, the last no faster than the first", dist:4.5},
      {date:"2026-11-04", day:"Wed", type:"Strength", desc:"Strength — single-leg base, 20-30 min", dist:0},
      {date:"2026-11-05", day:"Thu", type:"Easy", desc:"Easy run — true Zone 2, hold back. Club run substitutes", dist:4},
      // Week 6 (Nov 7-13) — Sharpen. Volume comes down; one short, quick session to stay sharp.
      {date:"2026-11-07", day:"Sat", type:"Easy", desc:"Easy run, short — optional", dist:3},
      {date:"2026-11-08", day:"Sun", type:"Long", desc:"Long run, easy — shorter on purpose; the taper starts here", dist:6},
      {date:"2026-11-09", day:"Mon", type:"Strength", desc:"Strength — last loaded session before the test; nothing new, nothing heavy", dist:0},
      {date:"2026-11-10", day:"Tue", type:"Interval", desc:"1 mi WU + 4×400 m at 5K effort (full recovery between) + 1 mi CD — sharpen, don't dig", dist:3.5},
      {date:"2026-11-12", day:"Thu", type:"Easy", desc:"Easy run, short — nothing hard. Club run only if it stays easy", dist:3},
      // Week 7 (Nov 14-15) — Test week: the two days the block ends on.
      {date:"2026-11-14", day:"Sat", type:"Easy", desc:"Shakeout — 2 mi easy + 4×20 s strides at 5K effort. Foam roll first", dist:2},
      {date:"2026-11-15", day:"Sun", type:"Benchmark", desc:"5K time trial — flat and measured, all-out but even: settle in the first half mile, hold, then close. Foam roll first, cue on, music on", dist:3.1,
       adjusted:"Changed Nov 28: the time trial wasn't run (an easy 3.91 mi instead). The Turkey Trot on Nov 26 is the block's 5K."},
      // Week 8 (Nov 21-27) — added Nov 28, after the fact, so the race sits inside the block.
      {date:"2026-11-26", day:"Thu", type:"Race", desc:"🦃 Turkey Trot 5K — Thanksgiving morning, in place of the Nov 15 time trial", dist:3.1},
    ],
  },
  {
    id:"winter-2026", name:"Winter 10K",
    focus:"Turn the Turkey Trot speed into a 10K and lay the base for the Eugene Marathon: the long run back past 7 miles, one quality session a week, through the holidays.",
    start:"2026-11-28", end:"2027-01-24",
    // Drafted Nov 28 by Claude Code at Kai's request, for him to approve or edit. A time trial
    // on the last day, as Block 1 did; if he registers for a named race, label and date move here.
    test:{date:"2027-01-24", label:"10K time trial", distanceMi:6.21371},
    // No goal pace until Kai sets one. Riegel takes the Turkey Trot (20:16) to about 42:15 for
    // 10K, but that assumes endurance he has not rebuilt yet -- nothing longer than 4.91 mi since
    // the half -- so it stays a projection on the page, not a target.
    goalPace:null,
    // Recalibrated from the Turkey Trot, which moved every effort band. Interval is 5K effort
    // around the race's 6:32/mi. Tempo is threshold, comfortably hard, set about 30 s/mi slower
    // than 5K pace and at the conservative end, because the base is thin. Easy and Long moved
    // faster: Nov 2 and Nov 11 ran 8:27-8:29/mi at 147 bpm and Oct 28 8:44 at 149, so the old
    // 9:30-10:15 band was calling legitimate Zone 2 runs too fast. Heart rate at or under the
    // Zone 2 ceiling (HR_ZONES in index.html: 148 when drafted, 147 from Dec 8) is still the real test of an easy day, and
    // most recent "easy" runs have drifted past it -- that, not the pace, is the thing to fix.
    paceZones:{
      Easy:[8.75,9.75], Group:[9.0,9.5], Long:[9.0,9.75],
      Tempo:[7.0,7.25], Interval:[6.417,6.75]
    },
    weekPhases:["Recover", "Build", "Build", "Build", "Holiday down week", "Build", "Build", "Build", "Test week"],
    // The shape is Block 1's, which Kai liked: 3-4 runs a week, Tuesday quality, Thursday easy
    // with the club substituting, an optional short Saturday, a Sunday long run, strength Monday
    // and Wednesday -- never the day of or the day before a long run. Weeks run Saturday to
    // Friday because the block starts on a Saturday.
    //
    // Long runs follow the ramp rule: none above ~110% of the longest in the trailing 30 days.
    // The baseline is Nov 22's 4.91 mi, so 5.25 (107%), 5.75, 6.25, a 5-mile holiday week,
    // 6.75, 7.25, then 6 as the taper starts. All of them easy, flat where possible, fuelled
    // from 6 mi up, and finished easy -- the closing surge is still a pattern.
    //
    // Cadence is written into each session because Kai asked for it, and it follows the skill's
    // method: music holds cadence so he does not count it. Easy and long runs use a 170 BPM
    // playlist, the PT's own figure for slower running in her plan (shared Nov 28), together
    // with "glide, don't bounce". That replaced a drafted nudge from 168-172 to 170-174 in
    // week 5: her number outranks it. Tempo sits at 172-176. Intervals and strides carry no
    // target: cadence rises with speed on its own, and the Turkey Trot's 182 spm belonged to
    // 6:32/mi. Never 180 as a goal on an easy day.
    //
    // Strength is the PT's current plan, shared by Kai on Nov 28, which replaces the 2024 sheet:
    // legs on Monday, coordination and hops on Wednesday, the same two days this plan already
    // had. Monday is the day after the long run and Wednesday four days before the next one, so
    // the timing rule holds. Her plan also has a dynamic warm-up and a Saturday core slot with
    // no exercises in it yet; neither is scheduled here.
    //
    // Changed Dec 15, from the PT's notes after that day's visit. Her rule is now no hard lifting
    // within 48 hours of a long run, and her sample week keeps it on both sides. Monday legs sat a
    // day after the long run, so from Dec 21 the leg routine joins the coordination session on
    // Wednesday (3 days after one long run, 4 before the next) and Monday becomes light upper
    // body and core: push, pull and core for arm-swing symmetry, which her sample week allows on
    // any day. The rest, staged so not everything changes at once: the dynamic warm-up goes on
    // the quality and long runs, and the arm cue (small relaxed elbow jabs back, even on both
    // sides) goes on easy runs only, where there is attention to spare. Cadence stays at 170,
    // her figure again.
    //
    // Every run: foam roll first, then the cue -- knee straight, landing soft -- and the stop
    // rule. Pain that changes the stride, swelling afterwards, or pain above 3-4 out of 10
    // during or after the run ends it and gets reported.
    plan:[
      // Week 1 (Nov 28 - Dec 4) — Recover. Two days after an all-out 5K: easy running only.
      {date:"2026-11-28", day:"Sat", type:"Easy", desc:"Recovery run, two days after the Turkey Trot — easy the whole way, heart rate at or under 148; walk a minute if it climbs. Music back on, 170 BPM playlist; glide, don't bounce. Don't chase the race's 182. 3.5 mi is fine if the legs are heavy. Foam roll first; cue on", dist:4},
      {date:"2026-11-29", day:"Sun", type:"Rest", desc:"Rest — no long run this week", dist:0},
      {date:"2026-11-30", day:"Mon", type:"Strength", desc:"Strength, legs (the PT's Monday) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8, then 5 min stretching", dist:0},
      {date:"2026-12-01", day:"Tue", type:"Strength", desc:"Strength, coordination (the PT's Wednesday) — runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds", dist:0,
       adjusted:"Changed Dec 2: swapped with Wednesday's run. Kai did the coordination session Tuesday and ran Wednesday."},
      {date:"2026-12-02", day:"Wed", type:"Easy", desc:"Easy run + 6×20 s strides — Zone 2, 170 BPM playlist, then six relaxed pickups on flat ground with a full walk back. Let cadence rise on the strides; don't count it", dist:4,
       adjusted:"Changed Dec 2: moved here from Tuesday, swapped with the coordination session. Thursday stays easy."},
      {date:"2026-12-03", day:"Thu", type:"Easy", desc:"Easy run — at or under 148 bpm the whole way, 170 BPM playlist. Club run substitutes", dist:4},
      // Week 2 (Dec 5-11) — Build. First long run and first threshold work.
      {date:"2026-12-05", day:"Sat", type:"Easy", desc:"Easy run, short — the optional fourth day. Skip it if the legs say so", dist:3},
      {date:"2026-12-06", day:"Sun", type:"Long", desc:"Long run, easy — flat and familiar, heart rate at or under 148, 170 BPM playlist. Even to the end, no fast finish", dist:5.25},
      {date:"2026-12-07", day:"Mon", type:"Strength", desc:"Strength, legs (the PT's Monday) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8, then 5 min stretching", dist:0},
      {date:"2026-12-08", day:"Tue", type:"Tempo", desc:"1 mi WU + 2 mi at threshold + 1 mi CD — comfortably hard, a few words at a time, even across both miles. 172–176 BPM playlist for the tempo miles", dist:4,
       adjusted:"Dec 8, as run: the route had an errand in it, so a 16 min stop split the first threshold mile. One continuous hard mile at 6:59 that finished in Zone 5. Knee fine. The Dec 22 tempo picks up the lessons."},
      {date:"2026-12-09", day:"Wed", type:"Strength", desc:"Strength, coordination (the PT's Wednesday) — runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds", dist:0},
      {date:"2026-12-10", day:"Thu", type:"Easy", desc:"Easy run — Zone 2, at or under 147 bpm, 170 BPM playlist; Tuesday finished in Zone 5, so this one stays truly easy. Club run substitutes", dist:4},
      // Week 3 (Dec 12-18) — Build.
      {date:"2026-12-12", day:"Sat", type:"Easy", desc:"Easy run, short + 4×20 s strides — optional", dist:3},
      {date:"2026-12-13", day:"Sun", type:"Long", desc:"Long run, easy — flat and familiar, at or under 147 bpm, 170 BPM playlist; finish easy rather than kicking", dist:5.25,
       adjusted:"Changed Dec 11: the Dec 3–10 pull shows no Dec 6 long run, so this is 5.25 — within 110% of Nov 22's 4.91, the longest run in the last 30 days (Dec 8 had made it depend on Dec 6). Every later long run in the block moves down one step.",
       skipped:"Skipped (Kai's account, Dec 17). Repeated on Dec 20."},
      {date:"2026-12-14", day:"Mon", type:"Strength", desc:"Strength, legs (the PT's Monday) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8, then 5 min stretching", dist:0},
      {date:"2026-12-15", day:"Tue", type:"Interval", desc:"1 mi WU + 5×800 m at 5K effort (2 min easy jog between) + 1 mi CD — Turkey Trot pace, even reps, the last no faster than the first. No cadence target; let it rise with the speed", dist:4.75,
       skipped:"Skipped (Kai's account, Dec 17). Not made up: missed runs shift, they don't stack."},
      {date:"2026-12-16", day:"Wed", type:"Strength", desc:"Strength, coordination (the PT's Wednesday) — runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds", dist:0},
      {date:"2026-12-17", day:"Thu", type:"Easy", desc:"Easy run — Zone 2, 170 BPM playlist. Club run substitutes. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      // Week 4 (Dec 19-25) — Build. Christmas at the end of it, so Thursday is short and optional.
      {date:"2026-12-19", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2026-12-20", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under 147 bpm, 170 BPM playlist. Carry a gel and take it around 40 min; finish easy", dist:5.25,
       adjusted:"Changed Dec 17: the Dec 13 long run was skipped, so this repeats it at 5.25 rather than jumping to 5.75 (a lost long run is repeated, never jumped). 5.25 sits within 110% of Nov 22's 4.91. Was 5.75, and 6.25 before Dec 11.",
       skipped:"Skipped on purpose (Kai's account, Dec 24): snow, extreme cold and closed roads, so it wasn't safe to run."},
      {date:"2026-12-21", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core.",
       skipped:"Kai's account, Dec 24."},
      {date:"2026-12-22", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 2×1.5 mi at threshold (3 min easy jog between) + 1 mi CD — on a flat loop with no stops; the warm-up runs straight into the first rep. Hold the Tempo band and no faster than 7:00/mi. If heart rate passes 169 (top of Zone 4), ease to the band's slow end. The second rep no faster than the first. 172–176 BPM playlist for the reps", dist:5.25,
       adjusted:"Changed Dec 8: Dec 8's hard mile came cold after a 16 min errand stop, on a hilly return, and finished in Zone 5. Threshold belongs in Zone 4, so this one gets a flat, unbroken route, a pace ceiling and a heart-rate cue."},
      {date:"2026-12-23", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2026-12-24", day:"Thu", type:"Easy", desc:"Easy run, short — Christmas Eve, so skip it freely. Zone 2 if you go. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      // Week 5 (Dec 26 - Jan 1) — Holiday down week. Less volume, no hard session, the playlist
      // nudge begins.
      {date:"2026-12-26", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2026-12-27", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — shorter on purpose, the down week. 170 BPM playlist", dist:5},
      {date:"2026-12-28", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2026-12-29", day:"Tue", type:"Easy", desc:"Easy run + 6×20 s strides — Zone 2, then six relaxed pickups. No workout this week. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2026-12-30", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2026-12-31", day:"Thu", type:"Easy", desc:"Easy run, short — optional. Club run substitutes. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      // Week 6 (Jan 2-8) — Build. The first session at 10K effort.
      {date:"2027-01-02", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-01-03", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under 147 bpm, 170 BPM playlist. Gel around 40 min; finish easy", dist:6.25,
       adjusted:"Changed Dec 11: one step lower (was 6.75), following the Dec 13 change."},
      {date:"2027-01-04", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-01-05", day:"Tue", type:"Interval", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3×1 mi at 10K effort (3 min easy jog between) + 1 mi CD — the slow end of the Interval band, the pace you'd hold for 6 miles. Even reps; no cadence target", dist:5.5},
      {date:"2027-01-06", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-01-07", day:"Thu", type:"Easy", desc:"Easy run — Zone 2, 170 BPM playlist. Club run substitutes. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      // Week 7 (Jan 9-15) — Peak. The longest run of the block and the longest threshold effort.
      {date:"2027-01-09", day:"Sat", type:"Easy", desc:"Easy run, short + 4×20 s strides — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-01-10", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — flat, familiar, fuelled (gel around 40 min), at or under 147 bpm, 170 BPM playlist; finish easy", dist:7,
       adjusted:"Changed Dec 11: 7 (was 7.25, then 6.75), rebuilt for an 18 mi peak before Eugene."},
      {date:"2027-01-11", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-01-12", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3 mi at threshold + 1 mi CD — steady and even, not a race. 172–176 BPM playlist for the tempo miles", dist:5},
      {date:"2027-01-13", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-01-14", day:"Thu", type:"Easy", desc:"Easy run — Zone 2, 170 BPM playlist. Club run substitutes. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      // Week 8 (Jan 16-22) — Sharpen. Volume comes down; one short, quick session.
      {date:"2027-01-16", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      // Changed Dec 11 for Eugene: the 10K is now a benchmark inside a marathon build, not a peaked
      // race, so the long run keeps climbing here instead of tapering. Tuesday's short sharpener stays.
      {date:"2027-01-17", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — the longest of the block. Flat, familiar, fuelled (gel around 40 min), at or under the Zone 2 ceiling; finish easy", dist:7.75,
       adjusted:"Changed Dec 11: 7.75, keeps building toward Eugene's 18 mi peak (was a 6 mi taper run). The 10K a week later is a benchmark, not a peaked race."},
      {date:"2027-01-18", day:"Mon", type:"Strength", desc:"Strength — the last session before the test: the Monday leg routine at bodyweight only, no hops", dist:0},
      {date:"2027-01-19", day:"Tue", type:"Interval", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 4×400 m at 5K effort (full recovery between) + 1 mi CD — sharpen, don't dig", dist:3.5},
      {date:"2027-01-21", day:"Thu", type:"Easy", desc:"Easy run, short — nothing hard. Club run only if it stays easy. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      // Week 9 (Jan 23-24) — Test week: the two days the block ends on.
      {date:"2027-01-23", day:"Sat", type:"Easy", desc:"Shakeout — 2 mi easy + 4×20 s strides. Foam roll first. Arms: small, relaxed elbow jabs back, even on both sides.", dist:2},
      {date:"2027-01-24", day:"Sun", type:"Benchmark", desc:"10K time trial — flat and measured. First mile at Tempo-band effort, settle into the Interval band's slow end, then race the last two miles. Foam roll + dynamic warm-up first, cue on; music or not is your call — the Turkey Trot went well without it", dist:6.2},
    ],
  },
  {
    id:"eugene-2027", name:"Eugene Marathon",
    focus:"Thirteen weeks from the 10K benchmark to Kai's first marathon, run to finish strong and healthy: the long run from 8.5 to 18 miles, marathon pace on Tuesdays, nothing new on race day.",
    start:"2027-01-25", end:"2027-04-25",
    // Chosen by Kai on Dec 11, 2026. Sunday Apr 25, 7am, Eugene OR, finishing on the track at
    // Hayward Field. Drafted the same day by Claude at Kai's request, for him to approve or edit.
    // The goal, in Kai's words: finish strong and healthy. A time goal can come from benchmarks
    // inside the block, never the other way round.
    test:{date:"2027-04-25", label:"Eugene Marathon", distanceMi:26.21875},
    // No goal pace until Kai sets one, as every block since Orca. Two points can set it: the
    // Jan 24 10K benchmark (provisional), then the Mar 23 goal-pace check, which confirms it or
    // resets it. A note for whoever reads the projection card: Riegel from a 5K or 10K to a
    // marathon assumes marathon-level endurance, and a first marathon on ~30 miles a week
    // routinely runs well slower than that. Treat the card as a ceiling, not a forecast.
    goalPace:null,
    // Easy, Group, Tempo and Interval carry over from the Winter 10K block. Long is eased 15 s/mi:
    // these runs are twice as long, and the heart-rate ceiling, not the pace, is the test.
    paceZones:{
      Easy:[8.75,9.75], Group:[9.0,9.5], Long:[9.25,10.0],
      Tempo:[7.0,7.25], Interval:[6.417,6.75]
    },
    weekPhases:["Recover + build", "Build", "Build", "Down week", "Build", "Build", "Build", "Cutback",
                "Build", "Peak", "Taper", "Taper", "Race week"],
    // The shape Kai has kept since Block 1: Tue quality, Thu easy with the club substituting, an
    // optional short Saturday, Sunday long. Strength changed Dec 15 (see the Winter block): light
    // upper body and core on Monday, legs then coordination on Wednesday, so hard lifting stays
    // 48 hours clear of the long run on both sides. Weeks run Monday to Sunday because the block
    // starts on a Monday.
    //
    // As the long runs peak, the PT's rule is to drop the weight, not the sessions: the Mar 24,
    // Mar 31 and Apr 7 leg sessions say so, and the taper goes to bodyweight as before.
    //
    // Long runs peak at 18 mi on Apr 4, three weeks out, in line with most first-marathon plans.
    // Kai chose that on Dec 11 over the 15.5 mi peak his 110% ramp rule allowed, and bent the
    // rule to get there: for this build, no long run above 112.5% of the longest in the trailing
    // 30 days. From the Winter block's 7.75 on Jan 17: 8.5, 9.5, 10.5, an 8-mile down week,
    // 11.75, 13, 14.5, an 11-mile cutback, 16, 18. Every build step is 110-112.5%.
    //
    // The bend comes with conditions, in the skill's guardrails: the 16 and the 18 run only on a
    // green week with the two long runs before them pain-free. If a long run is lost, the next
    // one repeats it rather than jumping, and the peak comes down (16-17 is still a sound
    // first-marathon peak) instead of the ramp going up.
    //
    // Guardrails written into the sessions: never add distance and pace in the same run (marathon
    // pace lives on Tuesdays, and in a long run only once the long runs are getting shorter); at
    // most two hard days a week; no hard lifting within 48 hours of the long run, either side; no
    // hops in the last ten days. Down weeks fall every third or fourth Sunday: Feb 21 and Mar 21.
    //
    // Every run: foam roll first (plus the dynamic warm-up before quality and long runs), the cue,
    // and the stop rule. Pain that changes the stride, swelling afterwards, or pain above 3-4 out
    // of 10 during or after ends the run and gets reported. The Sunday readiness check can turn any
    // week yellow or red; the skill says what that changes.
    plan:[
      // Week 1 (Jan 25-31) — Recover and build. The 10K was yesterday: no workout this week.
      {date:"2027-01-25", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-01-26", day:"Tue", type:"Easy", desc:"Recovery run + 6×20 s strides — the slowest run of the week, two days after the 10K. Strides at about 85%, relaxed, full walk back. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-01-27", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-01-28", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-01-30", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Skip it if the legs say so. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-01-31", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under the Zone 2 ceiling, flat and familiar. Gel around 40 min; finish easy", dist:8.5},
      // Week 2 (Feb 1-7) — Build.
      {date:"2027-02-01", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-02-02", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3 mi at threshold + 1 mi CD — comfortably hard, a few words at a time, even all the way. 172–176 BPM playlist for the tempo miles", dist:5},
      {date:"2027-02-03", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-02-04", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4.5},
      {date:"2027-02-06", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-02-07", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under the Zone 2 ceiling. Gel every ~40 min; finish easy", dist:9.5},
      // Week 3 (Feb 8-14) — Build.
      {date:"2027-02-08", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-02-09", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 2×2 mi at threshold (3 min easy jog between) + 1 mi CD — the second rep no faster than the first", dist:6.25},
      {date:"2027-02-10", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-02-11", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:5},
      {date:"2027-02-13", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-02-14", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under the Zone 2 ceiling. Gel every ~40 min; finish easy", dist:10.5},
      // Week 4 (Feb 15-21) — Down week. No workout, shorter long run.
      {date:"2027-02-15", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-02-16", day:"Tue", type:"Easy", desc:"Easy run + 6×20 s strides — no workout this week. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-02-17", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-02-18", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-02-20", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-02-21", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — shorter on purpose, the down week", dist:8},
      // Week 5 (Feb 22-28) — Build. First marathon-pace miles, on a Tuesday, never in a growing long run.
      {date:"2027-02-22", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-02-23", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 4 mi at marathon pace + 1 mi CD — goal pace once one is set; until then steady marathon effort, full sentences possible, well short of threshold", dist:6, useGoal:true},
      {date:"2027-02-24", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-02-25", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:5},
      {date:"2027-02-27", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3.5},
      {date:"2027-02-28", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under the Zone 2 ceiling. First double-digit run: gel every ~40 min, finish easy", dist:11.75},
      // Week 6 (Mar 1-7) — Build.
      {date:"2027-03-01", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-03-02", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3×1.5 mi at threshold (3 min easy jog between) + 1 mi CD — even reps, the last no faster than the first", dist:7},
      {date:"2027-03-03", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-03-04", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:5.5},
      {date:"2027-03-06", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3.5},
      {date:"2027-03-07", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — at or under the Zone 2 ceiling. Practise race fuelling: a gel every ~40 min, the product you'll race with", dist:13},
      // Week 7 (Mar 8-14) — Build. Thursday becomes a medium-long run.
      {date:"2027-03-08", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-03-09", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 5 mi at marathon pace + 1 mi CD — goal pace if set, otherwise steady marathon effort. Even, and no faster than the band", dist:7, useGoal:true},
      {date:"2027-03-10", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-03-11", day:"Thu", type:"Easy", desc:"Medium-long easy run — at or under the Zone 2 ceiling. Club run substitutes only if you add the miles. Arms: small, relaxed elbow jabs back, even on both sides.", dist:6},
      {date:"2027-03-13", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3.5},
      {date:"2027-03-14", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — race fuelling, flat route. Finish easy", dist:14.5},
      // Week 8 (Mar 15-21) — Cutback week: a shorter long run and no workout, before the two biggest runs.
      {date:"2027-03-15", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-03-16", day:"Tue", type:"Easy", desc:"Easy run + 6×20 s strides — no workout this week. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-03-17", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-03-18", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-03-21", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — the cutback: shorter on purpose, so the last two big runs land on fresh legs. Race fuelling; finish easy", dist:11},
      // Week 9 (Mar 22-28) — Build. Tuesday is the goal-pace check: it confirms or resets the goal.
      {date:"2027-03-22", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-03-23", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. Goal-pace check — 2 mi WU + 5 mi at goal marathon pace + 1 mi CD. If the pace takes threshold effort to hold, the goal is too fast: say so and reset it", dist:8, useGoal:true},
      {date:"2027-03-24", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching Lighter weights than earlier weeks: keep the session, drop the load (the PT's rule as the running gets harder)", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-03-25", day:"Thu", type:"Easy", desc:"Medium-long easy run — at or under the Zone 2 ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:6},
      {date:"2027-03-27", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-03-28", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — 16 mi, race fuelling, flat route. Finish easy", dist:16},
      // Week 10 (Mar 29 - Apr 4) — Peak. The longest run of the plan, three weeks before the race.
      {date:"2027-03-29", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-03-30", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3 mi at threshold + 1 mi CD — steady, not a race", dist:5},
      {date:"2027-03-31", day:"Wed", type:"Strength", desc:"Strength, legs then coordination (the PT's two leg sessions, back to back) — bridge 2×20 (progress to single-leg), Bulgarian split squat 10 lb each hand 3×10, lateral lunge 15 lb kettlebell 3×10 (hinge forward, heel down, knee in line with foot), single-leg deadlift 20 lb 3×8; then runner's balance 2×10, skaters 2×20, single-leg forward hop ×3 for 10 rounds, single-leg pogo 20 s each: in place, front-to-back, side-to-side; clock hop 10 rounds; 5 min stretching Lighter weights than earlier weeks: keep the session, drop the load (the PT's rule as the running gets harder)", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-04-01", day:"Thu", type:"Easy", desc:"Medium-long easy run — at or under the Zone 2 ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:6},
      {date:"2027-04-03", day:"Sat", type:"Easy", desc:"Easy run, short — optional, and skip it freely before the peak run. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-04-04", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Peak long run, easy — 18 mi, the longest of the plan. Full dress rehearsal: race-morning breakfast, race shoes and kit, race fuelling. Flat route; walk the aid-station minutes if you like. Finish easy", dist:18},
      // Week 11 (Apr 5-11) — Taper. Volume comes down; marathon pace stays in.
      {date:"2027-04-05", day:"Mon", type:"Strength", desc:"Strength, upper body + core, light — push, pull and core from the PT's Dec 15 program (bird dog, push-up, bent-over row, dumbbell chest press, suitcase carry). It's for arm-swing symmetry: easy loads, no leg work the day after the long run", dist:0,
       adjusted:"Changed Dec 15: the PT's new rule keeps hard lifting 48 h away from a long run on both sides, so the leg routine moved to Wednesday and Monday became light upper body and core."},
      {date:"2027-04-06", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 4 mi at goal marathon pace + 1 mi CD", dist:6, useGoal:true},
      {date:"2027-04-07", day:"Wed", type:"Strength", desc:"Strength, legs then coordination — the last session with hops. Nothing new, and lighter weights than usual", dist:0,
       adjusted:"Changed Dec 15: the leg routine moved here from Monday, to keep hard lifting 48 h clear of both long runs (the PT's Dec 15 rule)."},
      {date:"2027-04-08", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:5},
      {date:"2027-04-10", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-04-11", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — last 2 mi at goal marathon pace, no faster. The distance is falling, so pace can come back in", dist:12},
      // Week 12 (Apr 12-18) — Taper.
      {date:"2027-04-12", day:"Mon", type:"Strength", desc:"Strength, legs — bodyweight only, no added load", dist:0},
      {date:"2027-04-13", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 3 mi at goal marathon pace + 1 mi CD", dist:5, useGoal:true},
      {date:"2027-04-14", day:"Wed", type:"Strength", desc:"Strength, coordination — balance work only, no hops", dist:0},
      {date:"2027-04-15", day:"Thu", type:"Easy", desc:"Easy run — at or under the Zone 2 ceiling, 170 BPM playlist. Club run substitutes, and counts as easy only if it stays under the ceiling. Arms: small, relaxed elbow jabs back, even on both sides.", dist:4},
      {date:"2027-04-17", day:"Sat", type:"Easy", desc:"Easy run, short — optional. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-04-18", day:"Sun", type:"Long", desc:"Foam roll + dynamic warm-up first. Long run, easy — the last one. Comfortable, nothing to prove", dist:8},
      // Week 13 (Apr 19-25) — Race week.
      {date:"2027-04-19", day:"Mon", type:"Strength", desc:"Strength — the last session: the Monday leg routine at bodyweight only, no hops", dist:0},
      {date:"2027-04-20", day:"Tue", type:"Tempo", desc:"Foam roll + dynamic warm-up first. 1 mi WU + 2 mi at goal marathon pace + 1 mi CD — a reminder of the pace, not a workout", dist:4, useGoal:true},
      {date:"2027-04-22", day:"Thu", type:"Easy", desc:"Shakeout — 3 mi easy + 4×20 s strides. Test race-morning breakfast and the race gel one last time. Arms: small, relaxed elbow jabs back, even on both sides.", dist:3},
      {date:"2027-04-23", day:"Fri", type:"Rest", desc:"Rest — travel to Eugene, expo opens. Carb-forward meals across the day", dist:0},
      {date:"2027-04-24", day:"Sat", type:"Easy", desc:"Shakeout in Eugene, optional — 2 mi very easy. Main carb day, early night. Arms: small, relaxed elbow jabs back, even on both sides.", dist:2},
      {date:"2027-04-25", day:"Sun", type:"Race", desc:"🏁 EUGENE MARATHON — 7am start, finish on the track at Hayward Field. Foam roll in warmup, cue on, race fuelling as rehearsed, first 10 miles slower than you want", dist:26.2, useGoal:true},
    ],
  },
];
