// All times are seconds on the portrait's visible clock. Keep one state per
// portrait so switching outfits never restarts a breath or an eye movement.
function portraitMotion() {
  let lastInput = -Infinity, touch = false;
  let eyeX = 0, eyeY = 0, look = 0, vertical = 0;
  let tilt = 0, turn = 0, nod = 0, lean = 0, swing = 0, speed = 0;
  return {
    point(time, type) {
      lastInput = time;
      touch = type !== "mouse";
    },
    aim(time, dt, x, y, speaking, reduced) {
      if (reduced) {
        lastInput = -Infinity;
        eyeX = eyeY = look = vertical = 0;
        return [0, 0, 0, 0];
      }
      // A tap should register even when the finger lifts between two frames.
      const age = time - lastInput;
      const tracking = touch ? 1 - H(.26, .82, age) : 1 - H(1.45, 2.35, age);
      const phase = time % 13.7;
      const glance = (start, hold) => H(start, start + .18, phase)
        * (1 - H(start + hold, start + hold + .32, phase));
      const aside = speaking ? 0 : .55 * glance(2.05, .62) - .47 * glance(8.1, .91);
      const targetX = tracking * x + (1 - tracking) * aside;
      const targetY = tracking * y + (1 - tracking) * .45 * Math.abs(aside);
      const quick = 1 - Math.exp(-19 * dt), follow = 1 - Math.exp(-6 * dt);
      eyeX += (targetX - eyeX) * quick;
      eyeY += (targetY - eyeY) * quick;
      look += (targetX - look) * follow;
      vertical += (targetY - vertical) * follow;
      // Quarter-pixel steps keep still frames on the face texture cache.
      return [look, vertical, Math.round(14 * eyeX) / 4, Math.round(6 * eyeY) / 4];
    },
    follow(pose, time, dt, age, emotion, energy) {
      if (pose.reduced) {
        tilt = turn = nod = lean = swing = speed = 0;
        return;
      }
      // The ribs lead the shoulders. Keep the neck quiet during the larger
      // written gestures and let it settle more slowly than the eyes.
      const breath = Math.sin(1.4 * time + .31 * Math.sin(.62 * time));
      const listen = Math.sin(.86 * time + .56 * Math.sin(.41 * time));
      const weight = Math.sin(.77 * time - .65) + .32 * Math.sin(1.33 * time);
      // Give each response a direction. Let the resting sway recede so it
      // cannot cancel a nod or tilt the head towards the waving hand.
      const wave = emotion === "wave";
      const smile = emotion === "happy" || emotion === "happyTeeth";
      const reply = H(.06, wave ? .8 : .58, age)
        * (1 - H(wave ? 1.72 : .81, wave ? 2.97 : 1.71, age));
      const accent = wave ? -.056 + .013 * Math.sin(2.8 * age - 1)
        : smile ? .045 : emotion === "shy" ? -.033
        : emotion === "angry" ? -.012 : emotion === "cry" ? 0 : .016;
      const rest = 1 - .8 * reply;
      const dip = H(.04, .34, age) * (1 - H(.34, .72, age));
      const head = 1 - Math.exp(-12 * dt), body = 1 - Math.exp(-5 * dt);
      tilt += (pose.headRoll + .018 * listen * rest + accent * reply - tilt) * head;
      turn += (pose.turn + 3.5 * listen * rest - turn) * head;
      const rebound = H(.5, .77, age) * (1 - H(.77, 1.2, age));
      nod += (pose.nod - 1.9 * breath + (smile ? 5 : 2) * dip - 2.5 * rebound - nod) * head;
      lean += (pose.bodyRoll + .0056 * weight * rest + .23 * accent * reply - lean) * body;
      pose.headRoll = tilt;
      pose.turn = turn;
      pose.nod = nod;
      pose.bodyRoll = lean;
      pose.breath += 1.9 * breath - 2.1 * energy;
      pose.lift += .9 * (1 + breath);

      // A damped spring at the tips follows a moving root. Substep slow
      // frames, including the first frame after a busy costume change.
      const root = turn + 220 * tilt + 300 * lean;
      const steps = Math.ceil(dt * 60);
      for (let i = 0; i < steps; i++) {
        speed += (88 * (root - swing) - 12 * speed) * dt / steps;
        swing += speed * dt / steps;
      }
      pose.hair += X(swing - root, -7, 7);
    }
  };
}

function eyelid(time) {
  return H(0, .079, time) * (1 - H(.109, .233, time));
}

// Sample only the insides of the painted lids. Reuse one small buffer per
// painting, even when the pointer moves continuously.
const gazePatches = new WeakMap();
function glanceEyes(ctx, painting, dx, dy) {
  if (!dx && !dy) return;
  const left = 424, top = 270, width = 210, height = 47;
  let patch = gazePatches.get(painting);
  if (!patch) {
    patch = D(width, height);
    patch.context.drawImage(painting, left, top, width, height, 0, 0, width, height);
    patch.source = patch.context.getImageData(0, 0, width, height).data;
    patch.frame = patch.context.createImageData(width, height);
    gazePatches.set(painting, patch);
  }
  if (dx !== patch.x || dy !== patch.y) {
    const data = patch.frame.data;
    for (const curve of shyEyeBounds) {
      const start = curve[0][0], end = curve[curve.length - 1][0];
      for (let x = start + 1; x < end; x++) {
        const [upper, lower] = shyLidEdges(curve, x);
        const sx = x - dx * H(0, 15, x - start) * H(0, 15, end - x);
        const [high, low] = shyLidEdges(curve, sx);
        for (let y = Math.ceil(upper); y < lower; y++) {
          const sy = X(y - dy, high + 1.7, Math.max(high + 1.7, low - 1.6));
          const i = 4 * ((y - top) * width + x - left);
          for (let c = 0; c < 3; c++) {
            data[i + c] = sampleShyPixel(patch.source, width, height, sx - left, sy - top, c);
          }
          data[i + 3] = 255 * H(0, 2.5, y - upper) * H(0, 2.5, lower - y);
        }
      }
    }
    patch.context.putImageData(patch.frame, 0, 0);
    patch.x = dx;
    patch.y = dy;
  }
  ctx.drawImage(patch.canvas, left - L.x, top - L.y);
}

// [x, open lash, closed lash] in the common 1024-wide face atlas.
// Lower the painted lash over the eye, leaving the iris round underneath.
const lashPaths = [
  [[417,304,314],[426,300,312],[437,291,316],[450,286,319],[460,284,320],
   [473,286,318],[485,293,315],[497,305,315]],
  [[565,303,313],[574,288,313],[586,280,314],[598,275,315],[608,276,314],
   [618,279,311],[629,286,306],[640,290,306]]
];

function lowerLid(ctx, tile, side, closure) {
  if (!closure) return;
  if (closure === 12) {
    ctx.drawImage(tile.tile, tile.x, tile.y);
    return;
  }
  const {width, height} = tile.tile;
  if (!tile.lids) {
    tile.lids = [];
    tile.pixels = tile.tile.getContext("2d").getImageData(0, 0, width, height).data;
  }
  if (!tile.lids[closure]) {
    const frame = D(width, height), image = frame.context.createImageData(width, height);
    const amount = closure / 12;
    const curve = lashPaths[side];
    for (let x = 0; x < width; x++) {
      const [open, closed] = shyLidEdges(curve, x + tile.x + L.x);
      const offset = (closed - open) * (1 - amount);
      for (let y = 0; y < height; y++) {
        const fromLash = y + tile.y + L.y - closed + offset;
        const sy = Math.min(height - 1.001, y + offset * H(-12, -4, fromLash));
        const row = Math.floor(sy), t = sy - row;
        const i = 4 * (y * width + x), j = 4 * (row * width + x);
        for (let c = 0; c < 4; c++) {
          image.data[i+c] = tile.pixels[j+c] * (1-t) + tile.pixels[j+c+4*width] * t;
        }
        image.data[i+3] *= H(0, .105, amount) * (1 - H(4, 6, fromLash) * (1 - H(.72, 1, amount)));
      }
    }
    frame.context.putImageData(image, 0, 0);
    tile.lids[closure] = frame.canvas;
  }
  ctx.drawImage(tile.lids[closure], tile.x, tile.y);
}
