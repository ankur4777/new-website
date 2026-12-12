import test from "node:test";
import assert from "node:assert/strict";
import { raceFrame } from "../components/studio/race-animation.ts";

test("the athlete walks and waves, then jogs back and takes a seated break", () => {
  const hello = raceFrame(6, .5);
  assert.equal(hello.wave, 1);
  assert.ok(hello.walking);
  assert.ok(hello.position < raceFrame(7,.5).position);
  assert.equal(raceFrame(23,.5).position, 1);
  const tired = raceFrame(34,.5);
  assert.equal(tired.rest, 1);
  assert.equal(tired.position, raceFrame(35,.5).position);
  assert.equal(raceFrame(42,.5).position, 0);
});

test("the climb stays at the measured menu edge and returns to the ground", () => {
  for (const edge of [.18,.32,.6,.88]) {
    const start = 42 + 21*edge;
    assert.equal(raceFrame(start,edge).height, 0);
    const top = raceFrame(start+2.5, edge);
    assert.equal(top.height,1);
    assert.ok(Math.abs(top.position - edge) < 1e-8);
    assert.ok(raceFrame(start+5,edge).height < 1e-8);
  }
});

test("each trip has one routine with no jumps or sprinting between stops", () => {
  const routines = new Set();
  let previous = raceFrame(0,.35);
  for (let i=1; i<=180*30; i++) {
    const frame = raceFrame(i/30,.35);
    routines.add(frame.action);
    assert.ok(frame.position >= 0 && frame.position <= 1);
    assert.ok(Math.abs(frame.position - previous.position) <= 1/420 + 1e-8);
    assert.ok([frame.wave,frame.rest,frame.climb,frame.exercise].filter(x => x > 0).length <= 1);
    previous = frame;
  }
  assert.deepEqual([...routines], ["wave","rest","climb","jog","push-ups","walk","handstand"]);
});
