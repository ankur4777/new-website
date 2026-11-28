import test from "node:test";
import assert from "node:assert/strict";
import {
  createDrive,
  advanceDrive,
  activateTurbo,
  steerDrive,
  driveScore,
  DRIVE_SECONDS,
  PLAYER_DEPTH,
} from "../lib/drive-game.ts";

function playing() {
  const r = createDrive("cruise", 42);
  r.phase = "playing";
  r.spawnIn = 100;
  return r;
}
function item(lane = 1, kind = "traffic") {
  return {
    id: 1,
    lane,
    depth: PLAYER_DEPTH - 0.001,
    kind,
    color: 0,
    checked: false,
  };
}

test("steering stays within the three lanes and is disabled while paused", () => {
  const r = playing();
  for (let i = 0; i < 10; i++) steerDrive(r, -1);
  assert.equal(r.targetLane, 0);
  advanceDrive(r, 0.3);
  assert.equal(r.lane, 0);
  for (let i = 0; i < 10; i++) steerDrive(r, 1);
  assert.equal(r.targetLane, 2);
  r.phase = "paused";
  const snapshot = structuredClone(r);
  steerDrive(r, -1);
  advanceDrive(r, 10);
  assert.deepEqual(r, snapshot);
});
test("a pickup is scored once and three bolts charge turbo", () => {
  const r = playing();
  for (let i = 0; i < 3; i++) {
    r.items = [item(1, "bolt")];
    advanceDrive(r, 0.03);
  }
  assert.equal(r.bolts, 3);
  assert.equal(r.charge, 3);
  assert.equal(r.points, 300);
  assert.equal(activateTurbo(r), true);
  assert.equal(r.charge, 0);
  assert.equal(activateTurbo(r), false);
  r.items = [item()];
  advanceDrive(r, 0.03);
  assert.equal(r.lives, 3);
  r.items = [item(1, "bolt")];
  advanceDrive(r, 0.03);
  assert.equal(r.points, 500);
});
test("shields cover one hit and collision immunity prevents a double hit", () => {
  const r = playing();
  r.items = [item(1, "shield")];
  advanceDrive(r, 0.03);
  assert.equal(r.shield, true);
  r.items = [item()];
  advanceDrive(r, 0.03);
  assert.equal(r.shield, false);
  assert.equal(r.lives, 3);
  r.items = [item()];
  advanceDrive(r, 0.03);
  assert.equal(r.lives, 3);
  advanceDrive(r, 1.3);
  r.items = [item()];
  advanceDrive(r, 0.03);
  assert.equal(r.lives, 2);
});
test("three separated collisions end the race and stop scoring", () => {
  const r = playing();
  for (let i = 0; i < 3; i++) {
    r.invulnerableFor = 0;
    r.items = [item()];
    advanceDrive(r, 0.03);
  }
  assert.equal(r.phase, "finished");
  assert.equal(r.lives, 0);
  assert.equal(r.endedBy, "traffic");
  const score = driveScore(r);
  advanceDrive(r, 10);
  assert.equal(driveScore(r), score);
});
test("a full run ends at 45 seconds without overshooting", () => {
  const r = playing();
  advanceDrive(r, 100);
  assert.equal(r.elapsed, DRIVE_SECONDS);
  assert.equal(r.phase, "finished");
  assert.equal(r.endedBy, "time");
});
test("every seeded wave keeps a safe lane and avoids a pickup in traffic", () => {
  for (let seed = 0; seed < 60; seed++) {
    const r = createDrive("rush", seed);
    r.elapsed = 20;
    r.phase = "playing";
    for (let wave = 0; wave < 30; wave++) {
      r.items = [];
      r.spawnIn = 0;
      r.invulnerableFor = 100;
      advanceDrive(r, 0.01);
      const cars = r.items.filter((i) => i.kind === "traffic");
      const pickup = r.items.find((i) => i.kind !== "traffic");
      assert(cars.length < 3);
      assert(!cars.some((car) => car.lane === pickup.lane));
    }
  }
});
test("substeps preserve collisions across different update rates", () => {
  const a = playing(),
    b = playing();
  a.items = [item()];
  b.items = [item()];
  advanceDrive(a, 0.2);
  for (let i = 0; i < 24; i++) advanceDrive(b, 1 / 120);
  assert.equal(a.lives, b.lives);
  assert.equal(driveScore(a), driveScore(b));
  assert(Math.abs(a.elapsed - b.elapsed) < 1e-9);
});
test("invalid time values do not corrupt a round", () => {
  const r = playing(),
    snapshot = structuredClone(r);
  for (const dt of [NaN, Infinity, -1, 0]) advanceDrive(r, dt);
  assert.deepEqual(r, snapshot);
});
