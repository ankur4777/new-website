// Coordinates are measured from the bottom left of the original navigation.
// Rebuild the itinerary only when the layout changes, never on every frame.
const tau = 2 * Math.PI;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (1 - Math.cos(Math.PI * clamp(n))) / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export type Platform = { left: number; right: number; top: number };
type Action = "walk" | "wave" | "climb" | "hop" | "bounce" | "drop" | "rest" | "jog"
  | "push-ups" | "handstand";
type Spot = { x: number; up: number };
type Beat = { action: Action; from: Spot; to: Spot; start: number; seconds: number; facing: number };

export function planRoute(width: number, height: number, stops: Platform[], mobile: boolean) {
  const size = mobile ? 22 : 26;
  const floor = (x: number) => ({ x, up: 0 });
  const speed = Math.max(23, (width - 60) / 21);
  const beats: Beat[] = [];
  const start = floor(42), end = floor(width - 22);
  let previous = start, duration = 0;
  function add(action: Action, to: Spot, seconds: number, facing = Math.sign(to.x - previous.x) || 1) {
    beats.push({ action, from: previous, to, start: duration, seconds, facing });
    previous = to;
    duration += seconds;
  }
  function travel(action: "walk" | "jog", spot: Spot) {
    const distance = Math.abs(spot.x - previous.x);
    if (distance > .1) add(action, spot, distance / (action === "walk" ? speed : speed * 1.48));
  }

  // The closed phone menu only exposes the wordmark, contact and menu icon.
  // Climb the inside edge of the logo when the left margin is too narrow.
  const platforms = mobile && width > 540 && stops.length > 2 ? stops.slice(1) : stops;
  const first = platforms[0], last = platforms[platforms.length - 1];
  const reverse = first.left < 42;
  const side = reverse ? -1 : 1;
  const base = floor(reverse ? first.right + 13 : first.left - 14);
  const ledges = platforms.map(({ left, right, top }, i) => ({
    x: reverse && !i ? right - 23 : (left + right) / 2,
    up: height - top + 1,
  }));
  const ropeX = base.x + side * 5;
  const ropeHeight = ledges[0].up;
  const exit = Math.min(end.x, last.right + 15);
  const greeting = floor(mix(start.x, base.x, .32));
  travel("walk", greeting);
  add("wave", greeting, 2.35);
  travel("walk", base);
  add("climb", { x: base.x, up: ropeHeight - 3 }, 2.55, side);
  const firstHop = duration;
  for (const spot of ledges) {
    const flight = Math.min(1.55, 1.03 + Math.abs(spot.x - previous.x) / 450);
    add("hop", spot, flight);
    // The middle desktop link is a springboard for a tucked somersault.
    if (!mobile && spot === ledges[2]) add("bounce", spot, 1.55);
  }
  add("drop", floor(exit), 1.2);
  travel("walk", end);
  // Face the puppy and catch a breath. Let it lead on the return trip so
  // neither character jumps through the logo or the mobile menu.
  add("rest", end, 6.3, -1);
  travel("jog",start);
  // Give the next crossing its own quieter workout, alternating on each loop.
  const gym = floor(width * .42);
  travel("walk",gym);
  add("push-ups",gym,4.4);
  travel("walk",end);
  add("rest",end,4.4,-1);
  travel("jog",start);
  const contact = mobile && stops.length > 2 ? stops[1] : null;
  return { width, height, size, mobile, beats, duration, ledges, firstHop, ropeX, ropeHeight, contact, side };
}

export type Route = ReturnType<typeof planRoute>;
export function raceFrame(time: number, route: Route) {
  const { beats, duration, height, size, mobile, width } = route;
  const t = time % duration;
  const beat = beats.find(b => t < b.start + b.seconds) ?? beats[beats.length - 1];
  const { from, to, seconds, facing } = beat;
  const action = beat.action === "push-ups" && Math.floor(time / duration) % 2
    ? "handstand" : beat.action;
  const local = t - beat.start;
  const p = clamp(local / seconds);
  const airborne = action === "hop" || action === "drop" || action === "bounce";
  // A short anticipation, ballistic flight and a soft landing.
  const flight = clamp((p - .16) / .66);
  const jump = airborne ? 4 * flight * (1 - flight) : 0;
  const bend = airborne ? Math.sin(Math.PI * clamp(p / .16)) * .8 +
    Math.sin(Math.PI * clamp((p - .82) / .18)) : 0;
  const climb = action === "climb" ? ease(p / .12) * ease((1-p) / .12) : 0;
  const lift = action === "climb" ? ease((p - .08) / .84) : p;
  const dx = airborne ? flight : p;
  // Clear the last label horizontally before falling beside it.
  const x = mix(from.x, to.x, action === "drop" ? 1 - (1-dx)**3 : dx);
  const dy = action === "drop" ? clamp((flight - .6) / .4) ** 2 : airborne ? flight : lift;
  const up = mix(from.up, to.up, dy) + jump * (mobile ? 5 : action === "bounce" ? 12 : 10);
  // Link and feet share the same displacement while in contact. After takeoff
  // the link springs up, then settles without changing its layout or hit area.
  const pulling = action === "climb";
  const landing = airborne && p >= .82;
  const launching = airborne && p < .42;
  const menuIndex = pulling ? 0 : landing ? route.ledges.indexOf(to)
    : launching ? route.ledges.indexOf(from) : -1;
  const tug = climb * (.65 + .35 * Math.sin(local * 8.3));
  const spring = launching ? Math.sin(Math.PI * clamp((p - .16)/.26)) : 0;
  const impact = menuIndex < 0 ? 0 : pulling ? tug : bend - spring*.48;
  const dip = impact * (mobile ? 2.4 : action === "bounce" ? 7 : 5);
  const tilt = pulling ? -route.side * tug * (mobile ? 2 : 7)
    : impact * (menuIndex % 2 ? -1 : 1) * (mobile ? 1.35 : 3.5);
  const feet = up - (landing || (launching && p <= .16) ? dip : 0);
  const hold = ease(local / .55) * ease((seconds - local) / .55);
  const resting = action === "rest";
  const rest = resting ? ease((local - .95) / .65) * ease((seconds - local) / .6) : 0;
  const tired = resting && local < 1.65 ? hold * (1 - rest) : 0;
  const walking = action !== "jog";
  // The puppy trots along the ground, looks up during the climb, then curls up.
  const petX = (airborne ? mix(from.x, to.x, ease(p)) : x) - 26;
  const groundSize = mobile ? 21 : 24;
  // The contact button on a phone has only a small gap above and below it.
  // Ease into that clearance before either character reaches the border.
  const clearance = (x: number, radius: number) => {
    if (!mobile || !route.contact) return 0;
    const {left, right} = route.contact;
    return ease((x-left+radius+20)/20) * ease((right+radius+20-x)/20);
  };
  const floorSize = mix(groundSize, 15, clearance(x, 8));
  const sprite = Math.min(mix(floorSize, size, clamp(up/25)), height-up-1+jump*2);
  const dogSize = mobile ? mix(18, 15.5, clearance(petX, 11)) : 21;
  return {
    time, local, action, direction: facing, walking, x, up: feet, sprite, dogSize,
    menuIndex, dip, tilt, impact, somersault: action === "bounce" ? flight : 0,
    wave: action === "wave" ? hold : 0, rest, tired, climb, jump, bend,
    moving: action === "walk" || action === "jog",
    exercise: action === "push-ups" || action === "handstand" ? hold : 0,
    dogX: Math.max(13,Math.min(width-13, petX)), dogDirection: action === "jog" ? -1 : 1,
    lookUp: clamp(up / 24), dogRest: resting ? ease((local - 1.75) / .7)*ease((seconds-local)/.65) : 0,
    rope: action === "climb" ? ease(p/.1) : action === "hop" && beat.start === route.firstHop ? 1-ease(p/.5) : 0,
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
  const wave = Math.sin(t * 11) * 1.6;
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
  oval(c, "#ff816d", -3,3,2.3,1.35);
  oval(c, "#ff816d", 8,2.5,1,.8);
  for (const x of [0,6]) {
    if (happy || t % 3.2 < .1) line(c, ink, 1.35, [x-1,.5],[x,-.5],[x+1,.5]);
    else {
      oval(c, ink, x,.2,1.45,2.05);
      oval(c,"white",x+.3,-.6,.58);
    }
  }
  if (inverted) oval(c,ink,3,4,1.3,1.5);
  else line(c, ink, 1.15, [1.7,3.5],[3,4.5],[4.6,3.3]);
}

export function drawRunner(c: Ctx, f: Frame, sinceTap: number) {
  start(c);
  const flip = f.action === "bounce" ? f.somersault : clamp(sinceTap / 1.2);
  const tuck = Math.sin(Math.PI * flip);
  const normal = 1 - tuck;
  const push = f.action === "push-ups" ? f.exercise * normal : 0;
  const stand = f.exercise * normal - push;
  const rest = f.rest * normal, climb = f.climb * normal;
  const stride = f.time * tau * (f.walking ? 1.04 : 1.68);
  const jump = f.jump * normal;
  const bend = (f.bend + .6*f.tired) * normal;
  const bounce = Math.abs(Math.sin(stride));
  const rep = (1 - Math.cos((f.local - .55) * tau / 1.45)) / 2;
  const moving = normal - push - stand - rest - climb;
  const pace = f.moving ? 1 : 0;
  const step = (f.walking ? .72 : 1) * pace;
  const y = 33 - bounce * moving * step * 2 + push * (2 + rep * 6)
    - 12 * stand - 7 * tuck + 10 * rest + bend*5 + jump*3;
  const angle = .21 * moving * step + push * (1.23 + .25 * rep) + stand * Math.PI
    + rest * (.22 + .075 * Math.sin(f.time * 4)) - climb * .15
    + bend * .33 + jump * .12 + .035 * Math.sin(4*f.time);
  const shoulder: Point = [10 * Math.sin(angle), -10 * Math.cos(angle)];
  if (climb < .2 && jump < .1) oval(c, "#09071999", 0, 48, 15 - 6 * tuck, 2);
  if (f.tired > .25) {
    const drop = (f.time * 14) % 9;
    oval(c, "#96ecff", -10, 12 + drop, 2.5, 3.8);
  }
  if (rest > .65) {
    c.fillStyle = "#d3c4ff";
    c.font = "bold 18px sans-serif";
    c.fillText("z", 12, 15 + rep * 4);
    c.font = "bold 19px sans-serif";
    c.fillText("Z", 24, 15 + rep * 2);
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
    const reach = Math.sin(f.local * 8.3) * side;
    const wave = side === 1 ? f.wave : 0;
    const joint = (base: number, press: number, balance: number, sit: number, grip: number, curl: number) =>
      base * moving + press * push + balance * stand + sit * rest + grip * climb + curl * tuck;
    const idle = (1 - pace) * side;
    const knee: Point = [
      joint(2 + swing*7 + idle*3 + bend*4 + jump*(3+side*5),-8,side*(3+rep*4),7+side*2,6+reach*3,7),
      joint(6 - 4*Math.max(swing,0) - bend*3 - jump*(6+3*side), (47-y)*.5,-7,-4+side*3,4-reach*4,-2),
    ];
    const ankle: Point = [
      joint(swing*10 - lift*6 + idle*4 + jump*(side*6-3),-15,side*(4+rep*8),13+side*3,5+reach*3,-1),
      joint(47-y - 6*lift - jump*8,47-y,-15+rep*4,4,10-reach*4,4),
    ];
    const elbow: Point = [
      joint(mix(1-7*swing+idle*6+jump*side*5,13,wave),4+2*side,side*11,side*6,5+reach*3,8),
      joint(mix(-4-jump*8,-12,wave),-1 + (47-y)*.35,17,-4,-10+reach*4,-5),
    ];
    const hand: Point = [
      joint(mix(2-10*swing+idle*5+side*jump*11,16+5*Math.sin(f.time*12),wave),10+3*side,side*13,side*9,10,6),
      joint(mix(-6-swing*6+idle*side*6-jump*18,-21,wave),48-y,27,side > 0 ? -4 : 3,-12+reach*6,0),
    ];
    if (side > 0 && f.tired > 0) {
      const wipe = f.tired * normal;
      elbow[0] = mix(elbow[0], 13, wipe);
      elbow[1] = mix(elbow[1], -10, wipe);
      hand[0] = mix(hand[0], 8 + 4*Math.sin(f.local * 7), wipe);
      hand[1] = mix(hand[1], -20, wipe);
    }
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
  face(c,f.time,f.wave > .2 || rest > .4 || jump > .7,tuck > .3 || stand > .6 || rest > .5 || f.tired > .2);
}

// A little corgi. The ears lag the head and the tail keeps wagging until nap time.
export function drawPuppy(c: Ctx, f: Frame) {
  start(c);
  const sleep = f.dogRest;
  const moving = f.moving || f.action === "hop" || f.action === "drop";
  const gait = tau * f.time * (f.walking ? 1.85 : 2.3);
  const step = moving ? Math.sin(gait) : 0;
  const bob = Math.abs(step)*3 + Math.sin(f.time*4)*.7;
  const fur = "#ffac54", cream = "#fff3d7", brown = "#7a382c";
  oval(c, "#0b092488", 0, 48, 23, 2.4);
  if (sleep > .4) {
    // A heart appears as the puppy settles down beside the boy.
    c.save();
    c.translate(0,12 + Math.sin(f.time*3)*2);
    c.scale(sleep, sleep);
    c.fillStyle = "#ff889c";
    c.beginPath();
    c.moveTo(0,8);
    c.bezierCurveTo(-20,-4,-6,-12,0,-5);
    c.bezierCurveTo(6,-12,20,-4,0,8);
    c.fill();
    c.restore();
  }
  c.translate(0,34 - bob + sleep*6);
  const tail = Math.sin(f.time*12)*(1-sleep);
  line(c,fur,6,[-12,0],[-19,-3],[-23-tail*4,-10+tail*3+sleep*7]);
  oval(c,cream,-23-tail*4,-10+tail*3+sleep*7,3.4);
  for (const side of [-1,1]) {
    for (const leg of [-1,1]) {
      const x = leg*9 + side*2 + step*side*leg*4;
      const y = 12 + bob - sleep*6 - Math.max(0,step*side*leg)*4;
      line(c,side < 0 ? "#c46b37" : fur,5.5,[leg*9,2],[x,y]);
      oval(c,side < 0 ? "#e9c29f" : cream,x+1,y,3.3,2.5);
    }
  }
  oval(c,fur,-3,0,15,9);
  oval(c,cream,2,3,11,6);
  line(c,"#40d6c2",4.3,[6,-6],[12,1]);
  c.translate(11,-9+sleep*10);
  c.rotate(-.4*f.lookUp - .25*f.tired + .07*Math.sin(f.time*4) + sleep*.28);
  for (const s of [-1,1]) {
    const tip = s*(10 + 4*sleep + Math.sin(gait-.6)*(moving ? 1.4 : .4));
    const top = -17 + Math.abs(step)*2 + sleep*7;
    c.fillStyle = fur;
    c.beginPath();
    c.moveTo(s*12,0);
    c.quadraticCurveTo(tip,top-7,tip*.62,top+2);
    c.lineTo(s*1,-6);
    c.fill();
    line(c,"#f98479",3,[tip*.8,top+4],[s*6,-5]);
  }
  oval(c,fur,0,-.5,12,10.5);
  oval(c,cream,3,4,10,6);
  oval(c,cream,2,-1,2.2,7);
  for (const x of [-3,8]) {
    if (sleep > .5 || f.time%3.1 < .12) line(c,ink,1.5,[x-1.6,-1],[x,0],[x+1.6,-1]);
    else {
      oval(c,ink,x,-1,1.8,2.4);
      oval(c,"#fff",x+.5,-2,.7);
    }
  }
  oval(c,brown,4,2,2.5,1.8);
  if (sleep < .4) oval(c,"#ff7084",4,7,2,2.9);
  line(c,brown,1.2,[1,5],[3,6],[5,5.5],[7,5]);
}
