// Coordinates use a 96 × 52 sprite, with the ground at y=49.
// Each crossing has one routine. Stops extend the trip without speeding up the walk.
const tau = 2 * Math.PI;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (1 - Math.cos(Math.PI * clamp(n))) / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const trips = [
  { action: "wave", travel: 23, stop: 0, at: .21 },
  { action: "rest", travel: 14, stop: 5, at: .62 },
  { action: "climb", travel: 21, stop: 5, at: 0 },
  { action: "jog", travel: 14, stop: 0, at: 0 },
  { action: "push-ups", travel: 18, stop: 4, at: .42 },
  { action: "walk", travel: 23, stop: 0, at: 0 },
  { action: "handstand", travel: 18, stop: 4, at: .67 },
  { action: "jog", travel: 15, stop: 0, at: 0 },
] as const;
const duration = trips.reduce((total, trip) => total + trip.travel + trip.stop, 0);

export function raceFrame(time: number, menuAnchor: number) {
  let t = time % duration, index = 0;
  while (t >= trips[index].travel + trips[index].stop) {
    t -= trips[index].travel + trips[index].stop;
    index++;
  }
  const { action, travel, stop, at } = trips[index];
  const direction = index % 2 ? -1 : 1;
  const target = action === "climb" ? menuAnchor : at;
  const local = t - travel * target;
  const progress = (t - Math.max(0, Math.min(local, stop))) / travel;
  const hold = ease(local / .55) * ease((stop - local) / .55);
  const climb = action === "climb" ? hold : 0;
  const walking = action === "wave" || action === "walk" || action === "climb";
  return {
    time, local, action, direction, walking,
    position: direction === 1 ? progress : 1 - progress,
    wave: action === "wave" ? ease(local / .4) * ease((3.3 - local) / .4) : 0,
    rest: action === "rest" ? hold : 0,
    climb,
    height: climb * ease((local - .45) / 1.75) * ease((stop - local - .45) / 1.6),
    exercise: action === "push-ups" || action === "handstand" ? hold : 0,
  };
}

type Frame = ReturnType<typeof raceFrame>;
type Ctx = CanvasRenderingContext2D;
type Point = [number, number];
const ink = "#241735", skin = "#ffbb83", mint = "#61f2cb", plum = "#9364ef";
function start(c: Ctx) {
  c.setTransform(3, 0, 0, 3, 0, 0);
  c.clearRect(0, 0, 96, 52);
  c.translate(48, 0);
  c.lineCap = c.lineJoin = "round";
}
function oval(c: Ctx, color: string, x: number, y: number, rx: number, ry = rx) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, tau);
  c.fill();
}
function line(c: Ctx, color: string, width: number, ...points: Point[]) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (const [x,y] of points) c.lineTo(x,y);
  c.stroke();
}
function face(c: Ctx, t: number, happy: boolean, inverted: boolean) {
  // The bandanna trails behind the head, even as the runner leans in.
  const wave = Math.sin(t * 16) * 1.5;
  line(c, "#eb5447", 2.7, [-6,-3], [-13,-5], [-17,-3 + wave]);
  line(c, "#ff9254", 2.2, [-7,-3], [-13,1 + wave]);
  oval(c, "#563677", -1,-2,10.3,9.4);
  oval(c, "#8154ae", -6,-7,4.2);
  oval(c, "#bc91ff", -2,-9,4.4,3.3);
  oval(c, "#996bd5", 4,-8,4.7,3.5);
  oval(c, skin, 1,0,8.4,7.8);
  oval(c, skin, -7,1,2.4);
  line(c, "#ff673f", 3.6, [-9,-4], [-1,-5], [8,-5]);
  line(c, "#ffdb77", 1, [-8,-5], [6,-6]);
  oval(c, "#ff816d", -3,3,1.8,1);
  oval(c, "#ff816d", 8,2.5,1,.8);
  for (const x of [0,6]) {
    if (happy || t % 3.2 < .1) line(c, ink, 1.35, [x-1,.5],[x,-.5],[x+1,.5]);
    else {
      oval(c, ink, x,.2,1.15,1.85);
      oval(c,"white",x+.3,-.6,.42);
    }
  }
  if (inverted) oval(c,ink,3,4,1.3,1.5);
  else line(c, ink, 1.15, [1.7,3.5],[3,4.5],[4.6,3.3]);
}

export function drawRunner(c: Ctx, f: Frame, sinceTap: number) {
  start(c);
  const flip = clamp(sinceTap / 1.2);
  const tuck = Math.sin(Math.PI * flip);
  const normal = 1 - tuck;
  const push = f.action === "push-ups" ? f.exercise * normal : 0;
  const stand = f.exercise * normal - push;
  const rest = f.rest * normal, climb = f.climb * normal;
  const stride = f.time * tau * (f.walking ? .86 : 1.42);
  const bounce = Math.abs(Math.sin(stride));
  const rep = (1 - Math.cos((f.local - .55) * tau / 1.45)) / 2;
  const moving = normal - push - stand - rest - climb;
  const step = f.walking ? .57 : 1;
  const y = 33 - bounce * moving * step * 2 + push * (2 + rep * 6)
    - 12 * stand - 7 * tuck + 10 * rest;
  const angle = .21 * moving * step + push * (1.23 + .25 * rep) + stand * Math.PI
    + rest * (.22 + .075 * Math.sin(f.time * 4)) - climb * .15;
  const shoulder: Point = [10 * Math.sin(angle), -10 * Math.cos(angle)];
  if (climb < .2) oval(c, "#09071999", 0, 48, 15 - 6 * tuck, 2);
  if (rest > .65) {
    c.fillStyle = "#d3c4ff";
    c.font = "bold 18px sans-serif";
    c.fillText("z", 17, 21 - rep * 4);
    c.font = "bold 22px sans-serif";
    c.fillText("Z", 29, 16 - rep * 3);
  }
  c.translate(0,y);
  // Pull the whole pose in around the hips to clear both edges mid-flip.
  const size = 1 - .22 * tuck;
  c.scale(size, size);
  c.rotate(-tau * ease(flip));
  // Joint locations are relative to the hip. The palms and toes use the
  // ground height during push-ups so they stay planted as the elbows flex.
  function limb(side: number) {
    const swing = Math.sin(stride) * side * step;
    const lift = Math.max(0,-Math.cos(stride) * side) * step;
    const reach = Math.sin(f.local * 7) * side;
    const wave = side === 1 ? f.wave : 0;
    const joint = (base: number, press: number, balance: number, sit: number, grip: number, curl: number) =>
      base * moving + press * push + balance * stand + sit * rest + grip * climb + curl * tuck;
    const knee: Point = [
      joint(3 + swing*6,-8,side*(3+rep*4),7+side*2,6+reach*3,7),
      joint(6 - 4*Math.max(swing,0), (47-y)*.5,-7,-4+side*3,4-reach*4,-2),
    ];
    const ankle: Point = [
      joint(swing*10 - lift*6,-15,side*(4+rep*8),13+side*3,5+reach*3,-1),
      joint(14 - 6*lift - 3*bounce*step,47-y,-15+rep*4,4,10-reach*4,4),
    ];
    const elbow: Point = [
      joint(mix(2-7*swing,13,wave),4+2*side,side*11,side*6,5+reach*3,8),
      joint(mix(-4,-12,wave),-1 + (47-y)*.35,17,-4,-10+reach*4,-5),
    ];
    const hand: Point = [
      joint(mix(5-8*swing,16+4*Math.sin(f.time*12),wave),10+3*side,side*13,side*9,10,6),
      joint(mix(-7-swing*5,-21,wave),48-y,27,side > 0 ? -4 : 3,-12+reach*6,0),
    ];
    const far = side < 0;
    line(c,far ? "#6943b1" : plum,5.7,[side*1.4,0],knee,ankle);
    const toe: Point = [ankle[0]+3.6,ankle[1]+1-2*stand];
    line(c,far ? "#d9d1ff" : "#fff",4.3,ankle,toe);
    line(c,"#ff784b",1.5,[ankle[0]-1,ankle[1]+1.7],[toe[0]+1,toe[1]+1]);
    const start: Point = [shoulder[0]+side*(2.8+stand),shoulder[1]];
    line(c,far ? "#e58358" : skin,3.7,start,elbow,hand);
    line(c,far ? "#318d91" : mint,5,start,[mix(start[0],elbow[0],.43),mix(start[1],elbow[1],.43)]);
    oval(c,far ? "#ffd6ba" : "#fff2da",...hand,2.4);
  }
  limb(-1);
  line(c,"#3c2591",9,[0,0], [shoulder[0]*.4,shoulder[1]*.4]);
  line(c,mint,9.3,[shoulder[0]*.33,shoulder[1]*.33],shoulder);
  limb(1);
  c.rotate(angle);
  c.translate(0,-17 + 1.8*stand + 2*tuck);
  c.rotate(-.2 * moving * step - .48 * push + rest * .2);
  face(c,f.time,f.wave > .2 || rest > .4,tuck > .3 || stand > .6 || rest > .5);
}
