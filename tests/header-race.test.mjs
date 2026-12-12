import test from "node:test";
import assert from "node:assert/strict";
import { raceFrame } from "../components/studio/race-animation.ts";

test("race turns at both flags without teleporting either character", () => {
  for (const time of [10,20]) {
    const before = raceFrame(time - .001), after = raceFrame(time);
    assert.equal(before.position, after.position);
    assert.equal(before.duckPosition, after.duckPosition);
    assert.equal(before.duckOffset, after.duckOffset);
    assert.equal(before.direction, -after.direction);
    assert.equal(after.position, time === 10 ? 1 : 0);
  }
});

test("the athlete alternates push-ups and handstands as the duck goes by", () => {
  for (const t of [3,13]) {
    const frame = raceFrame(t);
    assert.equal(frame.workout, t === 3 ? "push-ups" : "handstand");
    assert.equal(frame.exercise, 1);
    assert.equal(frame.position, raceFrame(t+1).position);
    assert.notEqual(frame.duckPosition, raceFrame(t+1).duckPosition);
    assert.equal(raceFrame(t+3).autoFlip > 0, true);
    assert.equal(raceFrame(t+6).celebrate, 1);
  }
});

test("both racers stay inside the lane on small and large screens", () => {
  for (let i=0; i<=1200; i++) {
    const f = raceFrame(i/60);
    for (const width of [320,375,768,1440,2560]) {
      const x = 54 + (width-108)*f.position;
      const duck = 54 + (width-108)*f.duckPosition + f.duckOffset;
      assert.ok(x >= 48 && x <= width-48);
      assert.ok(duck >= 14 && duck <= width-14);
    }
  }
});
