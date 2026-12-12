import test from "node:test";
import assert from "node:assert/strict";
import { planRoute, raceFrame } from "../components/studio/race-animation.ts";

const desktop = planRoute(1366, 87, [460,538,668,766,858].map(left =>
  ({left, right: left + 72, top: 34})), false);
const phone = planRoute(375,75,[
  {left:16,right:166,top:24.5},
  {left:256,right:312,top:15.5},
  {left:325,right:348,top:26},
],true);
const compact = planRoute(320,75,[
  {left:16,right:166,top:24.5},
  {left:270,right:293,top:26},
],true);
const tablet = planRoute(768,76,[
  {left:24,right:176,top:25},
  {left:580,right:690,top:16},
  {left:700,right:723,top:26},
],true);

for (const route of [compact, phone, tablet, desktop]) {
  test(`the climb and all landings line up with visible controls at ${route.width}px`, () => {
    const climb = route.beats.find(b => b.action === "climb");
    const peak = raceFrame(climb.start+climb.seconds/2, route);
    assert.equal(Math.abs(peak.x-route.ropeX), 5);
    assert.ok(peak.up>0 && peak.climb>.9 && peak.rope===1);
    const hops = route.beats.filter(b => b.action === "hop");
    assert.equal(hops.length,route.ledges.length);
    for (const [index, hop] of hops.entries()) {
      const flight = raceFrame(hop.start + .49*hop.seconds, route);
      const landing = raceFrame(hop.start + .92*hop.seconds, route);
      assert.ok(flight.jump>.99 && flight.up > Math.min(hop.from.up, hop.to.up));
      assert.ok(landing.bend > .9);
      assert.equal(landing.x,route.ledges[index].x);
      assert.equal(landing.menuIndex,index);
      assert.ok(landing.dip > 0);
      assert.ok(Math.abs(landing.up + landing.dip - route.ledges[index].up) < 1e-8);
    }
  });

  test(`both characters stay inside the header and return continuously at ${route.width}px`, () => {
    let prev = raceFrame(0, route);
    for (let i=1; i<=route.duration*60+1; i++) {
      const f = raceFrame(i/60, route);
      assert.ok(f.x>=22 && f.x<=route.width-22);
      assert.ok(f.dogX>=13 && f.dogX<=route.width-13);
      assert.ok(f.up>=0 && f.sprite>0 && f.up+f.sprite<=route.height+1);
      assert.ok(Math.abs(f.x-prev.x)<12 && Math.abs(f.dogX-prev.dogX)<12);
      if (f.action==="jog") assert.ok(f.dogX<f.x && f.up===0);
      if (f.moving && route.contact && f.x>route.contact.left && f.x<route.contact.right)
        assert.ok(f.sprite <= route.contact.top);
      prev=f;
    }
  });
}

test("the boy waves, catches his breath and naps with the puppy in the corner", () => {
  const wave = desktop.beats.find(b=>b.action==="wave");
  const rest = desktop.beats.find(b=>b.action==="rest");
  assert.equal(raceFrame(wave.start+1,desktop).wave,1);
  assert.equal(raceFrame(rest.start+.7,desktop).tired,1);
  const asleep = raceFrame(rest.start+3,desktop);
  assert.equal(asleep.rest,1);
  assert.equal(asleep.dogRest,1);
  assert.equal(asleep.up,0);
  assert.equal(asleep.x,desktop.width-22);
  assert.equal(asleep.direction,-asleep.dogDirection);
});
test("the quieter workout alternates between push-ups and handstands on separate trips", () => {
  const gym = desktop.beats.find(b=>b.action==="push-ups");
  assert.equal(raceFrame(gym.start+2,desktop).action,"push-ups");
  assert.equal(raceFrame(desktop.duration+gym.start+2,desktop).action,"handstand");
});
test("the Work link dips under the boy, springs back and launches a somersault", () => {
  const beat = desktop.beats.find(b=>b.action==="bounce");
  const pose = p => raceFrame(beat.start + beat.seconds * p,desktop);
  assert.equal(pose(.08).menuIndex,2);
  assert.ok(pose(.08).dip > 5);
  assert.ok(pose(.28).dip < 0);
  assert.ok(pose(.49).jump > .99);
  assert.ok(Math.abs(pose(.49).somersault-.5) < .001);
  assert.equal(pose(.49).menuIndex,-1);
  assert.ok(pose(.90).dip > 5);
});
