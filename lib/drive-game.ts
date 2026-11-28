export const DRIVE_SECONDS = 45;
export const PLAYER_DEPTH = 0.86;
export type DrivePhase = "ready" | "playing" | "paused" | "finished";
export type DriveMode = "cruise" | "rush";
export type RoadItem = {
  id: number;
  lane: number;
  depth: number;
  kind: "traffic" | "bolt" | "shield";
  color: number;
  checked: boolean;
};
export type DriveRound = {
  phase: DrivePhase;
  mode: DriveMode;
  elapsed: number;
  distance: number;
  points: number;
  lane: number;
  targetLane: number;
  lives: number;
  charge: number;
  turboFor: number;
  shield: boolean;
  invulnerableFor: number;
  bolts: number;
  nearMisses: number;
  hits: number;
  spawnIn: number;
  wave: number;
  nextId: number;
  seed: number;
  items: RoadItem[];
  feedback: string;
  feedbackFor: number;
  endedBy: "time" | "traffic" | null;
};

export function createDrive(
  mode: DriveMode = "cruise",
  seed = 12345,
): DriveRound {
  return {
    phase: "ready",
    mode,
    elapsed: 0,
    distance: 0,
    points: 0,
    lane: 1,
    targetLane: 1,
    lives: 3,
    charge: 0,
    turboFor: 0,
    shield: false,
    invulnerableFor: 0,
    bolts: 0,
    nearMisses: 0,
    hits: 0,
    spawnIn: 0.65,
    wave: 0,
    nextId: 0,
    seed: seed >>> 0,
    items: [],
    feedback: "",
    feedbackFor: 0,
    endedBy: null,
  };
}

export function driveScore(round: DriveRound) {
  return Math.floor(round.distance * 12) + round.points;
}

export function steerDrive(round: DriveRound, direction: number) {
  if (round.phase !== "playing" || !Number.isFinite(direction)) return;
  round.targetLane = Math.max(
    0,
    Math.min(2, round.targetLane + Math.sign(direction)),
  );
}

export function activateTurbo(round: DriveRound) {
  if (round.phase !== "playing" || round.charge < 3 || round.turboFor > 0)
    return false;
  round.charge = 0;
  round.turboFor = 3;
  round.feedback = "TURBO · traffic protection + double pickups";
  round.feedbackFor = 1.6;
  return true;
}

function random(round: DriveRound) {
  round.seed = (Math.imul(round.seed, 1664525) + 1013904223) >>> 0;
  return round.seed / 4294967296;
}

/** Every wave leaves an open lane, marked with a collectible. */
function spawnWave(round: DriveRound) {
  const openLane = Math.floor(random(round) * 3);
  const blocked = [0, 1, 2].filter((lane) => lane !== openLane);
  if (random(round) > 0.5) blocked.reverse();
  const cars = round.elapsed > 10 && round.wave % 3 === 2 ? 2 : 1;
  for (const lane of blocked.slice(0, cars)) {
    round.items.push({
      id: round.nextId++,
      lane,
      depth: 0,
      kind: "traffic",
      color: Math.floor(random(round) * 3),
      checked: false,
    });
  }
  round.items.push({
    id: round.nextId++,
    lane: openLane,
    depth: 0,
    kind: round.wave > 0 && round.wave % 7 === 0 ? "shield" : "bolt",
    color: 0,
    checked: false,
  });
  round.wave++;
}

/** Substeps keep steering and collisions accurate on low and high frame rates. */
export function advanceDrive(round: DriveRound, seconds: number): DrivePhase {
  if (round.phase !== "playing" || !Number.isFinite(seconds) || seconds <= 0) {
    return round.phase;
  }
  let remaining = Math.min(seconds, DRIVE_SECONDS - round.elapsed);
  while (remaining > 1e-9 && round.phase === "playing") {
    const step = Math.min(remaining, 1 / 120);
    advanceStep(round, step);
    remaining -= step;
  }
  return round.phase;
}

function advanceStep(round: DriveRound, dt: number) {
  round.elapsed = Math.min(DRIVE_SECONDS, round.elapsed + dt);
  const move = round.targetLane - round.lane;
  round.lane += Math.sign(move) * Math.min(Math.abs(move), dt * 7);
  round.turboFor = Math.max(0, round.turboFor - dt);
  round.invulnerableFor = Math.max(0, round.invulnerableFor - dt);
  round.feedbackFor = Math.max(0, round.feedbackFor - dt);
  const speed =
    0.32 +
    (round.elapsed / DRIVE_SECONDS) * 0.14 +
    (round.mode === "rush" ? 0.08 : 0) +
    (round.turboFor > 0 ? 0.08 : 0);
  round.distance += speed * dt * 18;
  round.spawnIn -= dt;
  if (round.spawnIn <= 0) {
    spawnWave(round);
    round.spawnIn += Math.max(
      0.72,
      1.25 - round.elapsed * 0.007 - (round.mode === "rush" ? 0.1 : 0),
    );
  }
  for (const item of round.items) {
    item.depth += speed * dt;
    if (item.checked || item.depth < PLAYER_DEPTH) continue;
    item.checked = true;
    const gap = Math.abs(item.lane - round.lane);
    if (item.kind === "traffic") {
      if (gap < 0.46) {
        if (round.turboFor > 0 || round.invulnerableFor > 0) continue;
        if (round.shield) {
          round.shield = false;
          round.feedback = "Shield saved you!";
        } else {
          round.lives--;
          round.hits++;
          round.feedback = "Traffic hit · keep going!";
        }
        round.invulnerableFor = 1.2;
        round.feedbackFor = 1.2;
        if (round.lives <= 0) {
          round.phase = "finished";
          round.endedBy = "traffic";
          break;
        }
      } else if (gap < 1.1) {
        round.nearMisses++;
        round.points += 25;
      }
    } else if (gap < 0.46) {
      round.points += round.turboFor > 0 ? 200 : 100;
      if (item.kind === "shield") {
        round.shield = true;
        round.feedback = "SHIELD · one traffic hit covered";
      } else {
        round.bolts++;
        round.charge = Math.min(3, round.charge + 1);
        round.feedback =
          round.charge === 3
            ? "TURBO READY · press Space or tap Turbo"
            : `+${round.turboFor > 0 ? 200 : 100} · energy collected`;
      }
      round.feedbackFor = 1.2;
    }
  }
  round.items = round.items.filter(
    (item) => item.depth < 1.16 && (item.kind === "traffic" || !item.checked),
  );
  if (round.phase === "playing" && round.elapsed >= DRIVE_SECONDS - 1e-8) {
    round.elapsed = DRIVE_SECONDS;
    round.phase = "finished";
    round.endedBy = "time";
  }
}
