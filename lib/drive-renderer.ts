import { PLAYER_DEPTH, type DriveRound } from "./drive-game";

function rounded(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function roadPoint(lane: number, depth: number, width: number, height: number) {
  const horizon = height * 0.30;
  const halfRoad = width * (0.06 + depth * 0.4);
  return {
    x: width / 2 + ((lane - 1) * halfRoad * 2) / 3,
    y: horizon + (height - horizon) * depth ** 1.8,
    halfRoad,
  };
}

function polygon(ctx: CanvasRenderingContext2D, points: number[][], fill: string | CanvasGradient) {
  ctx.beginPath();
  points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** A low-poly rear-view sports car; all geometry is rendered locally. */
function drawCar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  paint: string,
  player = false,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / 100, width / 100);
  ctx.fillStyle = "#030810ad";
  ctx.beginPath();
  ctx.ellipse(0, 39, 60, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const side of [-1,1]) {
    ctx.fillStyle = "#070b11";
    rounded(ctx, side * 43 - 9, 11, 18, 35, 4);
    ctx.fill();
    ctx.fillStyle = "#2a3947";
    ctx.fillRect(side * 43 - 6, 18, 12, 19);
  }
  const body = ctx.createLinearGradient(-50,-50,50,45);
  body.addColorStop(0, "#dff9ff");
  body.addColorStop(.18, paint);
  body.addColorStop(.65, paint);
  body.addColorStop(1, "#273745");
  polygon(ctx,[[-49,18],[-41,-13],[-29,-32],[-20,-47],[20,-47],[29,-32],[41,-13],[49,18],[45,40],[-45,40]],body);
  polygon(ctx,[[-30,-30],[-20,-44],[20,-44],[30,-30],[23,-12],[-23,-12]],"#122638");
  const glass = ctx.createLinearGradient(0,-42,0,-12);
  glass.addColorStop(0,"#9dbdcd"); glass.addColorStop(.25,"#466d83"); glass.addColorStop(1,"#10212f");
  polygon(ctx,[[-25,-30],[-17,-40],[17,-40],[25,-30],[20,-17],[-20,-17]],glass);
  polygon(ctx,[[-41,-9],[-28,-22],[-23,-11],[-38,9]],"#d5f8ff35");
  polygon(ctx,[[41,-9],[28,-22],[23,-11],[38,9]],"#030c1f40");
  polygon(ctx,[[-44,9],[-32,-6],[32,-6],[44,9],[48,25],[-48,25]],paint);
  polygon(ctx,[[-46,24],[46,24],[43,39],[-43,39]],"#182432");
  polygon(ctx,[[-32,28],[32,28],[26,38],[-26,38]],"#0b121c");
  for (const side of [-1,1]) {
    ctx.fillStyle = "#ff365d";
    ctx.shadowColor = "#ff365d"; ctx.shadowBlur = player ? 10 : 4;
    rounded(ctx,side * 33 - 13,15,26,6,2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffb5c0"; ctx.fillRect(side * 33 - 10,16,20,1.6);
    ctx.fillStyle = "#a0afb9"; ctx.fillRect(side * 33 - 4,33,8,4);
  }
  if (player) {
    polygon(ctx,[[-5,-47],[5,-47],[8,10],[-8,10]],"#ffffff65");
    ctx.fillStyle = "#172332"; ctx.fillRect(-38,3,4,10); ctx.fillRect(34,3,4,10);
    rounded(ctx,-49,0,98,6,2); ctx.fill();
    ctx.fillStyle = "#eaf8ff"; rounded(ctx,-9,27,18,6,1); ctx.fill();
    ctx.fillStyle = "#142538"; ctx.fillRect(-5,29,10,2);
  }
  ctx.restore();
}

export function renderDrive(
  ctx: CanvasRenderingContext2D,
  round: DriveRound,
  width: number,
  height: number,
  paint: string,
  lowMotion: boolean,
) {
  const horizon = height * 0.30;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#061322");
  sky.addColorStop(0.25, "#263f61");
  sky.addColorStop(0.33, "#98677c");
  sky.addColorStop(0.5, "#132237");
  sky.addColorStop(1, "#080e17");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#d9d0ed80";
  for (let i = 0; i < 24; i++)
    ctx.fillRect(
      (((i * 137 + 51) % 997) / 997) * width,
      (((i * 23 + 17) % 100) / 100) * horizon * 0.7,
      1.2,
      1.2,
    );
  const sunset = ctx.createRadialGradient(
    width * 0.73,
    horizon * 0.62,
    0,
    width * 0.73,
    horizon * 0.62,
    horizon * 0.29,
  );
  sunset.addColorStop(0, "#ffd69d");
  sunset.addColorStop(1, "#e98a8f");
  ctx.fillStyle = sunset;
  ctx.beginPath();
  ctx.arc(width * 0.73, horizon * 0.62, horizon * 0.27, 0, Math.PI * 2);
  ctx.fill();
  // Layered city silhouettes, windows and illuminated rooflines.
  for (let i = 0; i < 36; i++) {
    const bw = width / 32;
    const bh = horizon * (.17 + ((i * 19) % 31) / 43);
    const bx = i * width / 35;
    ctx.fillStyle = i % 3 === 0 ? "#17283c" : "#203147";
    ctx.fillRect(bx, horizon - bh, bw, bh);
    ctx.fillStyle = i % 4 === 0 ? "#ffc08c66" : "#66c8f04d";
    for(let row = 0; row < Math.floor(bh / 9); row++)
      for(let col = 0; col < 3; col++)
        if ((i + row + col * 3) % 4 !== 0)
          ctx.fillRect(bx + bw * (.12 + col * .27), horizon - bh + 5 + row * 9, Math.max(1, bw * .13), 2);
    if(i % 5 === 0) {
      ctx.fillStyle = "#ff718d"; ctx.fillRect(bx + bw * .5, horizon - bh - 5, 2, 5);
    }
  }
  ctx.fillStyle = "#101d2c";
  for (let i = 0; i < 24; i++) {
    const building = (0.08 + ((i * 13) % 17) / 55) * horizon;
    const x = (i * width) / 23;
    ctx.fillRect(x, horizon - building, width / 30, building);
    ctx.fillStyle = "#cb9ada50";
    for (let j = 1; j < 4; j++)
      ctx.fillRect(
        x + width / 90,
        horizon - building + (j * building) / 5,
        2,
        3,
      );
    ctx.fillStyle = "#101d2c";
  }
  const asphalt = ctx.createLinearGradient(0,horizon,0,height);
  asphalt.addColorStop(0,"#273b4d"); asphalt.addColorStop(1,"#111a27");
  ctx.fillStyle = asphalt;
  ctx.beginPath();
  ctx.moveTo(width * 0.44, horizon);
  ctx.lineTo(width * 0.56, horizon);
  ctx.lineTo(width * 0.96, height);
  ctx.lineTo(width * 0.04, height);
  ctx.closePath();
  ctx.fill();
  // Alternating rumble strips and reflective track marks follow the same projection as traffic.
  const offset = (round.distance * 0.03) % 0.12;
  for (let depth = 0.02 + offset; depth < 1.1; depth += 0.12) {
    const near = roadPoint(1, depth, width, height);
    const far = roadPoint(1, Math.max(0, depth - 0.055), width, height);
    for (const line of [-1 / 3, 1 / 3]) {
      ctx.strokeStyle = "#f1f5ff92";
      ctx.lineWidth = 1 + depth * 2.5;
      ctx.beginPath();
      ctx.moveTo(width / 2 + far.halfRoad * line, far.y);
      ctx.lineTo(width / 2 + near.halfRoad * line, near.y);
      ctx.stroke();
    }
    for (const side of [-1, 1]) {
      ctx.strokeStyle = side < 0 ? "#ff527a" : "#51efed";
      ctx.lineWidth = 2 + depth * 5;
      ctx.beginPath();
      ctx.moveTo(width / 2 + far.halfRoad * side, far.y);
      ctx.lineTo(width / 2 + near.halfRoad * side, near.y);
      ctx.stroke();
      const x = width / 2 + near.halfRoad * side * 1.14;
      ctx.fillStyle = side < 0 ? "#ff527a" : "#51efed";
      ctx.fillRect(x, near.y - 25 * depth, 1 + 2 * depth, 25 * depth);
      ctx.fillStyle = "#eefaff";
      ctx.fillRect(x - 2 * depth, near.y - 25 * depth, 6 * depth, 3 * depth);
      const beam = ctx.createRadialGradient(x,near.y - 25 * depth,0,x,near.y - 25 * depth,Math.max(2,depth*25));
      beam.addColorStop(0,side < 0 ? "#ff527a55" : "#51efed55"); beam.addColorStop(1,"#00000000");
      ctx.fillStyle = beam; ctx.fillRect(x-depth*25,near.y-depth*50,depth*50,depth*50);
    }
  }
  ctx.strokeStyle = "#c295ea30";
  ctx.lineWidth = 1;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(width * (0.5 + side * 0.06), horizon);
    ctx.lineTo(width * (0.5 + side * 0.46), height);
    ctx.stroke();
  }
  const items =
    round.phase === "ready"
      ? [
          {
            id: 0,
            lane: 0,
            depth: 0.46,
            kind: "traffic",
            color: 1,
            checked: false,
          },
          {
            id: 1,
            lane: 2,
            depth: 0.65,
            kind: "traffic",
            color: 0,
            checked: false,
          },
          {
            id: 2,
            lane: 1,
            depth: 0.42,
            kind: "bolt",
            color: 0,
            checked: false,
          },
        ]
      : round.items;
  for (const item of [...items].sort((a, b) => a.depth - b.depth)) {
    if (item.depth < 0 || item.depth > 1.12) continue;
    const point = roadPoint(item.lane, item.depth, width, height);
    const carWidth = Math.min(126, width * 0.19, height * 0.25) * (0.15 + item.depth * 0.85);
    if (item.kind === "traffic") {
      drawCar(
        ctx,
        point.x,
        point.y,
        carWidth,
        ["#f1a379", "#7296c3", "#9d99a4"][item.color],
      );
    } else if (!item.checked) {
      ctx.save();
      ctx.translate(point.x, point.y);
      const radius = carWidth * 0.38;
      ctx.fillStyle = item.kind === "shield" ? "#8cf0df" : "#f4d993";
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = lowMotion ? 0 : 12;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#343045";
      ctx.font = `700 ${Math.max(11, radius * 1.45)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.kind === "shield" ? "+" : "ϟ", 0, 1);
      ctx.restore();
    }
  }
  const player = roadPoint(round.lane, PLAYER_DEPTH, width, height);
  const carWidth = Math.min(126, width * 0.19, height * 0.25) * 0.888;
  if (round.turboFor > 0) {
    ctx.fillStyle = "#c9ff6a90";
    ctx.beginPath();
    ctx.moveTo(player.x - carWidth * 0.24, player.y + carWidth * 0.32);
    ctx.lineTo(player.x, player.y + carWidth * 0.88);
    ctx.lineTo(player.x + carWidth * 0.24, player.y + carWidth * 0.32);
    ctx.fill();
  }
  if (round.shield || round.invulnerableFor > 0 || round.turboFor > 0) {
    ctx.strokeStyle =
      round.shield || round.turboFor > 0 ? "#99f3dd" : "#efbdac";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(
      player.x,
      player.y,
      carWidth * 0.75,
      carWidth * 1.06,
      0,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
  }
  drawCar(ctx, player.x, player.y, carWidth, paint, true);
  if (!lowMotion && round.turboFor > 0) {
    ctx.strokeStyle = "#baffac66"; ctx.lineWidth = 2;
    for(let i=0;i<12;i++){
      const side = i % 2 ? -1 : 1;
      const d = ((i * .173 + round.distance * .04) % 1);
      const px = width/2 + side * width * (.26 + d*.26);
      const py = horizon + d * (height-horizon);
      ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px+side*width*.06,py+height*.11); ctx.stroke();
    }
  }
  if (round.feedbackFor > 0) {
    ctx.fillStyle = "#f0e8fc";
    ctx.font = `600 ${Math.min(13, Math.max(10, width / 45))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(round.feedback, width / 2, height * 0.35, width * 0.9);
  }
}
