// Coordinates use a 96 × 52 sprite, with the ground at y=49.
// Each trip alternates the workout while the duck keeps moving.
const tau = 2 * Math.PI;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (1 - Math.cos(Math.PI * clamp(n))) / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lap = 10;

export function raceFrame(time: number) {
  const trip = Math.floor(time / lap);
  const t = time % lap;
  const direction = trip % 2 ? -1 : 1;
  const progress = .34 * Math.min(1, t / 2.35) + .66 * clamp((t - 4.85) / 3.6);
  const duck = clamp(t / 8.95);
  return {
    time, t, direction,
    position: direction === 1 ? progress : 1 - progress,
    duckPosition: direction === 1 ? duck : 1 - duck,
    // Let the duck start ahead on the return trip without crossing the dancer.
    duckOffset: -30,
    workout: trip % 2 ? "handstand" : "push-ups",
    exercise: ease((t - 2.35) / .36) * ease((4.85 - t) / .36),
    celebrate: ease((t - 8.45) / .18) * ease((10 - t) / .18),
    autoFlip: t - 5.7,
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

export function drawDuck(c: Ctx, f: Frame) {
  start(c);
  const step = f.time * 23;
  const hop = Math.abs(Math.sin(step)) * 2.3;
  oval(c,"#0c071966",0,48,10,1.8);
  c.translate(0, 40 - hop);
  for (const side of [-1,1]) {
    const x = side * 4 * Math.sin(step);
    line(c,"#ff843b",2.5,[0,4],[x,7],[x+2,7]);
  }
  c.rotate(.11 * Math.sin(step));
  line(c,"#ffbf18",4,[-4,0],[-9,-3]);
  oval(c,"#ffc52b",-1,0,8,6);
  oval(c,"#ffe56e",4,-6,6,6);
  line(c,"#ff833d",2.8,[9,-5],[12,-5]);
  oval(c,ink,6,-7,1.2,1.5);
  oval(c,"#ff9764",3,-4,1.6,1);
  line(c,"#fff39d",4,[-2,0],[-6,Math.sin(step)*2]);
  line(c,"#ffe56e",1.6,[3,-10],[1,-13]);
}

export function drawRunner(c: Ctx, f: Frame, sinceTap: number) {
  start(c);
  const flipTime = sinceTap < .88 ? sinceTap : f.autoFlip;
  const flip = clamp(flipTime / .88);
  const tuck = Math.sin(Math.PI * flip);
  const training = f.exercise * (1 - ease(tuck * 3));
  const push = f.workout === "push-ups" ? training : 0;
  const stand = training - push;
  const dance = f.celebrate * (1 - tuck);
  const stride = f.time * tau * 2.25;
  const bounce = Math.abs(Math.sin(stride));
  const rep = (1 - Math.cos((f.t - 2.71) * tau / .89)) / 2;
  const running = (1 - training - dance) * (1 - tuck);
  const y = 33 - bounce * (running * 2 + dance * 4) + push * (2 + rep * 6)
    - 12 * stand - 7 * tuck;
  const angle = .23 * running + push * (1.23 + .25 * rep) + stand * Math.PI
    + dance * Math.cos(stride) * .28;
  const shoulder: Point = [10 * Math.sin(angle), -10 * Math.cos(angle)];
  oval(c, "#09071999", 0, 48, 15 - 6 * tuck, 2);
  if (running > .65) {
    line(c,"#bda3ff",1.5,[-32,y-7],[-22,y-7]);
    line(c,mint,1.6,[-27,y-2],[-16,y-2]);
    line(c,"#ffde97",1,[-36,y-2],[-32,y-2]);
  }
  if (dance > .1) {
    for (let i=0;i<12;i++) {
      const a = i * 2.4;
      const x = Math.cos(a) * (23 + i);
      const top = 6 + (i * 7 + 28 * (f.t - 8.45)) % 34;
      line(c,[mint,"#ff9965","#ffc267","#c8a0ff"][i%4],2,[x,top],[x+2*Math.sin(a),top+2]);
    }
  }
  c.translate(0,y);
  // Pull the whole pose in around the hips to clear both edges mid-flip.
  const size = 1 - .22 * tuck;
  c.scale(size, size);
  c.rotate(-tau * ease(flip));
  // Joint locations are relative to the hip. The palms and toes use the
  // ground height during push-ups so they stay planted as the elbows flex.
  function limb(side: number) {
    const swing = Math.sin(stride) * side;
    const lift = Math.max(0,-Math.cos(stride) * side);
    const joint = (base: number, press: number, balance: number, cheer: number, curl: number) =>
      base * running + press * push + balance * stand + cheer * dance + curl * tuck;
    const knee: Point = [
      joint(3 + swing*6,-8,side*(3+rep*4),side*6,7),
      joint(6 - 4*Math.max(swing,0), (47-y)*.5,-7,7,-2),
    ];
    const ankle: Point = [
      joint(swing*10 - lift*6,-15,side*(4+rep*8),side*7,-1),
      joint(14 - 6*lift - 3*bounce,14 + push*(33-y),-15+rep*4,14,4),
    ];
    const elbow: Point = [
      joint(2-7*swing, 4+2*side, side*11, side*9,8),
      joint(-4,-1 + (47-y)*.35,17,-12,-5),
    ];
    const hand: Point = [
      joint(5-8*swing, 10+3*side,side*13,side*13,6),
      joint(-7-swing*5,15+push*(33-y),27,-17+4*side*Math.sin(stride),0),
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
  c.rotate(-.2 * running - .48 * push);
  face(c,f.time,dance > .3,tuck > .3 || stand > .6);
}
