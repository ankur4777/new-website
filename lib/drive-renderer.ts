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
  const horizon = height * 0.24;
  const halfRoad = width * (0.06 + depth * 0.4);
  return {
    x: width / 2 + ((lane - 1) * halfRoad * 2) / 3,
    y: horizon + (height - horizon) * depth ** 1.8,
    halfRoad,
  };
}

function drawCar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  paint: string,
  player = false,
) {
  const height = width * 1.72;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#03081285";
  rounded(
    ctx,
    -width * 0.57,
    -height * 0.44,
    width * 1.14,
    height * 1.05,
    width * 0.2,
  );
  ctx.fill();
  ctx.fillStyle = "#090c18";
  for (const side of [-1, 1]) {
    ctx.fillRect(
      side * width * 0.49 - width * 0.08,
      -height * 0.3,
      width * 0.16,
      height * 0.19,
    );
    ctx.fillRect(
      side * width * 0.49 - width * 0.08,
      height * 0.18,
      width * 0.16,
      height * 0.19,
    );
  }
  const body = ctx.createLinearGradient(-width / 2, 0, width / 2, 0);
  body.addColorStop(0, paint);
  body.addColorStop(0.48, "#f5f0ff");
  body.addColorStop(0.64, paint);
  body.addColorStop(1, paint);
  ctx.fillStyle = body;
  rounded(ctx, -width / 2, -height / 2, width, height, width * 0.18);
  ctx.fill();
  ctx.fillStyle = "#18203c";
  rounded(
    ctx,
    -width * 0.33,
    -height * 0.2,
    width * 0.66,
    height * 0.35,
    width * 0.07,
  );
  ctx.fill();
  const glass = ctx.createLinearGradient(0, -height * 0.23, 0, 0);
  glass.addColorStop(0, "#9dcde6");
  glass.addColorStop(1, "#29365b");
  ctx.fillStyle = glass;
  ctx.fillRect(-width * 0.3, -height * 0.21, width * 0.6, height * 0.12);
  ctx.fillStyle = "#171d32";
  ctx.fillRect(-width * 0.28, height * 0.2, width * 0.56, height * 0.11);
  ctx.fillStyle = "#f4f0d8";
  ctx.fillRect(-width * 0.38, -height * 0.43, width * 0.22, height * 0.045);
  ctx.fillRect(width * 0.16, -height * 0.43, width * 0.22, height * 0.045);
  ctx.fillStyle = "#ff839c";
  ctx.fillRect(-width * 0.39, height * 0.41, width * 0.25, height * 0.045);
  ctx.fillRect(width * 0.14, height * 0.41, width * 0.25, height * 0.045);
  if (player) {
    ctx.fillStyle = "#ffffff75";
    ctx.fillRect(-width * 0.08, -height * 0.46, width * 0.055, height * 0.2);
    ctx.fillRect(width * 0.025, -height * 0.46, width * 0.055, height * 0.2);
    ctx.fillStyle = "#171a30";
    rounded(ctx, -width * 0.51, height * 0.35, width * 1.02, height * 0.055, 2);
    ctx.fill();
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
  const horizon = height * 0.24;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#111329");
  sky.addColorStop(0.25, "#493050");
  sky.addColorStop(0.49, "#1b1b33");
  sky.addColorStop(1, "#121522");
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
  ctx.fillStyle = "#1a1932";
  for (let i = 0; i < 24; i++) {
    const building = (0.1 + ((i * 13) % 17) / 37) * horizon;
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
    ctx.fillStyle = "#1a1932";
  }
  ctx.fillStyle = "#182032";
  ctx.beginPath();
  ctx.moveTo(width * 0.44, horizon);
  ctx.lineTo(width * 0.56, horizon);
  ctx.lineTo(width * 0.96, height);
  ctx.lineTo(width * 0.04, height);
  ctx.closePath();
  ctx.fill();
  const offset = (round.distance * 0.03) % 0.12;
  for (let depth = 0.02 + offset; depth < 1.1; depth += 0.12) {
    const near = roadPoint(1, depth, width, height);
    const far = roadPoint(1, Math.max(0, depth - 0.055), width, height);
    for (const line of [-1 / 3, 1 / 3]) {
      ctx.strokeStyle = "#a9a0c340";
      ctx.lineWidth = 1 + depth * 2.5;
      ctx.beginPath();
      ctx.moveTo(width / 2 + far.halfRoad * line, far.y);
      ctx.lineTo(width / 2 + near.halfRoad * line, near.y);
      ctx.stroke();
    }
    for (const side of [-1, 1]) {
      ctx.strokeStyle = side < 0 ? "#bc7fe6" : "#7be4d5";
      ctx.lineWidth = 1 + depth * 3;
      ctx.beginPath();
      ctx.moveTo(width / 2 + far.halfRoad * side, far.y);
      ctx.lineTo(width / 2 + near.halfRoad * side, near.y);
      ctx.stroke();
      const x = width / 2 + near.halfRoad * side * 1.14;
      ctx.fillStyle = side < 0 ? "#ac75d6" : "#5dc6bd";
      ctx.fillRect(x, near.y - 25 * depth, 1 + 2 * depth, 25 * depth);
      ctx.fillStyle = "#e2d4ef";
      ctx.fillRect(x - 2 * depth, near.y - 25 * depth, 6 * depth, 3 * depth);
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
    const carWidth = Math.min(82, width * 0.14) * (0.2 + item.depth * 0.8);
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
  const carWidth = Math.min(82, width * 0.14) * 0.888;
  if (round.turboFor > 0) {
    ctx.fillStyle = "#9cecdf65";
    ctx.beginPath();
    ctx.moveTo(player.x - carWidth * 0.24, player.y + carWidth * 0.65);
    ctx.lineTo(player.x, player.y + carWidth * 1.3);
    ctx.lineTo(player.x + carWidth * 0.24, player.y + carWidth * 0.65);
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
  if (round.feedbackFor > 0) {
    ctx.fillStyle = "#f0e8fc";
    ctx.font = `600 ${Math.min(13, Math.max(10, width / 45))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(round.feedback, width / 2, height * 0.35, width * 0.9);
  }
}
