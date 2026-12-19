// The study plan's scheduling, checked without a browser: every pace, days off, a half-done lesson, a missed day, the goal,
// a plan changed on a day already studied, and a few hundred random states. The code under test is cut out of app.js.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..'), src = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i + 1); if (i < 0 || j < 0) throw new Error('marker not found in app.js: ' + (i < 0 ? a : b)); return src.slice(i, j); };
const INDEX = JSON.parse(fs.readFileSync(path.join(R, 'data/index.json'), 'utf8'));
const code = 'let S = null; const today = () => env.today, save = () => { env.saves++; };\n'
  + ['const pad = ', 'function addDays('].map(a => cut(a, '\n')).join('\n') + '\n'
  + cut('const STEPS = ', 'const starRow') + cut('/* ========== study plan', '/* ---------- the plan in words')
  + '\nreturn { planOf, planDay, planSched, planTick, planSave, planDraft, planRebase, planJump, planDrift, planOpen, restDay, stepsOf, shareLeft, shareMin, shareSteps, dowOf, daysBetween, addDays, ALL_STEPS, PLAN_MIN, set: s => { S = s; }, get: () => S };';
const env = { today: '2027-01-04', saves: 0 };   // a Monday
const E = new Function('INDEX', 'env', code)(INDEX, env);
let fails = 0;
const check = (name, ok, detail) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok || detail == null ? '' : '  ' + detail)); };
const fresh = (o = {}) => { const s = Object.assign({ stage: 1, done: {}, prog: {}, mins: {}, words: {} }, o); E.set(s); return s; };
const N = INDEX.stages.length, keysOf = id => E.stepsOf(INDEX.stages[id - 1]).map(s => s[0]);
const doSteps = (s, it) => it.forEach(([id, ks]) => { s.prog[id] = [...new Set([...(s.prog[id] || []), ...ks])]; });
const finishDone = s => { for (const m of INDEX.stages) if (!s.done[m.id] && m.id === s.stage && keysOf(m.id).every(k => (s.prog[m.id] || []).includes(k))) { s.done[m.id] = { date: env.today }; s.stage = m.id + 1; } };
const flat = it => it.flatMap(([id, ks]) => ks.map(k => id + ':' + k));
const names = it => it.map(([id, ks]) => id + ':' + ks.join(',')).join(' | ');

check('the test clock starts on a Monday', E.dowOf(env.today) === 0, String(E.dowOf(env.today)));
check('every lesson of the index names its steps', INDEX.stages.every(m => m.p != null && E.stepsOf(m).length === m.n && E.stepsOf(m).reduce((a, s) => a + s[3], 0) === m.min));

/* ---------- the plan every learner starts with: every day, 60 minutes, the whole course ---------- */
{
  const s = fresh(), sc = E.planSched();
  check('default plan: one lesson a day', sc.p.auto === 1 && sc.p.min === 60 && names(sc.day.it) === '1:' + keysOf(1).join(',') && sc.days.length === N - 1 && sc.days.every((d, i) => d.it.length === 1 && d.it[0][0] === i + 2 && d.it[0][1].length === INDEX.stages[i + 1].n), names(sc.day.it) + ' / ' + sc.days.length);
  check('default plan: the finish date is one day per lesson away', sc.eta === E.addDays(env.today, N - 1) && sc.by[N][1] === sc.eta && sc.by[2][0] === E.addDays(env.today, 1), sc.eta);
  check('default plan: no date is promised, so nothing is late', E.planDrift(sc) === null);
}

/* ---------- every pace: each step falls on exactly one day, and no day is far from the minutes asked for ---------- */
const expectDays = { 20: N * 3, 30: N * 2, 45: Math.ceil(N * 60 / 45), 60: N, 90: Math.ceil(N * 60 / 90) };
for (const min of E.PLAN_MIN) {
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], min, N); const sc = E.planSched(), all = [sc.day, ...sc.days];
  const got = all.flatMap(d => flat(d.it)), want = INDEX.stages.flatMap(m => keysOf(m.id).map(k => m.id + ':' + k));
  const mins = all.slice(0, -1).map(d => E.shareMin(d.it)), lo = Math.min(...mins), hi = Math.max(...mins);   // the last day holds what is left
  check(`${min} minutes a day: every step once, in order`, got.join() === want.join(), got.length + ' of ' + want.length);
  check(`${min} minutes a day: ${expectDays[min]} study days`, all.length === expectDays[min], String(all.length));
  check(`${min} minutes a day: each day but the last holds between ${lo} and ${hi} minutes`, lo >= min * .8 && hi <= min * 1.25, `${lo}..${hi}`);
  check(`${min} minutes a day: the plan remembers its finish date and is on time`, sc.p.eta === sc.eta && E.planDrift(sc) === 0 && !sc.p.auto);
}
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N); let sc = E.planSched();
  check('30 minutes: a lesson is cut after the phrases', names(sc.day.it) === '1:words,video,phrases' && names(sc.days[0].it) === '1:grammar,drill,shadow,talk,speak,srs', names(sc.day.it) + ' / ' + names(sc.days[0].it));
  fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 20, N); sc = E.planSched();
  check('20 minutes: a lesson takes three days', names(sc.day.it) === '1:words,video' && names(sc.days[0].it) === '1:phrases,grammar,drill' && names(sc.days[1].it) === '1:shadow,talk,speak,srs', [sc.day, sc.days[0], sc.days[1]].map(d => names(d.it)).join(' / '));
  fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 90, N); sc = E.planSched();
  check('90 minutes: three lessons in two days', names(sc.day.it) === '1:' + keysOf(1).join(',') + ' | 2:words,video,phrases' && names(sc.days[0].it) === '2:grammar,drill,shadow,talk,speak,srs | 3:' + keysOf(3).join(','), names(sc.day.it) + ' / ' + names(sc.days[0].it));
  fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 45, N); sc = E.planSched();
  check('45 minutes: three lessons in four days', sc.days[2].it[sc.days[2].it.length - 1][0] === 3 && sc.days[3].it[0][0] === 4 && sc.days[3].it[0][1][0] === 'words', [sc.day, ...sc.days.slice(0, 4)].map(d => names(d.it)).join(' / '));
  fresh({ stage: 20 }); E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N); sc = E.planSched();
  check('30 minutes: a checkpoint lesson keeps its test for the second day', keysOf(20).includes('test') && names(sc.day.it) === '20:words,video,phrases,grammar' && names(sc.days[0].it) === '20:drill,shadow,talk,speak,srs,test', names(sc.day.it) + ' / ' + names(sc.days[0].it));
}

/* ---------- days off ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 0, 0], 60, N); const sc = E.planSched();
  check('Monday to Friday: no lesson on a weekend', sc.days.every(d => E.dowOf(d.d) < 5) && sc.days.length === N - 1);
  check('Monday to Friday: five lessons a week', sc.days[3].d === E.addDays(env.today, 4) && sc.days[4].d === E.addDays(env.today, 7) && sc.eta === E.addDays(env.today, 7 * (N / 5 - 1) + 4), sc.eta);
  env.today = '2027-01-09';   // the Saturday of that week
  const sat = E.planSched();
  check('a rest day has no share, and the plan goes on from the next study day', sat.day.rest === 1 && !sat.day.it.length && sat.days[0].d === '2027-01-11' && names(sat.days[0].it) === '1:' + keysOf(1).join(','), JSON.stringify(sat.day) + ' ' + sat.days[0].d);
  check('rest days of the plan are known by date', E.restDay('2027-01-09') && E.restDay('2027-01-10') && !E.restDay('2027-01-11') && !E.restDay('2027-01-02'));
  env.today = '2027-01-04';
  check('only Wednesdays: one lesson a week', (() => { fresh(); E.planSave([0, 0, 1, 0, 0, 0, 0], 60, N); const x = E.planSched(); return x.day.rest === 1 && x.days[0].d === '2027-01-06' && x.days[1].d === '2027-01-13'; })());
}

/* ---------- a lesson left half-way ---------- */
{
  let s = fresh({ prog: { 1: ['words', 'video', 'phrases', 'grammar'] } }), sc = E.planSched();
  check('a half-done lesson is finished first, then whole lessons again', names(sc.day.it) === '1:drill,shadow,talk,speak,srs' && names(sc.days[0].it) === '2:' + keysOf(2).join(',') && sc.days.length === N - 1, names(sc.day.it));
  s = fresh({ prog: { 1: keysOf(1).filter(k => k !== 'srs') } }); sc = E.planSched();
  check('the last few minutes of a lesson go with the next lesson', names(sc.day.it) === '1:srs | 2:' + keysOf(2).join(',') && sc.days.length === N - 2, names(sc.day.it));
  s = fresh({ prog: { 1: ['video'] } }); sc = E.planSched();
  check('a step done out of order is not asked for again', names(sc.day.it) === '1:' + keysOf(1).filter(k => k !== 'video').join(','), names(sc.day.it));
}

/* ---------- the day's share stays put while it is ticked off; the day is marked once ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N);
  const day = E.planDay(), before = names(day.it);
  check('nothing is marked before a step is done', E.planTick() === false && !s.plan.hit[env.today]);
  doSteps(s, [[1, ['words', 'video']]]);
  check('the share is the same list after two steps', E.planDay() === day && names(E.planDay().it) === before && E.shareLeft(day.it) === 1 && E.planTick() === false);
  doSteps(s, [[1, ['phrases']]]);
  check('the day is marked when the share is complete, once', E.planTick() === true && s.plan.hit[env.today] === 1 && E.planTick() === false);
  doSteps(s, [[1, ['grammar', 'drill']]]);
  const sc = E.planSched();
  check('steps done beyond the share shorten the days ahead, not today', names(sc.day.it) === before && names(sc.days[0].it) === '1:shadow,talk,speak,srs', names(sc.days[0].it));
  check('doing more than the share brings the finish date forward or keeps it', E.planDrift(sc) <= 0, String(E.planDrift(sc)));
}

/* ---------- a missed day moves the finish date; nothing is piled up ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 60, N); const first = E.planSched();
  env.today = '2027-01-05';
  const next = E.planSched();
  check('a missed day: the same lesson waits, one lesson a day as before', names(next.day.it) === names(first.day.it) && E.shareMin(next.day.it) === 60 && next.days.length === first.days.length);
  check('a missed day: the finish date is one day later', next.eta === E.addDays(first.eta, 1) && E.planDrift(next) === 1, next.eta + ' ' + E.planDrift(next));
  E.planRebase();
  check('the promised date can be moved to the new one', E.planDrift(E.planSched()) === 0 && s.plan.eta === next.eta);
  env.today = '2027-01-04';
}

/* ---------- a goal short of the whole course ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 60, 20); const sc = E.planSched();
  check('goal at lesson 20: nothing after it is planned', sc.days.length === 19 && sc.by[20][1] === sc.eta && !sc.by[21] && s.plan.goal === 20, sc.days.length + ' ' + sc.eta);
  for (let id = 1; id <= 20; id++) { s.done[id] = { date: env.today }; } s.stage = 21;
  const end = E.planSched();
  check('goal reached: no share, no finish date', !end.open.length && end.eta === null && E.planDrift(end) === null);
  fresh(); E.planSave([1, 1, 1, 1, 1, 1, 1], 60, N);
  check('the whole course is stored as goal 0', E.get().plan.goal === 0);
}

/* ---------- changing the plan on a day already studied ---------- */
{
  let s = fresh(); const sc0 = E.planSched(); doSteps(s, sc0.day.it); finishDone(s); E.planTick();
  check('today counts as done on the default plan', s.plan.hit[env.today] === 1 && s.stage === 2);
  E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N); const sc = E.planSched();
  check('a plan set after today\'s share starts on the next study day', !sc.day.it.length && !sc.day.rest && sc.days[0].d === E.addDays(env.today, 1) && names(sc.days[0].it) === '2:words,video,phrases' && s.plan.hit[env.today] === 1, JSON.stringify(sc.day));
  s = fresh({ mins: { [env.today]: 3 } }); E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N);
  check('a plan set before studying starts today', names(E.planSched().day.it) === '1:words,video,phrases');
  s = fresh({ mins: { [env.today]: 40 } }); E.planSave([1, 1, 1, 1, 1, 1, 1], 30, N);
  check('a plan set after enough minutes starts on the next study day', !E.planSched().day.it.length);
}

/* ---------- the learner jumps to another lesson ---------- */
{
  const s = fresh(); const a = E.planSched();
  s.stage = 41;
  const b = E.planSched();
  check('after a jump to lesson 41 the share is lesson 41', names(a.day.it).startsWith('1:') && names(b.day.it) === '41:' + keysOf(41).join(',') && b.days.length === N - 41, names(b.day.it));
  s.stage = 21; const c = E.planSched();
  check('after a jump back the share is that lesson', names(c.day.it) === '21:' + keysOf(21).join(','), names(c.day.it));
  for (let id = 21; id <= 30; id++) s.done[id] = { date: env.today };
  const d = E.planSched();
  check('lessons already finished are not planned again', names(d.day.it).startsWith('21:') && !E.shareLeft(d.day.it) && names(d.days[0].it) === '31:' + keysOf(31).join(','), names(d.days[0].it));
}

/* ---------- a jump by hand with a plan of one's own: neither ahead nor behind, counted from the new lesson ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 0, 0], 45, 20);
  s.stage = 62; E.planJump(); const b = E.planSched();
  check('a jump past the goal moves the goal to the end of that level', s.plan.goal === 80 && s.plan.g0 === 61 * 60 && names(b.day.it).startsWith('62:') && b.by[80] && !b.by[81], s.plan.goal + ' ' + s.plan.g0 + ' ' + names(b.day.it));
  check('after a jump nothing is early or late, and the first day is a full one', E.planDrift(b) === 0 && E.shareMin(b.day.it) >= 45 * .7 && E.shareMin(b.day.it) <= 45 * 1.3, E.planDrift(b) + ' ' + E.shareMin(b.day.it));
  s.stage = 3; E.planJump(); const c = E.planSched();
  check('a jump back keeps the goal and promises the new date', s.plan.goal === 80 && E.planDrift(c) === 0 && names(c.day.it).startsWith('3:') && c.eta > b.eta, s.plan.goal + ' ' + c.eta + ' ' + b.eta);
  s.stage = 195; E.planJump();
  check('a jump into the last level makes the whole course the goal', s.plan.goal === 0 && E.planSched().by[N] != null, String(s.plan.goal));
  const s2 = fresh({ stage: 50 }); E.planSave([1, 1, 1, 1, 1, 1, 1], 60, N); doSteps(s2, E.planSched().day.it); E.planTick(); finishDone(s2);
  s2.stage = 21; E.planJump(); const e = E.planSched(), all = [e.day, ...e.days].flatMap(d => flat(d.it)).filter(x => !x.startsWith('50:'));
  const want = INDEX.stages.filter(m => m.id >= 21 && m.id !== 50).flatMap(m => keysOf(m.id).map(k => m.id + ':' + k));
  check('a share done before a jump stays done, and no lesson from the new place is left out', s2.plan.hit[env.today] === 1 && !E.shareLeft(e.day.it) && names(e.days[0].it).startsWith('21:') && all.join() === want.join() && E.planDrift(e) === 0, names(e.days[0].it) + ' ' + all.length + ' of ' + want.length);
  const s3 = fresh(); const auto = E.planSched(); s3.stage = 41; E.planJump();
  check('the plan every learner starts with needs no jump: it follows by itself', s3.plan.auto === 1 && auto.p.auto === 1 && names(E.planSched().day.it).startsWith('41:'));
}

/* ---------- the pattern of days is remembered by date, so an old rest day stays a rest day ---------- */
{
  const s = fresh(); E.planSave([1, 1, 1, 1, 1, 0, 0], 60, N);
  env.today = '2027-01-18'; E.planSave([1, 1, 1, 1, 1, 1, 1], 60, N);
  check('rest days before the plan was changed are still rest days', E.restDay('2027-01-09') && E.restDay('2027-01-16') && !E.restDay('2027-01-23') && s !== null && E.get().plan.pat.length === 2, JSON.stringify(E.get().plan.pat));
  env.today = '2027-01-04';
}

/* ---------- random states: every open step once, no lesson on a rest day, no day far over the minutes asked for ---------- */
{
  let seed = 20261219; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  let bad = [], runs = 0;
  for (let n = 0; n < 400; n++) {
    const stage = 1 + Math.floor(rnd() * N), s = fresh({ stage }), ks = keysOf(stage);
    s.prog[stage] = ks.filter(() => rnd() < .4);
    if (s.prog[stage].length === ks.length) s.prog[stage].pop();
    const days = Array.from({ length: 7 }, () => rnd() < .7 ? 1 : 0); if (!days.some(Boolean)) days[Math.floor(rnd() * 7)] = 1;
    const min = E.PLAN_MIN[Math.floor(rnd() * 5)], goal = Math.min(N, stage + Math.floor(rnd() * 60));
    env.today = E.addDays('2027-01-04', Math.floor(rnd() * 14));
    E.planSave(days, min, goal); const sc = E.planSched(), all = [sc.day, ...sc.days]; runs++;
    const got = all.flatMap(d => flat(d.it)), want = INDEX.stages.filter(m => m.id >= stage && m.id <= goal).flatMap(m => keysOf(m.id).filter(k => !(s.prog[m.id] || []).includes(k)).map(k => m.id + ':' + k));
    const mins = all.map(d => E.shareMin(d.it));
    const why = got.join() !== want.join() ? 'steps' : all.some(d => d.it.length && !days[E.dowOf(d.d)]) ? 'rest day' : sc.days.some((d, i) => i && d.d <= sc.days[i - 1].d) ? 'order' : mins.some(m => m > min * 1.5) ? 'too long ' + Math.max(...mins)
      : sc.days.slice(0, -1).some(d => E.shareMin(d.it) < min * .3) ? 'too short' : sc.eta !== (sc.days.length ? sc.days[sc.days.length - 1].d : sc.day.d) ? 'eta' : '';
    if (why) bad.push(`${why}: stage ${stage} prog ${s.prog[stage].join(',')} days ${days.join('')} min ${min} goal ${goal} ${env.today}`);
  }
  env.today = '2027-01-04';
  check(`${runs} random states are laid out without a fault`, !bad.length, bad.slice(0, 3).join(' ; '));
}
console.log(fails ? `${fails} FAILED` : 'all plan checks passed');
process.exit(fails ? 1 : 0);
