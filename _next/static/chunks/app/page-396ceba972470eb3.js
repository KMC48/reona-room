(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{1613:(e,t,a)=>{Promise.resolve().then(a.bind(a,3340))},3340:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>et});var r=a(5155),n=a(2115),i=a(9401),s=a(4757),l=a(6915),o=a(3068),c=a(1906),d=a(2140),h=a(7603),u=a(4893),m=a(5408),g=a(8962),p=a(6272),x=a(9267),f=a(6619),v=a(9383),b=a(4614),w=a(2298),E=a(8460),y=a(741),j=a(9722),R=a(622);function A(...e){return(0,R.QP)((0,j.$)(e))}let N=(0,E.F)("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function T({className:e,variant:t="default",size:a="default",asChild:n=!1,...i}){let s=n?y.bL:"button";return(0,r.jsx)(s,{"data-slot":"button","data-variant":t,"data-size":a,className:A(N({variant:t,size:a,className:e})),...i})}var M=a(1419);function S({className:e,size:t="default",...a}){return(0,r.jsx)(M.bL,{"data-slot":"switch","data-size":t,className:A("peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",e),...a,children:(0,r.jsx)(M.zi,{"data-slot":"switch-thumb",className:A("pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground")})})}const stageLines = {
  encore: "アンコール、ありがとう！　じゃあ、もう一回いくよ！",
  review: "楽しんでくれたんだね。わたしも、すっごく楽しかった！",
  cheer: "声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！"
};
let I=[{id:"neutral",label:"いつもの",english:"NATURAL",frame:0},{id:"shy",label:"照れる",english:"SHY",frame:2},{id:"happy",label:"笑う①",english:"SMILE",frame:3},{id:"happyTeeth",label:"笑う②",english:"SOFT SMILE",frame:0},{id:"angry",label:"むくれる",english:"POUT",frame:4},{id:"wave",label:"手を振る",english:"HELLO",frame:0},{id:"cry",label:"うるうる",english:"TEARS",frame:7},{id:"stageSmile",label:"ステージ笑顔",english:"STAGE SMILE",frame:3}],_={stageSmile:[stageLines.cheer],neutral:["こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？","急がなくて大丈夫。のんびり話せる時間って、いいね。","窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。"],shy:["えっ、ちょっと照れちゃうね。……でも、ありがとう。","ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。","急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。"],happy:["ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。","それ、いいね！　なんだか次の一歩が楽しみになってきた。","笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。"],angry:["もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。","むう。おやつの最後のひとつ、どうやって分けようかな。","休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。"],wave:["やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。","おかえり。今日もおつかれさま。ひと息つくところから始めよっか。","またね。残りの時間も、穏やかに過ごせますように。"],cry:["あれ、ちょっとうるうる。優しい言葉って、じんわりするね。","ほっとしたら、目がうるんじゃった。……ありがとう。","ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。"]},L={x:392,y:223,width:280,height:238},k=[{x:459,y:287,rx:59,ry:46},{x:597,y:281,rx:57,ry:46}],C=[{x:449,y:344,rx:44,ry:31},{x:607,y:334,rx:42,ry:32}],P={x:538,y:418,rx:66,ry:37},U=[[.8461,-.0327,.0335,.822,235.71,259.47],[.8491,-.0284,.0189,.8343,236.74,257.69],[.8521,-.0282,.0281,.8239,236.41,258.32],[.8506,-.0269,.0163,.8353,236.84,257.41],[.8496,-.0272,.0215,.8393,236.68,257.61],[.8521,-.0302,.033,.8291,236.42,258.71],[.8508,-.0293,.0315,.829,236.3,258.65],[.8515,-.0272,.0219,.8395,237,257.52]],O={neutral:0,wave:0,shy:2,happy:3,angry:4,cry:7};function D(e,t){let a=document.createElement("canvas");a.width=e,a.height=t;let r=a.getContext("2d");if(!r)throw Error("表情を描画できませんでした。");return{canvas:a,context:r}}// Coordinates refer to the native wave paintings. The inner contour only
// separates foreground skin from the shoulder where the two actually touch.
const F={
  uniform:{wrist:[882,704],edge:[[562,799],[579,805],[592,814],[600,819],[610,820.5],[620,820.7],[632,822.8],[642,825],[653,828.6],[662,833],[674,838],[688,844],[700,848],[716,848],[729,860],[747,879]]},
  stage:{wrist:[880,695],edge:[[562,799],[575,808],[580,815.5],[584,819.3],[594,821],[609,823.2],[621,824],[632,826.4],[642,829],[651,831.7],[660,836.6],[670,842.6],[681,850],[696,850.5],[710,849.5],[728,847.3],[747,843.5]]}
};
function z(e,t,a){let r=Math.max(0,Math.min(1,(a-e)/(t-e)));return r*r*(3-2*r)}
const waveBox={x:772,y:420,width:252,height:328};

// The white ruffle shows through the gap between the thumb and index finger.
// At each painted edge, put skin on the rotating hand and fabric on the fixed shoulder.
function splitMaidRufflePixel(hand, shoulder, i, distanceFromPalm, sleeve) {
  const warmth = hand[i] - hand[i + 2];
  const nearHand = z(-6, -3, distanceFromPalm);
  const skin = nearHand * z(5, 43, warmth);
  const uncover = nearHand * z(3, 22, warmth);
  const paintAlpha = hand[i + 3];
  hand[i + 3] = Math.round(paintAlpha * skin);
  if (uncover > 0 && paintAlpha > 4) sleeve.extend(i);

  const visibleSleeve = (1 - uncover) * paintAlpha;
  const hiddenSleeve = uncover * shoulder[i + 3];
  const alpha = visibleSleeve + hiddenSleeve;
  if (visibleSleeve > 0) {
    for (let channel = 0; channel < 3; channel++) {
      shoulder[i + channel] = (hand[i + channel] * visibleSleeve + shoulder[i + channel] * hiddenSleeve) / alpha;
    }
  }
  shoulder[i + 3] = Math.round(alpha);
}

// Continue the shading of the waving pose into the narrow strips uncovered by
// the hand. Sample along the top hem near the thumb and along the underside at
// the wrist. The registered resting sleeve fills the fully occluded interior.
function maidSleeveSampler(paint, shoulder) {
  const {x, y, width, height} = waveBox;
  const top = [[772,551],[785,547.5],[800,544.5],[813,543],[827,542.6],
    [841,544],[850,546],[856,548],[861,551],[865,555],[869,563],[873,578],[878,603]];
  const hem = new Float32Array(width);
  let segment = 0;
  for (let col = 0; col < width; col++) {
    while (segment < top.length - 2 && x + col > top[segment + 1][0]) segment++;
    const [ax, ay] = top[segment], [bx, by] = top[segment + 1];
    hem[col] = ay + Math.min(1, (x + col - ax) / (bx - ax)) * (by - ay);
  }
  // Soft confidence keeps a WebP edge pixel from making a whole scan line
  // switch abruptly between skin, cloth and open background.
  const confidence = i => (1 - z(2, 17, paint[i] - paint[i + 2]) * z(2, 24, paint[i + 3]));
  return {extend(i) {
    const col = (i / 4) % width, row = Math.floor(i / (4 * width));
    if (row + y < 523 || row + y > 675 || col + x > 890) return;
    const underside = z(578,635,row + y);
    const prior = 0.000003;
    let weight = prior, alpha = prior * shoulder[i+3];
    let red = alpha * shoulder[i], green = alpha * shoulder[i+1], blue = alpha * shoulder[i+2];
    for (const direction of [-1, 1]) {
      for (let distance = 1; distance <= 24; distance++) {
        const dx = distance * direction, at = col + dx;
        if (at < 0 || at >= width) break;
        const originY = row + (1 - underside) * (hem[at] - hem[col]) - underside * dx * 1.85;
        const sy = Math.floor(originY);
        if (sy < 0 || sy + 1 >= height) continue;
        const a = (sy * width + at) * 4, b = a + 4 * width;
        const falloff = (1 - distance / 25) / (distance * distance);
        const w = falloff * falloff, fraction = originY - sy;
        const first = w * (1 - fraction) * confidence(a), second = w * fraction * confidence(b);
        const wa = first * paint[a+3], wb = second * paint[b+3];
        weight += first + second;
        alpha += wa + wb;
        red += wa * paint[a] + wb * paint[b];
        green += wa * paint[a+1] + wb * paint[b+1];
        blue += wa * paint[a+2] + wb * paint[b+2];
      }
    }
    shoulder[i+3] = Math.round(alpha / weight);
    if (alpha > 0) {
      shoulder[i] = red / alpha;
      shoulder[i+1] = green / alpha;
      shoulder[i+2] = blue / alpha;
    }
  }};
}

function makeWaveLayer(pose, restingPose, arm){
  const {x,y,width,height}=waveBox;
  const [wx,wy]=arm.wrist, px=wx-x, py=wy-y;
  const foreground=D(width,height), plate=D(width,height), fixed=D(width,height), frame=D(width,height);
  const crop=(ctx,img)=>ctx.drawImage(img,x,y,width,height,0,0,width,height);
  crop(foreground.context,pose);
  // Register the resting shoulder to the slope and height in the wave pose.
  // Only a few pixels of this plate become visible at the outside of a wave.
  const [slope,offset]=arm.registration??(arm===F.uniform?[.52,9.5]:[.26,4.8]);
  plate.context.setTransform(...(arm.ruffleTransform ?? [1,slope,0,1,0,offset-slope*(820-x)]));
  crop(plate.context,restingPose);
  plate.context.resetTransform();
  const hand=foreground.context.getImageData(0,0,width,height);
  const original=hand.data.slice();
  const back=plate.context.getImageData(0,0,width,height);
  const sleeve=arm.ruffleTransform && maidSleeveSampler(original, back.data);
  const edge=arm.edge;
  let segment=0;
  for(let row=0;row<height;row++){
    const sy=y+row+.5;
    while(segment<edge.length-2 && sy>edge[segment+1][0])segment++;
    const [ay,ax]=edge[segment], [by,bx]=edge[segment+1];
    const k=Math.max(0,Math.min(1,(sy-ay)/(by-ay)));
    const cut=ax+(bx-ax)*k-x;
    const coverage=original[4*(row*width+Math.max(0,Math.floor(cut)-3))+3]/255;
    for(let col=0;col<width;col++){
      const i=4*(row*width+col), inside=Math.max(0,Math.min(1,col+1-cut));
      if (sleeve) {
        splitMaidRufflePixel(hand.data, back.data, i, col - cut, sleeve);
        continue;
      }
      hand.data[i+3]=Math.round(original[i+3]*inside);
      if(!inside){
        for(let ch=0;ch<4;ch++)back.data[i+ch]=original[i+ch];
      }else{
        // Uncover the matching jacket or lace behind the palm. Open space
        // between the fingers and beside the forearm stays transparent.
        const lower=z(612,642,sy);
        const fill=(1-lower+lower*coverage*original[i+3]/255)*(1-z(12,22,col-cut));
        const a=(1-inside)*original[i+3], b=inside*fill*back.data[i+3];
        if(a+b)for(let ch=0;ch<3;ch++)back.data[i+ch]=(a*original[i+ch]+b*back.data[i+ch])/(a+b);
        back.data[i+3]=Math.round(a+b);
      }
    }
  }
  foreground.context.putImageData(hand,0,0);
  plate.context.putImageData(back,0,0);
  const mask=fixed.context.createLinearGradient(0,py-7,0,py+19);
  mask.addColorStop(0,"#000");mask.addColorStop(1,"transparent");
  crop(fixed.context,pose);
  fixed.context.globalCompositeOperation="destination-out";
  fixed.context.fillStyle=mask;fixed.context.fillRect(0,0,width,height);
  let lastAngle=null;
  return {pose,get angle(){return lastAngle},paint(angle,body){
    if(lastAngle===angle)return null;
    lastAngle=angle;
    const ctx=frame.context;
    ctx.clearRect(0,0,width,height);
    if(angle===0)crop(ctx,pose);
    else{
      ctx.drawImage(plate.canvas,0,0);
      ctx.save();ctx.translate(px,py);ctx.rotate(angle);
      ctx.drawImage(foreground.canvas,-px,-py);ctx.restore();
      // Crossfade only at the wrist crease. All five fingers and the palm
      // above it receive exactly the same rigid transformation.
      ctx.globalCompositeOperation="destination-in";
      ctx.fillStyle=mask;ctx.fillRect(0,0,width,height);
      ctx.globalCompositeOperation="lighter";ctx.drawImage(fixed.canvas,0,0);
      ctx.globalCompositeOperation="source-over";
    }
    const dst=body.getContext("2d");
    dst.clearRect(x,y,width,height);dst.drawImage(frame.canvas,x,y);
    return frame.canvas;
  }};
}

let X=(e,t,a)=>Math.max(t,Math.min(a,e));function H(e,t,a){let r=X((a-e)/(t-e),0,1);return r*r*(3-2*r)}// Coordinates are in the 1024 × 1536 portrait, measured along each resting lip line.
const lipShapes = {
  neutral: { opening: 11, seam: [[494,412],[508,417],[522,417],[536,418],[546,417],[558,414],[570,411],[581,406]] },
  shy:     { opening: 7.4, seam: [[506,417],[515,419],[525,419],[535,416],[539,417],[546,416],[555,416],[562,418],[568,416]] },
  happy:   { opening: 12, seam: [[495,415],[506,418],[519,419],[528,420],[535,421],[544,419],[556,417],[566,415],[574,411]] },
  angry:   { opening: 6, seam: [[514,423],[521,420],[528,418],[534,419],[541,417],[546,418],[552,420],[557,422]] },
  cry:     { opening: 7.4, seam: [[510,417],[518,417],[527,418],[534,419],[540,418],[546,417],[553,416],[560,416]] }
};

// Lift the outer half of the smiling lid and the cheek underneath it. Fade out
// before the crease, brow, and feathered tile edge so registration stays exact.
function liftStageSmileEye(eye, side) {
  const {width,height}=eye.tile, frame=D(width,height);
  const source=eye.tile.getContext("2d").getImageData(0,0,width,height);
  const lifted=frame.context.createImageData(width,height);
  lifted.data.set(source.data);
  for(let y=0;y<height-1;y++){
    const band=H(.24,.45,y/height)*(1-H(.60,.87,y/height));
    if(!band) continue;
    for(let x=0;x<width;x++){
      const outward=side ? x/width : 1-x/width;
      const lift=2.65*band*H(.11,.63,outward)*(1-H(.67,.92,outward));
      const sy=Math.min(height-1.001,y+lift), row=Math.floor(sy), frac=sy-row;
      for(let ch=0;ch<4;ch++){
        const i=4*(row*width+x)+ch;
        lifted.data[4*(y*width+x)+ch]=source.data[i]*(1-frac)+source.data[i+4*width]*frac;
      }
    }
  }
  frame.context.putImageData(lifted,0,0);
  return {tile:frame.canvas,x:eye.x,y:eye.y};
}

// Preserve the painted lip texture and lift the corners. The upper teeth stay
// anchored to the upper lip; only the lower lip follows the speech envelope.
// Lift the lower lid with her cheek. Sample the existing painting so each smile
// keeps the original lashes, iris, catchlights and skin palette of this pose.
function openSmileEyes(portrait, lift) {
  return shyEyeBounds.map(curve => {
    const left = Math.floor(curve[0][0]) - 2;
    const right = Math.ceil(curve[curve.length - 1][0]) + 2;
    const top = Math.floor(Math.min(...curve.map(point => point[1]))) - 4;
    const bottom = Math.ceil(Math.max(...curve.map(point => point[2]))) + 21;
    const width = right - left, height = bottom - top;
    const patch = D(width, height);
    const ctx = patch.context;
    ctx.drawImage(portrait, left, top, width, height, 0, 0, width, height);
    const pixels = ctx.getImageData(0, 0, width, height);
    const original = pixels.data.slice();
    for (let x = left + 3; x <= right - 3; x++) {
      const [upper, lower] = shyLidEdges(curve, x);
      const u = (x - curve[0][0]) / (curve[curve.length - 1][0] - curve[0][0]);
      const rise = Math.min((lower - upper) * .24, lift * Math.sin(Math.PI * u));
      const lid = lower - rise;
      const first = Math.max(upper + 1, lid - 15);
      for (let y = Math.ceil(first); y < lower + 17; y++) {
        const shift = rise * H(first, lid, y) * (1 - H(lid, lower + 17, y));
        const source = y - top + shift;
        const row = Math.floor(source), mix = source - row;
        const output = 4 * ((y - top) * width + x - left);
        const input = 4 * (row * width + x - left);
        for (let channel = 0; channel < 3; channel++) {
          pixels.data[output + channel] = original[input + channel] * (1 - mix)
            + original[input + 4 * width + channel] * mix;
        }
      }
    }
    ctx.putImageData(pixels, 0, 0);
    return {tile: patch.canvas, x: left - L.x, y: top - L.y};
  });
}

function createToothSmile(portrait, happyTile, openTile, gentle) {
  const left = 465, top = 380, width = 142, height = 81;
  const stamp = tile => {
    const patch = D(width, height);
    patch.context.drawImage(portrait, left, top, width, height, 0, 0, width, height);
    patch.context.drawImage(tile.tile, L.x + tile.x - left, L.y + tile.y - top);
    return patch.context.getImageData(0, 0, width, height);
  };
  const rest = stamp(happyTile).data, open = stamp(openTile).data;
  const frames = [];
  const seamPoints = lipShapes.happy.seam;
  function seamAt(x) {
    let index = 1;
    while (index < seamPoints.length-1 && seamPoints[index][0] < x) index++;
    const [x1,y1] = seamPoints[index-1], [x2,y2] = seamPoints[index];
    return y1+(y2-y1)*X((x-x1)/(x2-x1),0,1);
  }
  function sample(data,x,y,ch) {
    x=X(x-left,0,width-1.001); y=X(y-top,0,height-1.001);
    const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,at=4*(iy*width+ix)+ch;
    return (data[at]*(1-fx)+data[at+4]*fx)*(1-fy)
         + (data[at+4*width]*(1-fx)+data[at+4*width+4]*fx)*fy;
  }
  return level => {
    if (frames[level]) return frames[level];
    const frame=D(width,height), image=frame.context.createImageData(width,height);
    image.data.set(rest);
    for(let xx=1; xx<width-1; xx++) {
      const x=left+xx,center=534.5;
      // Taper to zero displacement outside the mouth patch.
      const xFade=H(0,18,xx)*H(0,18,width-xx);
      const sx=center+(x-center)/(1+(gentle ? .116 : .12)*xFade);
      const u=X((sx-495)/79,0,1), arch=Math.pow(Math.sin(Math.PI*u),.75);
      const lipMask=H(483,496,sx)*(1-H(573,586,sx));
      const seam=seamAt(sx);
      const smileEdge=411.7-3.9*u+5.0*(1-Math.pow(2*u-1,2));
      const upper=seam+(smileEdge-seam)*lipMask*(gentle ? .58 : 1);
      const gap=(gentle ? 9.6+level/14*7 : 15.5+level/14*10)*arch, lower=upper+gap;
      const fixedTop=top+1,fixedBottom=top+height-2;
      const toothMask=H(.075,.32,u)*(1-H(.68,.93,u));
      // Tiny variations in the edge and reflected light suggest teeth as a group.
      const join = gentle ? Math.pow(Math.max(0, Math.cos((sx - 535) * .56)), 7) : 0;
      const toothHeight = (gentle ? 7.3 - .8 * join : 4.8) * toothMask;
      for(let yy=1; yy<height-1; yy++) {
        const y=top+yy,pos=(yy*width+xx)*4;
        if(y>upper && y<lower) {
          // Sample the tongue and palate from this character's open-mouth atlas tile.
          const signed=2*u-1;
          const textureX=535+24*signed;
          const textureTop=413-2*signed+2.2*signed*signed;
          const textureBottom=434-2*signed-15*signed*signed;
          const depth=y-upper;
          const underTooth=X((depth-toothHeight)/Math.max(1,gap-toothHeight),0,1);
          const textureY=textureTop+(textureBottom-textureTop)*underTooth;
          const tooth=H(.2,1.35,depth)*(1-H(toothHeight-.7,toothHeight+.65,depth));
          const toothLight=H(.4,2.0,depth)*(.62+.38*arch)*(1-.16*join);
          const ivory=[220+28*toothLight,189+46*toothLight,182+45*toothLight];
          const tongueEdge=.54+.28*signed*signed;
          const tongue=H(tongueEdge-.13,tongueEdge+.12,underTooth)*(.40+.48*arch);
          const palate=[125+35*underTooth,55+19*underTooth,61+18*underTooth];
          const rim=Math.min(1,depth,lower-y);
          for(let ch=0;ch<3;ch++) {
            const tissue=palate[ch]*(1-tongue)+sample(open,textureX,textureY,ch)*tongue;
            const inner=tissue*(1-tooth)+ivory[ch]*tooth;
            image.data[pos+ch]=sample(rest,sx,seam,ch)*(1-rim)+inner*rim;
          }
        } else {
          const sy=y<=upper
            ? fixedTop+(y-fixedTop)*(seam-fixedTop)/(upper-fixedTop)
            : fixedBottom-(fixedBottom-y)*(fixedBottom-seam)/(fixedBottom-lower);
          const yFade=H(0,14,yy)*H(0,12,height-yy);
          for(let ch=0;ch<3;ch++) image.data[pos+ch]=sample(rest,x+(sx-x)*yFade,sy,ch);
        }
      }
    }
    frame.context.putImageData(image,0,0);
    return frames[level]={tile:frame.canvas,x:left-L.x,y:top-L.y};
  };
}

// Each eye stays inside the original painted lids. Re-map the eye in lid-relative
// coordinates so the brown iris and its existing catchlight move together.
const shyEyeBounds=[
  [[430,302,302],[435,296,306],[443,289,309.5],[452,284,312],[463,282,312],[474,284,311],[484,290,309],[491,297,307],[498,305,305]],
  [[566,303,303],[571,292.5,302.5],[579,282.5,303],[587,277,303],[596,274,302.5],[605,274,301.5],[615,278,298.5],[623,282,294.5],[629,288,288]]
];
function shyLidEdges(curve,x){
  let i=1;
  while(i<curve.length-1&&curve[i][0]<x) i++;
  const a=curve[i-1],b=curve[i],t=X((x-a[0])/(b[0]-a[0]),0,1);
  return [a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];
}
function sampleShyPixel(data,width,height,x,y,channel){
  x=X(x,0,width-1.001);y=X(y,0,height-1.001);
  const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
  const at=(iy*width+ix)*4+channel;
  return (data[at]*(1-fx)+data[at+4]*fx)*(1-fy)
       +(data[at+4*width]*(1-fx)+data[at+4*width+4]*fx)*fy;
}
function shyWarmth(original){
  const layer=D(L.width,L.height),ctx=layer.context;
  const pixels=ctx.createImageData(L.width,L.height),rgba=pixels.data;
  const gaussian=(x,y,rx,ry)=>Math.exp(-1.8*((x/rx)**2+(y/ry)**2));
  for(let yy=79;yy<169;yy++)for(let xx=0;xx<L.width;xx++){
    const x=L.x+xx,y=L.y+yy,at=(yy*L.width+xx)*4;
    const cheekAxis=340-(x-454)*.066;
    const skin=H(132,202,original[at])*H(75,154,original[at+1]);
    const field=.41*gaussian(x-455,y-cheekAxis,56,27)+.40*gaussian(x-608,y-cheekAxis,54,26)
        +.158*gaussian(x-531,y-cheekAxis,60,21)+.17*gaussian(x-536,y-358,25,17);
    const amount=field*skin*H(0,18,xx)*H(0,18,L.width-xx);
    // Keep the small painted highlight on the bridge of her nose.
    const sheen=1-.68*H(225,251,original[at+1]);
    rgba[at]=241;rgba[at+1]=104;rgba[at+2]=115;rgba[at+3]=255*amount*sheen;
  }
  ctx.putImageData(pixels,0,0);
  ctx.save();ctx.translate(-L.x,-L.y);ctx.lineCap="round";
  for(const [cx,cy,half,count] of [[455,339,32,13],[608,329,30,12],[528,336,12,5]]){
    const subtle=count===5;
    for(let n=0;n<count;n++){
      const t=n/(count-1),edge=Math.sin(Math.PI*(.06+.88*t));
      const x=cx+half*(2*t-1)+.55*Math.sin(n*2.2);
      const y=cy-.06*(x-cx)+1.6*Math.sin(n*2.47+.4);
      const len=(subtle?4.6:5.5)+(subtle?2:6)*edge+.7*Math.cos(n*3.2);
      const stroke=ctx.createLinearGradient(x-1,y-len*.5,x+1,y+len*.5);
      const alpha=(subtle?.10:.23)*(.35+.65*edge);
      stroke.addColorStop(0,"rgba(169,70,83,0)");
      stroke.addColorStop(.48,`rgba(169,70,83,${alpha})`);
      stroke.addColorStop(1,"rgba(183,72,83,0)");
      ctx.strokeStyle=stroke;ctx.lineWidth=subtle?.72:.9;
      ctx.beginPath();ctx.moveTo(x-len*.16,y-len*.5);ctx.lineTo(x+len*.16,y+len*.5);ctx.stroke();
    }
  }
  ctx.restore();
  return layer.canvas;
}
function createShyPortrait(portrait,mouthTile){
  const region=D(L.width,L.height),ctx=region.context;
  ctx.drawImage(portrait,L.x,L.y,L.width,L.height,0,0,L.width,L.height);
  const painted=ctx.getImageData(0,0,L.width,L.height),original=painted.data.slice();
  for(const curve of shyEyeBounds){
    const left=curve[0][0],right=curve[curve.length-1][0];
    for(let x=left+1;x<right;x++){
      const u=(x-left)/(right-left), [upper,lower]=shyLidEdges(curve,x);
      const offset=7.1*H(.015,.22,u)*(1-H(.78,.99,u));
      const [sourceTop,sourceBottom]=shyLidEdges(curve,x+offset);
      for(let y=Math.ceil(upper);y<lower;y++){
        const blend=H(0,2.35,y-upper)*H(0,2.2,lower-y);
        const sx=x+offset;
        // Translate both iris discs rigidly. Close to the lid, sample the last
        // interior row; stretching the iris to fit would make the far eye lean.
        const sy=X(y+1.5,sourceTop+1.65,Math.max(sourceTop+1.65,sourceBottom-1.6));
        const at=((y-L.y)*L.width+x-L.x)*4;
        for(let c=0;c<3;c++)painted.data[at+c]=original[at+c]*(1-blend)+blend*
          sampleShyPixel(original,L.width,L.height,sx-L.x,sy-L.y,c);
      }
    }
  }
  ctx.putImageData(painted,0,0);
  ctx.save();ctx.translate(-L.x,-L.y);
  for(const [x,y] of [[454.6,307.7],[586.3,299.2]]){
    // A small warm reflection along the lower iris, within the existing lid.
    ctx.save();ctx.translate(x,y);ctx.rotate(-.16);ctx.scale(2.55,1.05);
    const glint=ctx.createRadialGradient(0,0,0,0,0,1);
    glint.addColorStop(0,"rgba(255,241,221,.83)");glint.addColorStop(.40,"rgba(255,231,205,.52)");
    glint.addColorStop(1,"rgba(252,224,197,0)");
    ctx.fillStyle=glint;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  ctx.restore();
  const out=D(mouthTile.tile.width,mouthTile.tile.height),mouth=out.context;
  const width=out.canvas.width,height=out.canvas.height;
  const mx=L.x+mouthTile.x,my=L.y+mouthTile.y;
  mouth.drawImage(portrait,mx,my,width,height,0,0,width,height);
  mouth.drawImage(mouthTile.tile,0,0);
  const mouthImage=mouth.getImageData(0,0,width,height),rest=mouthImage.data.slice();
  // Compress the original painted lips into a small, slightly uneven smile.
  for(let yy=1;yy<height-1;yy++)for(let xx=1;xx<width-1;xx++){
    const x=xx+mx,y=yy+my;
    const mask=H(0,18,xx)*H(0,17,width-xx)*H(0,15,yy)*H(0,14,height-yy);
    const u=X((x-506)/62,0,1);
    const sx=x+(535+(x-537)/.77-x)*mask;
    const bend=1.7+2.7*u-6.8*Math.sin(Math.PI*u)**2;
    const sy=y+(418+(y-418-bend)/.89-y)*mask;
    const at=4*(yy*width+xx);
    for(let c=0;c<3;c++)mouthImage.data[at+c]=sampleShyPixel(rest,width,height,sx-mx,sy-my,c);
  }
  mouth.putImageData(mouthImage,0,0);
  return {face:region.canvas,warmth:shyWarmth(original),mouth:{tile:out.canvas,x:mouthTile.x,y:mouthTile.y}};
}

// Coordinates are in the registered portrait. Taper the atlas's round pools
// into the lower lids, keeping the original iris, lashes and raised brow.
function softenCryEye(eye, side, portrait) {
  const {width,height}=eye.tile;
  const frame=D(width,height);
  const original=eye.tile.getContext("2d").getImageData(0,0,width,height);
  // Sample the painted skin beneath feathered atlas edges as well as the lid.
  frame.context.drawImage(portrait,eye.x+L.x,eye.y+L.y,width,height,0,0,width,height);
  frame.context.drawImage(eye.tile,0,0);
  const painted=frame.context.getImageData(0,0,width,height).data;
  const out=frame.context.createImageData(width,height);
  out.data.set(original.data);
  const cx=side?596:461, cy=side?308:314;
  for(let ix=0;ix<width;ix++){
    const x=ix+eye.x+L.x, u=(x-cx)/37;
    const lid=cy-4.5*u*u-(side?4.2:.6)*u;
    const amount=1-H(.70,1.11,Math.abs(u));
    if(!amount)continue;
    for(let iy=1;iy<height-1;iy++){
      const y=iy+eye.y+L.y, d=y-lid;
      // Lift the lower edge a little. Compress the taller painted tear beads
      // vertically, then ease into the original cheek before the tile edge.
      const shift=amount*(2.4*H(-16,-3,d)+4.8*H(-1,7,d))*(1-H(10,25,d));
      if(!shift)continue;
      const sy=Math.min(height-1,iy+shift), lo=Math.floor(sy), mix=sy-lo;
      const at=4*(iy*width+ix), src=4*(lo*width+ix), next=Math.min(src+4*width,original.data.length-4);
      for(let ch=0;ch<3;ch++){
        out.data[at+ch]=painted[src+ch]*(1-mix)+painted[next+ch]*mix;
      }
    }
  }
  frame.context.putImageData(out,0,0);
  return {tile:frame.canvas,x:eye.x,y:eye.y};
}

function softenCryMouth(mouth) {
  const {width,height}=mouth.tile, frame=D(width,height);
  const original=mouth.tile.getContext("2d").getImageData(0,0,width,height);
  const out=frame.context.createImageData(width,height);
  out.data.set(original.data);
  for(let ix=0;ix<width;ix++){
    const x=ix+mouth.x+L.x;
    const side=Math.abs(x-535);
    const lift=(x<535?5.0:4.65)*H(5,26,side)*(1-H(29,45,side));
    for(let iy=1;iy<height-1;iy++){
      const y=iy+mouth.y+L.y;
      const sy=iy+lift*(1-H(6,21,Math.abs(y-418)));
      if(sy===iy)continue;
      const at=4*(iy*width+ix);
      for(let ch=0;ch<3;ch++)out.data[at+ch]=sampleShyPixel(original.data,width,height,ix,sy,ch);
    }
  }
  frame.context.putImageData(out,0,0);
  return {tile:frame.canvas,x:mouth.x,y:mouth.y};
}

function drawCrySheen(ctx) {
  ctx.save();
  ctx.translate(-L.x,-L.y);
  ctx.lineCap="round";
  // An uneven reflection under the eye, and a thin wet track on one cheek.
  // Both stay attached to the face as it turns, including during blinks.
  const track=ctx.createLinearGradient(600,311,598,345);
  track.addColorStop(0,"rgba(255,245,231,.08)");
  track.addColorStop(.24,"rgba(255,249,235,.34)");
  track.addColorStop(.52,"rgba(255,249,235,.13)");
  track.addColorStop(.87,"rgba(255,249,235,.31)");
  track.addColorStop(1,"rgba(255,249,235,0)");
  ctx.strokeStyle=track;ctx.lineWidth=1.65;
  ctx.beginPath();ctx.moveTo(601.5,311);ctx.bezierCurveTo(600.7,321,597.4,331,598.3,344);ctx.stroke();
  ctx.fillStyle="rgba(255,248,235,.51)";
  ctx.beginPath();ctx.ellipse(598.4,340.8,1.05,1.85,.10,0,2*Math.PI);ctx.fill();
  ctx.restore();
}

function createSpeakingMouth(portrait, emotion, restingTile) {
  const shape = lipShapes[emotion] || lipShapes.neutral;
  const left = 484, top = 395, width = 106, height = 56;
  const rest = D(width, height);
  rest.context.drawImage(portrait, left, top, width, height, 0, 0, width, height);
  if (restingTile) {
    rest.context.drawImage(restingTile.tile, L.x + restingTile.x - left, L.y + restingTile.y - top);
  }
  const pixels = rest.context.getImageData(0, 0, width, height);
  const original = pixels.data;
  const cache = [];
  const knots = shape.seam;
  const first = knots[0][0], last = knots[knots.length - 1][0];
  const columns = [];
  for (let x = first + 1, segment = 1; x < last; x++) {
    while (x > knots[segment][0]) segment++;
    const [ax, ay] = knots[segment - 1], [bx, by] = knots[segment];
    const estimate = ay + (by - ay) * (x - ax) / (bx - ax) - top;
    // Follow subpixel differences between the four outfit and pose paintings.
    const col = x - left, row = Math.round(estimate);
    let weight = 0, position = 0;
    for (let y = row - 2; y <= row + 2; y++) {
      const offset = 4 * (width * y + col);
      const darkness = Math.max(0, 142 - (original[offset] * .3 + original[offset + 1] * .7));
      weight += darkness * darkness;
      position += y * darkness * darkness;
    }
    const seam = weight ? .35 * estimate + .65 * position / weight : estimate;
    const u = (x - first) / (last - first);
    columns.push({ col, seam, strength: Math.pow(Math.sin(Math.PI * u), 1.45) });
  }

  return function frame(level) {
    if (cache[level]) return cache[level];
    const output = D(width, height);
    const image = output.context.createImageData(width, height);
    const data = image.data;
    data.set(original);
    for (const { col, seam, strength } of columns) {
      const gap = level / 14 * shape.opening * strength;
      const upper = seam - .22 * gap, lower = seam + .78 * gap;
      const start = seam - 12, end = seam + 25;
      for (let y = Math.ceil(start); y < end; y++) {
        const index = 4 * (y * width + col);
        if (y > upper && y < lower) {
          const depth = (y - upper) / gap;
          const light = H(.25, .95, depth) * (.55 + .45 * strength);
          const rim = Math.min(1, (y - upper) / .85, (lower - y) / .85);
          // Warm burgundy shadow and reflected rose light from the painted mouth.
          const shade = [119 + 81 * light, 47 + 62 * light, 52 + 54 * light];
          const seamIndex = 4 * (Math.round(seam) * width + col);
          for (let ch = 0; ch < 3; ch++) {
            data[index + ch] = original[seamIndex + ch] * (1 - rim) + shade[ch] * rim;
          }
        } else {
          // Inverse-map the original lips. Both edges of the patch and both corners stay fixed.
          const sourceY = y <= upper
            ? start + (y - start) * (seam - start) / (upper - start)
            : end - (end - y) * (end - seam) / (end - lower);
          const lo = Math.floor(sourceY), mix = sourceY - lo;
          const from = 4 * (lo * width + col);
          for (let ch = 0; ch < 3; ch++) {
            data[index + ch] = original[from + ch] * (1 - mix) + original[from + width * 4 + ch] * mix;
          }
        }
      }
    }
    output.context.putImageData(image, 0, 0);
    return cache[level] = { tile: output.canvas, x: left - L.x, y: top - L.y };
  };
}

// A short open/close gesture spans a pair of characters. Stops and commas get a resting beat.
function makeSpeechBeats(line) {
  const parts = line.match(/[、。，．！？!?…\s]+|[^、。，．！？!?…\s]{1,2}/gu) || [];
  const beats = [];
  let units = 0, charIndex = 0;
  for (const part of parts) {
    const pause = /^[、。，．！？!?…\s]/u.test(part);
    const length = pause ? (/[。．！？!?…]/u.test(part) ? 2.8 : 1.8) : (part.length === 1 ? 1.45 : 2);
    const code = part.charCodeAt(0);
    const peak = pause ? 0 : (.67 + .33 * ((code * 7 + beats.length * 3) % 17) / 16);
    beats.push({ start: units, end: units + length, peak, charIndex, chars: part.length });
    units += length;
    charIndex += part.length;
  }
  const seconds = Math.min(10, Math.max(1.6, .095 * line.length));
  return { beats, rate: units / seconds };
}

function followSpeechBoundary(clock, event) {
  if (!Number.isInteger(event.charIndex) || event.charIndex < 0) return;
  const beat = clock.timing.beats.find(item => event.charIndex < item.charIndex + item.chars);
  if (!beat) return;
  clock.offset = beat.start + (beat.end - beat.start) * (event.charIndex - beat.charIndex) / beat.chars;
  clock.at = performance.now();
  const seconds = (clock.at - clock.started) / 1000;
  if (seconds > .35 && clock.offset > 0) clock.speed = X(clock.offset / seconds / clock.timing.rate, .55, 1.6);
}

function speechAperture(clock, now) {
  if (clock?.media) {
    const media=clock.media, amp=clock.amplitudes;
    if(media.paused || media.ended || media.readyState < 2 || !amp?.length) return 0;
    const position=media.currentTime/.04, bin=Math.floor(position), mix=position-bin;
    return ((amp[bin]||0)*(1-mix)+(amp[bin+1]||0)*mix)/100;
  }
  if (!clock) return 0;
  const timing = clock.timing;
  const seconds = Math.max(0, (now - clock.at) / 1000);
  const time = clock.offset + seconds * timing.rate * clock.speed;
  const beat = timing.beats.find(item => time < item.end);
  // Some Japanese system voices supply no word boundaries and read more slowly than the captions.
  if (!beat) return clock.native ? .42 * Math.pow(Math.sin(seconds * 9), 2) : 0;
  const phase = (time - beat.start) / (beat.end - beat.start);
  return beat.peak * H(0, .43, phase) * (1 - H(.45, 1, phase));
}

const portraitHeight=3302;
// Fit the complete painting in the space between the toolbar and the reply.
// When the mobile keyboard splits the stage, the reply sits to its right.
function fitFullBodyWindow(stage) {
  const toolbar = stage.querySelector(".stage-top");
  const bubble = stage.querySelector(".dialogue-bubble");
  function measure() {
    const bounds = stage.getBoundingClientRect();
    const originY = bounds.top + stage.clientTop;
    const controls = toolbar.getBoundingClientRect();
    const reply = bubble.getBoundingClientRect();
    const roomWidth = stage.clientWidth, roomHeight = stage.clientHeight;
    const start = controls.height ? Math.max(0, controls.bottom - originY) : 0;
    const replyX = reply.left - bounds.left - stage.clientLeft;
    const besideReply = reply.width && replyX > roomWidth * .30 && reply.top - originY < roomHeight * .5;
    const bottom = reply.height && !besideReply ? Math.max(0, roomHeight - (reply.top - originY)) : 0;
    stage.style.setProperty("--body-top", start + "px");
    stage.style.setProperty("--body-bottom", bottom + "px");
    stage.style.setProperty("--body-width", (besideReply ? replyX : roomWidth) + "px");
  }
  measure();
  const observer = new ResizeObserver(measure);
  for (const el of [stage, toolbar, bubble]) observer.observe(el);
  return () => {
    observer.disconnect();
    for (const key of ["top", "bottom", "width"]) stage.style.removeProperty("--body-" + key);
  };
}

function G(e,t,a){let r=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!r||r.getParameter(r.MAX_TEXTURE_SIZE)<portraitHeight)return null;let n=[],i=null,s=null,l=null,o=null,c=()=>{s&&r.deleteBuffer(s),l&&r.deleteBuffer(l),o&&r.deleteTexture(o),i&&r.deleteProgram(i),n.forEach(e=>r.deleteShader(e))};try{let d=(e,t)=>{let a=r.createShader(e);if(!a)throw Error("Portrait shader could not be allocated");if(n.push(a),r.shaderSource(a,t),r.compileShader(a),!r.getShaderParameter(a,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(a)||"Portrait shader compilation failed");return a},h=d(r.VERTEX_SHADER,`
      attribute vec2 aPosition;
      attribute vec2 aUV;
      varying vec2 vUV;
      void main() { gl_Position = vec4(aPosition, 0.0, 1.0); vUV = aUV; }
    `),u=d(r.FRAGMENT_SHADER,`
      precision mediump float;
      uniform sampler2D uTexture;
      varying vec2 vUV;
      void main() { gl_FragColor = texture2D(uTexture, vUV); }
    `);if(!(i=r.createProgram()))throw Error("Portrait program could not be allocated");if(r.attachShader(i,h),r.attachShader(i,u),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(r.getProgramInfoLog(i)||"Portrait program linking failed");if(r.useProgram(i),s=r.createBuffer(),l=r.createBuffer(),o=r.createTexture(),!s||!l||!o)throw Error("Portrait buffers could not be allocated");let m=new Float32Array(65*83*4),g=new Uint16Array(64*82*6),p=0;for(let e=0;e<82;e++)for(let t=0;t<64;t++){let a=65*e+t,r=a+1,n=a+64+1;g.set([a,r,n,r,n+1,n],p),p+=6}for(let[e,t]of(r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferData(r.ARRAY_BUFFER,m.byteLength,r.DYNAMIC_DRAW),["aPosition","aUV"].entries())){let a=r.getAttribLocation(i,t);if(a<0)throw Error(`Portrait attribute is missing: ${t}`);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,2,r.FLOAT,!1,16,8*e)}return r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,l),r.bufferData(r.ELEMENT_ARRAY_BUFFER,g,r.STATIC_DRAW),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.uniform1i(r.getUniformLocation(i,"uTexture"),0),r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),r.clearColor(0,0,0,0),{draw(n,i,l,handFrame){if(r.isContextLost())return null;let c=Math.min(window.devicePixelRatio||1,2),d=Math.max(1,Math.round(n.width*c)),h=Math.max(1,Math.round(n.height*c));if((e.width!==d||e.height!==h)&&(e.width=d,e.height=h,r.viewport(0,0,d,h)),r.clear(r.COLOR_BUFFER_BIT),"none"!==l){r.bindTexture(r.TEXTURE_2D,o);let e="body"===l;r.texSubImage2D(r.TEXTURE_2D,0,e?0:L.x,e?0:L.y,r.RGBA,r.UNSIGNED_BYTE,e?t:a)}
if(handFrame && l!=="body"){
  r.bindTexture(r.TEXTURE_2D,o);
  r.texSubImage2D(r.TEXTURE_2D,0,waveBox.x,waveBox.y,r.RGBA,r.UNSIGNED_BYTE,handFrame);
}
let u=0;for(let e=0;e<=82;e++)for(let t=0;t<=64;t++){let a=t/64,sourceY=e<=80?1536*e/80:e===81?1550:portraitHeight,r=sourceY/portraitHeight,[s,l]=function(e,t,a){if(a.reduced)return[e,t];let r=1-H(1080,1550,t),n=1-H(505,990,t);let i=e-530,s=t-610,l=(1-H(25,88,Math.min(Math.abs(e-347),Math.abs(e-723))))*H(505,930,t)*(1-H(1010,1135,t));
if(a.arm){
  const shoulder=H(635,738,e)*H(465,572,t);
  n*=1-Math.max(H(754,830,e)*H(385,455,t),shoulder);
  l*=1-shoulder*H(714,768,e);
}return[e-(t-1190)*a.bodyRoll*r+(-s*a.headRoll+a.turn)*n+l*a.hair,t+(e-520)*a.bodyRoll*r+(i*a.headRoll+a.nod)*n-a.breath*r]}(1024*a,sourceY,i);m[u++]=(n.x+s*n.scale)/n.width*2-1,m[u++]=1-(n.y+l*n.scale)/n.height*2,m[u++]=a,m[u++]=r}return r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferSubData(r.ARRAY_BUFFER,0,m),r.drawElements(r.TRIANGLES,g.length,r.UNSIGNED_SHORT,0),e},dispose:c}}catch(e){return c(),console.warn("Portrait mesh unavailable; using the Canvas renderer.",e),null}}const outfitRig=Object.fromEntries(Object.entries({"uniform":{"base":"uniform"},"stage":{"base":"stage"},"sailor":{"base":"uniform","edge":[[562,799],[579,812],[592,818],[600,819.5],[610,820.5],[620,820.7],[632,822.8],[642,825],[653,828.6],[662,833],[674,838],[688,844],[700,848],[716,848],[729,860],[747,879]],"registration":[1.12,16.9]},"maid":{"base":"uniform","wrist":[882,703],"edge":[[518,804],[529,808],[539,812],[551,814],[562,816],[575,817],[589,821],[600,822],[620,822],[630,823],[640,825],[650,829],[660,834],[670,837],[680,843],[690,846],[700,847],[710,846],[720,845],[730,843],[747,840]],"ruffleTransform":[0.8,0,-0.26,1.075,38.66,-28.575]}}).map(([key,{base,...overrides}])=>[key,Object.keys(overrides).length?{...F[base],...overrides}:F[base]]));let V={"uniform":{"label":"ブレザー","portrait":"/reona-room/wardrobe/uniform.webp?v=6eb46dd093","wave":"/reona-room/wardrobe/uniform-wave.webp?v=db527665cf","shy":"/reona-room/wardrobe/uniform-shy.webp?v=c09da0ce11","stageSmile":"/reona-room/wardrobe/uniform-stage-smile.webp?v=d0f8a52d32"},"stage":{"label":"ステージ衣装","portrait":"/reona-room/wardrobe/stage.webp?v=7196ed27d1","wave":"/reona-room/wardrobe/stage-wave.webp?v=5fb5b29a6e","shy":"/reona-room/wardrobe/stage-shy.webp?v=f9687ad9e2","stageSmile":"/reona-room/wardrobe/stage-stage-smile.webp?v=05cfc0b8f6"},"sailor":{"label":"セーラー服","portrait":"/reona-room/wardrobe/sailor.webp?v=5f50501c7c","wave":"/reona-room/wardrobe/sailor-wave.webp?v=13329d71c5","shy":"/reona-room/wardrobe/sailor-shy.webp?v=eb716da29d","stageSmile":"/reona-room/wardrobe/sailor-stage-smile.webp?v=8997246a52"},"maid":{"label":"メイド服","portrait":"/reona-room/wardrobe/maid.webp?v=cfa6aa0aec","wave":"/reona-room/wardrobe/maid-wave.webp?v=654b81091c","shy":"/reona-room/wardrobe/maid-shy.webp?v=71039d1e61","stageSmile":"/reona-room/wardrobe/maid-stage-smile.webp?v=27ee5040f0"}},Y="reona-room.outfit",$=new Map;function q(e){let t=$.get(e);if(t)return t;let a=new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(`画像を読み込めませんでした (${e})`)),r.src=e}).catch(t=>{throw $.delete(e),t});return $.set(e,a),a}async function W(key) {
  const outfit = V[key];
  const [portrait, wave, faces] = await Promise.all([
    q(outfit.portrait), q(outfit.wave), q("/reona-room/wardrobe/faces.webp?v=17f5f4a409")
  ]);
  // A live cheer only lasts as long as the line, so warm its image cache.
  if (key === "stage") q(outfit.stageSmile).catch(() => {});
  return {outfit: key, portrait, wave, faces, retryAfter: {}};
}

function bodyForEmotion(paintings, emotion) {
  if (emotion === "stageSmileClosed") emotion = "stageSmile";
  if (emotion === "wave") return paintings.wave;
  if (emotion !== "shy" && emotion !== "stageSmile") return paintings.portrait;
  if (paintings[emotion]) return paintings[emotion];
  // Load only the selected pose. A late response belongs to its original outfit.
  if (performance.now() >= (paintings.retryAfter[emotion] ?? 0)) {
    paintings.retryAfter[emotion] = Infinity;
    q(V[paintings.outfit][emotion]).then(image => {
      paintings[emotion] = image;
    }, () => {
      paintings.retryAfter[emotion] = performance.now() + 5000;
    });
  }
  return paintings.portrait;
}
// The two plates contain the same photographed plaque at these source coordinates.
function frameBudokan(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const controls = stage.querySelectorAll(".stage-top > fieldset, .room-display-trigger, .stage-top > button");

  function update() {
    const width = stage.clientWidth, height = stage.clientHeight;
    const wide = width >= height * .72;
    const plate = wide
      ? {width: 3254, height: 1210, center: 1608, top: 209}
      : {width: 1254, height: 1820, center: 608, top: 129};
    const scale = Math.max(width / plate.width, height / (plate.height - plate.top),
      wide ? Math.min(width / 1150, 1.25) : Math.min(width / 720, Math.max(.55, height / 1550)));
    const photoWidth = plate.width * scale;
    const halfPlaque = 87 * scale;
    const top = 4;
    const gap = 5;
    const origin = stage.getBoundingClientRect().left + stage.clientLeft;
    const rect = portrait.getBoundingClientRect();
    const stageTop = stage.getBoundingClientRect().top + stage.clientTop;
    const headX = rect.left - origin + rect.width / 2;
    const headRadius = Math.min(rect.width * .115, rect.height * .10);
    const head = [headX - headRadius, headX + headRadius];
    const preferred = width * .36;
    const minCenter = Math.max(halfPlaque + gap, width - (plate.width - plate.center) * scale);
    const maxCenter = Math.min(width - halfPlaque - gap, plate.center * scale);
    const occupied = rect.top - stageTop + 24 > top + 77 * scale ? [] : [head];
    for (const el of controls) {
      if (!el.offsetWidth || getComputedStyle(el).visibility === "hidden") continue;
      const bounds = el.getBoundingClientRect();
      if (bounds.top - stageTop < top + 77 * scale) occupied.push([bounds.left - origin, bounds.right - origin]);
    }

    // Pan only the photograph. Try the preferred crop and the edges of the
    // fixed controls, including narrow gaps where the plaque is partly visible.
    const candidates = [preferred, ...occupied.flatMap(([left, right]) =>
      [left - halfPlaque - gap, right + halfPlaque + gap])];
    let center = preferred;
    let bestCost = Infinity;
    for (const x of candidates) {
      const candidate = Math.max(minCenter, Math.min(maxCenter, x));
      let overlap = 0;
      for (const [left, right] of occupied) {
        overlap += Math.max(0, Math.min(candidate + halfPlaque, right) - Math.max(candidate - halfPlaque, left));
      }
      const clipping = Math.max(0, 296 * scale - candidate, candidate + 306 * scale - width);
      const cost = 5 * overlap + Math.abs(candidate - preferred) + clipping;
      if (cost < bestCost) {
        center = candidate;
        bestCost = cost;
      }
    }
    stage.toggleAttribute("data-wide-budokan", wide);
    stage.style.setProperty("--budokan-size", photoWidth + "px");
    stage.style.setProperty("--budokan-x", (center - plate.center * scale) + "px");
    stage.style.setProperty("--budokan-y", (top - plate.top * scale) + "px");
  }

  update();
  const observer = new ResizeObserver(update);
  for (const el of [stage, portrait, ...controls]) observer.observe(el);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-wide-budokan");
    for (const key of ["size", "x", "y"]) stage.style.removeProperty("--budokan-" + key);
  };
}

function frameChristmasLive(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const expanded = stage.closest(".room").classList.contains("room-focus");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    // Coordinates on a 900 × 675 copy of the photo. Its projected face is at x=358.
    const scale = Math.max(w / 900, h / 675);
    const photoW = 900 * scale, photoH = 675 * scale;
    const body = portrait.getBoundingClientRect();
    let x, y;
    if (body.width < w * .65) {
      // In the short landscape layout the character occupies the left column.
      x = 0;
      y = (h - photoH) * .34;
    } else if (w < h * .84) {
      // Show the right-hand end of the ribbon beside the shoulder on narrow stages.
      const tall = w < h * .60;
      const target = tall ? .71 : .755;
      x = Math.max(w - photoW, Math.min(0, w * target - 358 * scale));
      y = tall ? 0 : -70 * scale;
      if (tall && expanded) y = 45 * scale;
    } else {
      // Place the projected face behind the left shoulder at the normal cover scale.
      const center = body.left + body.width / 2 - stage.getBoundingClientRect().left - stage.clientLeft;
      const shoulder = Math.min(body.width, body.height * .81) * .342;
      x = Math.min(0, center - shoulder - 358 * scale);
      y = (h - photoH) / 2;
    }
    stage.style.setProperty("--christmas-x", x + "px");
    stage.style.setProperty("--christmas-y", y + "px");
    // Continue only the exposed outer edge of the same photograph into the margin.
    const right = x + photoW, bottom = y + photoH;
    const edge = y > .5 ? "top" : bottom < h - .5 ? "bottom" : right < w - .5 ? "right" : "";
    if (edge) stage.dataset.christmasEdge = edge;
    else delete stage.dataset.christmasEdge;
    const gap = Math.max(0, y, h - bottom, w - right);
    stage.style.setProperty("--christmas-gap", Math.ceil(gap) + "px");
    const edgeHeight = edge === "bottom" ? photoH * 8 : photoH;
    stage.style.setProperty("--christmas-edge-size", photoW + "px " + edgeHeight + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    delete stage.dataset.christmasEdge;
    for (const name of ["x", "y", "gap", "edge-size"]) stage.style.removeProperty("--christmas-" + name);
  };
}

const roomBackgroundOptions = [["default", "標準"], ["tower-records", "タワレコ"], ["tif", "TIF"], ["budokan", "武道館"], ["christmas-live", "クリスマスライブ"], ["rui", "月夜の部屋"], ["kanon", "ピンクのドレッサー"], ["iroha", "夕暮れの部屋"], ["rena", "ライブハウスの舞台裏"]];
function K({outfit:e,emotion:t,speaking:a,reactionId:i,photoLean=0,fullBody,speechClock:clock,onReady:s,onTouch:l}){let o=(0,n.useRef)(null),c=(0,n.useRef)({emotion:t,speaking:a,reactionId:i});c.current={emotion:t,speaking:a,reactionId:i,photoLean,clock,fullBody};let d=(0,n.useRef)(null),[h,u]=(0,n.useState)(null),[m,g]=(0,n.useState)(!1),[p,x]=(0,n.useState)(0);(0,n.useEffect)(()=>()=>{d.current?.dispose(),d.current=null},[]),(0,n.useEffect)(()=>{if(!e)return;let t=!0;return g(!1),W(e).then(a=>{t&&o.current&&(d.current?d.current.setOutfit(a):d.current=function(e,t,a){let r=e.getContext("2d",{alpha:!0});if(!r)throw Error("キャラクターを表示できませんでした。");let n=t,i=function(e,t){let{canvas:a,context:r}=D(1024,portraitHeight),n=D(L.width,L.height),i=t.naturalWidth/4,s=t.naturalHeight/2;function l(e,a){let{rx:n,ry:o}=a,c=a.x-n,d=a.y-o,{canvas:h,context:u}=D(2*n,2*o),[m,g,p,x,f,v]=U[e],b=m*x-g*p;u.save(),u.translate(530-c,325-d),u.transform(x/b,-p/b,-g/b,m/b,0,0),u.translate(-f-e%4*i,-v-Math.floor(e/4)*s),u.drawImage(t,0,0),u.restore();let w=u.getImageData(0,0,h.width,h.height);for(let e=3;e<w.data.length;e+=4)w.data[e]>240&&(w.data[e]=255);u.putImageData(w,0,0);u.globalCompositeOperation="destination-in",u.translate(n,o),u.scale(n,o);let E=u.createRadialGradient(0,0,0,0,0,1);return E.addColorStop(.8,"#fff"),E.addColorStop(1,"#fff0"),u.fillStyle=E,u.fillRect(-1,-1,2,2),{tile:h,x:c-L.x,y:d-L.y}}let o=e=>k.map(t=>l(e,t)),c={blink:o(1),happy:o(3),angry:o(4),cry:o(7)},d=C.map(e=>l(2,e)),h=U.map((e,t)=>l(t,P)),cryPortraits=new WeakMap,cryMouth=softenCryMouth(h[7]),stageEyes=c.happy.map(liftStageSmileEye),smilingEyes=new WeakMap,shyPortraits=new WeakMap,speakingPoses=new WeakMap,m=e=>n.context.drawImage(e.tile,e.x,e.y),g=null,p="",previousEmotion=null,transitionStart=null,transitionFace=null,motionPreference=matchMedia("(prefers-reduced-motion: reduce)");return{canvas:a,face:n.canvas,paint(t,i,s,l=i,o=e){let x=o!==g,f=[i>=.35,l>=.35],v=Math.round(14*Math.min(1,Math.max(0,s))),b=`${t}/${f[0]}/${f[1]}/${v}`;const now=performance.now();
if (t!==previousEmotion || x) {
  transitionStart=null;
  if (!x && !motionPreference.matches && (["happyTeeth","stageSmile","stageSmileClosed"].includes(t)||["happyTeeth","stageSmile","stageSmileClosed"].includes(previousEmotion)||t==="shy"||previousEmotion==="shy")) {
    transitionFace??=D(L.width,L.height);
    transitionFace.context.clearRect(0,0,L.width,L.height);
    transitionFace.context.drawImage(n.canvas,0,0);
    transitionStart=now;
  }
  previousEmotion=t;
}
const leavingAlpha=transitionStart===null||motionPreference.matches?0:1-H(0,135,now-transitionStart);
if (transitionStart!==null) {
  if (leavingAlpha>0) b+="/transition/"+Math.ceil(leavingAlpha*16);
  else transitionStart=null;
}
if(!x&&b===p)return"none";p=b,g=o,x&&(r.clearRect(0,0,a.width,a.height),r.drawImage(o,0,0));let{x:w,y:E,width:y,height:j}=L;n.context.clearRect(0,0,y,j),n.context.drawImage(o,w,E,y,j,0,0,y,j);
let shyPortrait=null;
if(t==="shy"){
  shyPortrait=shyPortraits.get(o);
  if(!shyPortrait){shyPortrait=createShyPortrait(o,h[2]);shyPortraits.set(o,shyPortrait);}
  n.context.clearRect(0,0,y,j);n.context.drawImage(shyPortrait.face,0,0);
}
let cryEyes;
if(t==="cry"){
  cryEyes=cryPortraits.get(o);
  if(!cryEyes){cryEyes=c.cry.map((eye,side)=>softenCryEye(eye,side,o));cryPortraits.set(o,cryEyes);}
}
const gentle = t === "happyTeeth";
const closedSmile = t === "stageSmileClosed";
const liveSmile = t === "stageSmile" || closedSmile;
if (gentle || t === "stageSmile") {
  let variants = smilingEyes.get(o);
  if (!variants) { variants = new Map(); smilingEyes.set(o, variants); }
  if (!variants.has(t)) variants.set(t, openSmileEyes(o, gentle ? 2.8 : 5.2));
  variants.get(t).forEach(m);
}
if (liveSmile) {
  n.context.save();n.context.globalAlpha=.36;n.context.translate(0,-2);
  d.forEach(m);n.context.restore();
}
for(let e=0;e<2;e++)closedSmile?m(stageEyes[e]):"happy"===t?m(c.happy[e]):f[e]?m(c.blink[e]):"angry"===t?m(c.angry[e]):"cry"===t&&m(cryEyes[e]);if(t==="cry")drawCrySheen(n.context);if(shyPortrait)n.context.drawImage(shyPortrait.warmth,0,0);
const restingMouth = shyPortrait ? shyPortrait.mouth : t==="cry" ? cryMouth : O[t] ? h[O[t]] : null;
if (restingMouth) m(restingMouth);
if (v || liveSmile || gentle || t==="cry") {
  let poses = speakingPoses.get(o);
  if (!poses) { poses = new Map(); speakingPoses.set(o, poses); }
  const style = liveSmile ? "stageSmile" : t === "wave" ? "neutral" : t;
  let frames = poses.get(style);
  if (!frames) {
    frames = liveSmile || gentle ? createToothSmile(o, h[3], h[6], gentle) : createSpeakingMouth(o, style, restingMouth);
    poses.set(style, frames);
  }
  m(frames(t==="cry" ? 3+Math.round(v*11/14) : v));
}
if(leavingAlpha>0){
  n.context.save();n.context.globalCompositeOperation="destination-in";n.context.globalAlpha=1-leavingAlpha;
  n.context.fillStyle="#fff";n.context.fillRect(0,0,L.width,L.height);
  n.context.globalCompositeOperation="lighter";n.context.globalAlpha=leavingAlpha;
  n.context.drawImage(transitionFace.canvas,0,0);n.context.restore();
}
return r.clearRect(w,E,y,j),r.drawImage(n.canvas,w,E),x?"body":"face"}}}(n.portrait,n.faces),s=document.createElement("canvas"),l=document.createElement("canvas"),o=matchMedia("(prefers-reduced-motion: reduce)"),c=G(s,i.canvas,i.face),waveLayer=null,m=null,g=-1,p=0,x=!1,f=0,v=-1/0,b=0,w=0,E=-1/0,y=2.7,j=-1/0,R=0,N=0,T=0,M=0,S=0,I=0,_=0,V=!0,photoRoll=0;function Y(t){let a=e.getBoundingClientRect();a.width&&a.height&&(T=X((t.clientX-a.left)/a.width*2-1,-1,1),M=X((t.clientY-a.top)/a.height*2-1,-1,1))}let $=()=>{T=0,M=0},q=e=>{"mouse"!==e.pointerType&&$()},W=()=>{V=!0,E=-1/0},K=e=>{e.preventDefault(),c?.dispose(),c=null,u=null,V=!0},J=()=>{c=G(s,i.canvas,i.face),V=!0};let previousFullBody;function Q(t){var s,k,C,P,U,O,D,X;let G,Y,$,q,W;if(f=requestAnimationFrame(Q),document.hidden||t-v<(c?1e3/30-1:1e3/22-1))return;let K=Number.isFinite(v)?Math.min(.1,(t-v)/1e3):1/30;v=t,b+=K;let J=e.clientWidth,Z=e.clientHeight;if(J<1||Z<=40)return;let ee=a(),et=o.matches,ea="wave"===ee.emotion;
const targetRoll=et?0:ee.photoLean*.044;
photoRoll+=(targetRoll-photoRoll)*(1-Math.exp(-5*K));
g!==ee.reactionId&&(g=ee.reactionId,w=b),ea&&!x&&(p=b),x=ea;let er=1-Math.exp(-(7*K));S+=(T-S)*er,I+=(M-I)*er,_+=(S-_)*(1-Math.exp(-(2.6*K))),!et&&b>=y&&(j=b,R++,y=b+(R%7==0?.39:3.4+(1+Math.sin(1.71*R))*.88));let en=e=>{let t=(b-j-e)/.18;return!et&&t>0&&t<1?Math.sin(Math.PI*t):0};let ei=ee.speaking?speechAperture(ee.clock.current,t):0;N+=(ei-N)*(1-Math.exp(-K*(ei>N?29:23)));let es=bodyForEmotion(n,ee.emotion),el=i.paint(ee.emotion,en(0),N,en(.018),es),eo=Math.min(window.devicePixelRatio||1,2),ec=Math.round(J*eo),ed=Math.round(Z*eo),eh=e.width!==ec||e.height!==ed;if(previousFullBody!==ee.fullBody){V=true;previousFullBody=ee.fullBody;}if(et&&!V&&!eh&&"none"===el&&!(ea&&waveLayer&&waveLayer.angle!==0))return;V=!1,!m||es===m||eh||et||(l.width=e.width,l.height=e.height,l.getContext("2d")?.drawImage(e,0,0),E=b),m=es,eh&&(e.width=ec,e.height=ed,E=-1/0);let eu=et?1:H(0,.19,b-E),em=(G=Math.max(0,Math.min(J/1100,ee.fullBody?(Z-12)/portraitHeight:(Z-40)/1120)),{width:J,height:Z,scale:G,x:J/2-512*G,y:ee.fullBody?6:24}),eg=(s=b,k=b-w,C=ee.emotion,P=S,U=I,O=_,D=ea?outfitRig[n.outfit]:null,X=b-p,Y=H(0,.35,k),$="shy"===C?Y:0,q="happy"===C?Math.sin(9*k)*Math.exp(-(2.2*k)):0,W="angry"===C?Math.sin(12*k)*Math.exp(-(3*k)):0,{reduced:et,arm:D,angles:function(e,t=!1){if(t)return[0,0];let a=z(0,.75,e),r=2.8*e;return[.012*Math.sin(r)*a,.036*Math.sin(r-.38)*a]}(X,et),headRoll:.009*Math.sin(.59*s)+.022*P-.014*$+photoRoll,bodyRoll:.0023*Math.sin(.46*s)+.002*P,turn:5*P+2*W,nod:4*U+4*$-3*q,breath:3.2*Math.sin(1.4*s),hair:1.9*Math.sin(.96*s-.7)+(O-P)*7}),ep=null,handFrame=null;
if(ea){
  if(!waveLayer||waveLayer.pose!==es)waveLayer=makeWaveLayer(es,n.portrait,eg.arm);
  handFrame=waveLayer.paint(eg.angles[1]+2.25*eg.angles[0],i.canvas);
}else if(waveLayer){
  waveLayer=null;
}
try{ep=c?.draw(em,eg,el,handFrame)??null}catch{c?.dispose(),c=null}r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,ec,ed),r.globalAlpha=eu,ep?r.drawImage(ep,0,0):function(e,t,a,n,s){let l=i.canvas;r.save(),r.scale(s,s),r.translate(e.x,e.y),r.scale(e.scale,e.scale),t.reduced||(t.arm
  ? (r.translate(520,1190-t.breath),r.rotate(t.bodyRoll),r.translate(-520,-1190))
  : (r.translate(530+.65*t.turn,610+.65*t.nod-t.breath),r.rotate(.55*t.headRoll+t.bodyRoll),r.translate(-530,-610))),r.drawImage(l,0,0),r.restore()}(em,eg,es,el,eo),eu<1&&(r.globalCompositeOperation="lighter",r.globalAlpha=1-eu,r.drawImage(l,0,0),r.globalCompositeOperation="source-over"),r.globalAlpha=1}let Z=()=>{cancelAnimationFrame(f),v=-1/0,document.hidden||(V=!0,f=requestAnimationFrame(Q))};return e.addEventListener("pointerdown",Y),e.addEventListener("pointermove",Y),e.addEventListener("pointerup",q),e.addEventListener("pointerleave",$),e.addEventListener("pointercancel",$),s.addEventListener("webglcontextlost",K),s.addEventListener("webglcontextrestored",J),o.addEventListener("change",W),document.addEventListener("visibilitychange",Z),document.hidden||Q(performance.now()),{setOutfit(e){n=e,V=!0},dispose(){cancelAnimationFrame(f),e.removeEventListener("pointerdown",Y),e.removeEventListener("pointermove",Y),e.removeEventListener("pointerup",q),e.removeEventListener("pointerleave",$),e.removeEventListener("pointercancel",$),o.removeEventListener("change",W),document.removeEventListener("visibilitychange",Z),s.removeEventListener("webglcontextlost",K),s.removeEventListener("webglcontextrestored",J),c?.dispose()}}}(o.current,a,()=>c.current),u(e),s(e))}).catch(()=>{t&&g(!0)}),()=>{t=!1}},[e,p,s]);let f=!m&&(!h||h!==e),v=h?`${V[h].label}のれおな・${expressionFaceLabel(t)}`:"れおな";return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("div",{className:"portrait-window","aria-busy":f,children:(0,r.jsx)("canvas",{ref:o,className:"character-canvas",role:"img","aria-label":v,onClick:l})}),(m||f)&&(0,r.jsxs)("div",{className:h?"wardrobe-status":"character-loading",role:"status",children:[!h&&!m&&(0,r.jsx)("span",{className:"loading-ring"}),m?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{children:"衣装を読み込めませんでした。"}),(0,r.jsx)("button",{type:"button",onClick:()=>x(e=>e+1),children:"もう一度読み込む"})]}):(0,r.jsx)("span",{children:h?"着替え中…":"れおなに会う準備をしています…"})]})]})}let J=[{id:"encourage",title:"応援して",text:"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。",emotion:"happy"},{id:"tea",title:"ひと休み",text:"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。",emotion:"neutral"},{id:"meet",title:"またね",text:"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。",emotion:"wave"}],Q=[i.A,s.A,l.A,l.A,o.A,c.A,d.A,p.A],Z=[h.A,u.A,c.A],ee="来てくれてありがとう。今日はどんな話しよっか？";
const careTopics = [{"id":"danger","pattern":"死にたい|死のうと思|自殺したい|自分を傷つけたい|消えてしまいたい","emotion":"neutral","lines":["話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。"]},{"id":"listen","pattern":"聞いてほしい|聞いて欲しい|話を聞いて|話聞いて|ただ聞いて|ただ聴いて|聞いてくれる|相談にのって|相談に乗って|話してもいい","emotion":"neutral","lines":["うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。","もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。","ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。"]},{"id":"quiet","pattern":"言いたくない|話したくない|そっとして|黙って|静かにしたい|言葉にできない|言葉にならない","emotion":"neutral","lines":["うん。言葉はあとでいいよ。少し静かにしてようか。","わかった。今日はここで、ひと息つくだけにしよっか。","そっか。話したくなったところからでいいよ。"]},{"id":"relief","pattern":"少し楽にな|ちょっと楽にな|落ち着いてきた|少し落ち着いた|ほっとした|気が楽|安心した","emotion":"happy","lines":["そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。","よかった。今は次にやること、急いで決めなくていいね。","教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。"]},{"id":"pride","pattern":"頑張った|がんばった|やりきった|やり切った|やっとできた|褒めて|ほめて","emotion":"happy","lines":["おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。","それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？","今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。"]},{"id":"sleep","pattern":"眠れな|寝られな|寝れな|寝付けな|寝つけな|目がさえ|目が冴え","emotion":"neutral","lines":["眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。","明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？","まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。"]},{"id":"mistake","pattern":"失敗|ミスした|ミスしちゃ|しくじ|やらかし|うまくいかな|上手くいかな|自分を責め|自己嫌悪","emotion":"neutral","lines":["うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。","悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。","今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。"]},{"id":"lonely","pattern":"孤独|ひとりぼっち|一人ぼっち|寂し|淋し|さびし|さみし|誰にも会え|だれにも会え","emotion":"neutral","lines":["そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？","来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？","ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。"]},{"id":"overload","pattern":"いっぱいいっぱい|余裕がない|余裕ない|手一杯|パンクしそう|やることが多|やること多|何から手を|何も手につか|忙しすぎ","emotion":"neutral","lines":["いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？","頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。","いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？"]},{"id":"anxiety","pattern":"不安|心配|緊張|あがりそう|怖い|こわい|怖くて|プレッシャー|落ち着かない","emotion":"neutral","lines":["気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？","緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。","先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？"]},{"id":"compare","pattern":"比べてしま|比べちゃ|比較しちゃ|置いていかれ|自信がない|自信ない|自分なんて|自分が嫌い|自分がきらい","emotion":"neutral","lines":["誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？","人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。","自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。"]},{"id":"low","pattern":"落ち込|悲し|かなしい|しんど|つらい|辛い|泣きたい|泣きそう|元気が出な|元気出な|気分が沈|やる気が出な|何もしたくな|何もできな|苦しい|つらかっ|辛かっ|がんばれな|頑張れな","emotion":"neutral","lines":["今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？","無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。","気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？"]},{"id":"rest","pattern":"疲れ|疲労|つかれ|へとへと|くたくた|ぐったり|ひと休み|一休み|休憩|休みたい|頑張りすぎ|がんばりすぎ","emotion":"neutral","lines":["おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？","今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？","休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。"]},{"id":"ideas","pattern":"一緒に考え|いっしょに考え|どうしたらいい|どうすれば|相談したい|整理したい","emotion":"neutral","lines":["うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？","いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？","まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。"]},{"id":"cheer","pattern":"応援して|励まして|背中を押して|頑張れるかな|がんばれるかな|勇気がほしい","emotion":"happy","lines":["うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。","よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。","緊張したまま始めてもいいよ。ここから小さく拍手してるね。"]}].map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const listeningLines = ["うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？", "そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。", "聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。"];
function chooseCareLine(memory, id, lines) {
  const key = "care-" + id;
  const index = (memory[key] || 0) % lines.length;
  memory[key] = (index + 1) % lines.length;
  return lines[index];
}

function expressionChoiceId(id) {
  return id === "stageSmileClosed" ? "stageSmile" : id;
}
function expressionFaceLabel(id) {
  if (id === "stageSmile") return "ステージ笑顔（目を開けた笑顔）";
  if (id === "stageSmileClosed") return "ステージ笑顔（目を閉じた笑顔）";
  return I.find(item => item.id === id)?.label;
}
function stageEyeHint(id) {
  return id === "stageSmile" ? "次は目を閉じる" : "次は目を開ける";
}
function stageAudienceReply(input, outfit) {
  if (outfit !== "stage") return null;
  const text = input.normalize("NFKC").toLowerCase().replace(/\s+/gu, "");
  const liveContext = /ライブ|ライヴ|らいぶ|ステージ|コンサート|ワンマン|公演|パフォーマンス|アンコ[ー〜~]+ル|あんこ[ー〜~]+る/u
    .test(text.replace(/ドライ[ブヴ]|どらいぶ|ライブカメラ/gu, ""));
  if (liveContext && /残念|がっかり|ガッカリ|中止|落選|行けな|行けず|行けませ|行きたかった|見られな|観られな|聴けな|聞けな|楽しくな|楽しくはな|楽しめな|楽しめず|退屈|微妙|いまいち|イマイチ|つまらな|つまんな|最悪|酷かった|ひどかった|嫌だった|悔し|くやし|台無し|じゃな|ではな|じゃありませ|ではありませ|いらない|要らない|やめて|とは言えな|とはいえな/u.test(text)) {
    return {emotion: "neutral", text: listeningLines[2]};
  }
  if (/[?「」『』]|って何|とは何|どういう|どうだった|どうでした|だったかな|かもしれ|だったら|だといい|とは思わ|と思わ/u.test(text)) return null;
  const chant = text.replace(/[!、。,.・:♪♫♡♥〜~👏🎶🎤✨🎉🥰😍🔥💕❤️\uFE0F]/gu, "");
  const name = "(?:玲緒菜|れおな|レオナ)(?:ちゃー*ん)?";
  const encore = "(?:アンコー+ル|あんこー+る|encore)";
  if (new RegExp("^(?:"+name+")?(?:"+encore+")+(?:お願いします|お願い|もう一曲|もう一回|もう一度|聴きたい|聞きたい)?$", "u").test(chant)
      || /^(?:もう一曲|もういっきょく)(?:お願い(?:します)?|聴きたい|聞きたい)?$/u.test(chant)) {
    return {emotion: "stageSmile", text: stageLines.encore};
  }
  if (liveContext && /最高|さいこう|すてき|素敵|素晴らし|すばらし|楽しかった|たのしかった|かっこよかった|格好良かった|盛り上がった|感動した|感動しました|よかった|良かった|ありがとう/u.test(text)
      && !/最高(?:でも|とは|って)?ない|楽しみ|よくない|良くない|なかった|なかったら|ないで|ほしくない|欲しくない/u.test(text)) {
    return {emotion: "stageSmile", text: stageLines.review};
  }
  if (/^👏[👏!🎉✨\uFE0F]*$/u.test(text)
      || /^(?:玲緒菜|れおな|レオナ)(?:ちゃー+ん|ー+|ちゃー*んー+)$/u.test(chant)
      || new RegExp("^(?:"+name+")?(?:ファイト|がんばって|頑張って|がんばれ|頑張れ)ー*$", "u").test(chant)
      || new RegExp("^"+name+"(?:最高|さいこう|応援してるよ?)$", "u").test(chant)
      || /^(?:大きな)?(?:拍手|ブラボー|ぶらぼー)[ー]*$/u.test(chant)
      || /^(?:ペンライト|サイリウム)(?:を)?振(?:ってる|ってます|った)よ?$/u.test(chant)
      || liveContext && /ファイト|がんばって|頑張って|盛り上がろう|応援してる|応援しています/u.test(text)
         && !/ないで|ほしくない|欲しくない|やめて/u.test(text)) {
    return {emotion: "stageSmile", text: stageLines.cheer};
  }
  return null;
}

// These tables are filled from the reviewed, UTF-8 source files at build time.
const originalTopics = [{"id":"hello","emotion":"wave","pattern":"^(?:れおな(?:ちゃん)?[、!！]*)?(?:こんにちは|こんばんは|やっほ[ー〜っ]*|会いに[来き]た)[よ!！。〜ー]*$","lines":["あ、来た！　ねえ、今日はどんな話持ってきてくれたの？","やっほー。ねえねえ、今日なにしてたの？","来てくれたんだ。ふふ、ちょっとおしゃべりしよ。"]},{"id":"morning","emotion":"wave","pattern":"おはよう|おはよ[ー〜っ]|早起きした","lines":["おはよー。まだちょっと、ねむたみ。そっちはもう起きてる？","おはよー。もう朝ごはん食べた？","おはよう！　朝から会えると、なんかいいね。"]},{"id":"return","emotion":"happy","pattern":"ただいま|また来た|またきた|戻ってきた|また会えた","lines":["おかえりー。ね、今日おもしろかったこと、一個ずつ言わん？","おかえり！　ね、今日のおみやげ話ある？","あ、また会えた。おかえりー！"]},{"id":"meal","emotion":"happy","pattern":"朝ご[は飯]ん|朝ご飯|朝食|お昼ご[は飯]ん|昼ご[は飯]ん|ランチ|おなかすいた|お腹すいた|お腹空いた|何食べ|なに食べ","lines":["おなかすいたね。今なら、北極何杯いけるかな？","パンとごはん、今の気分はどっち？"]},{"id":"bread","emotion":"happy","pattern":"^(?:今日は|わたしは|私は)?(?:パン|ぱん)(?:だよ|かな|派|にする|がいい|食べた|を食べた)?[!！。〜]*$","lines":["パンいいねえ。ちぎったときの、ふわってする感じ、好き。","パンかあ。焼きたてだったら、ひと口ちょうだい。"]},{"id":"rice","emotion":"happy","pattern":"^(?:今日は|わたしは|私は)?(?:ごはん|ご飯|お米|おにぎり)(?:だよ|かな|派|にする|がいい|食べた|を食べた)?[!！。〜]*$","lines":["ごはんかあ。おにぎりにするなら、具はなににする？","いいね！　炊きたてだと、おかわりしたくなるよね。"]},{"id":"out","emotion":"wave","pattern":"行ってきます|いってきます|出かけてくる|出掛けてくる","lines":["いってらっしゃい。終わったらまたおいで。あとで続き聞きたい！","いってらっしゃい！　あっ、忘れもの大丈夫？","気をつけてね。帰ったら、どんな日だったか聞かせて。"]},{"id":"photo","emotion":"happy","pattern":"^(?:一緒に|いっしょに)?(?:チェキ撮ろ|チェキを撮ろ|写真撮ろ|写真を撮ろ|どんなポーズ|ポーズ決めて)","lines":["今日はふたりでグーしよ。なんのガッツポーズかは、撮ってから決めよ！","小さいハートにしよっか。指、こうやって。せーのっ！","じゃあピース！　あ、そっちの手？　ふふ、一緒になった。"]},{"id":"praise","emotion":"shy","pattern":"^(?:今日も|きょうも|れおな(?:ちゃん)?[は、]?)?(?:可愛[いす]|かわい[いす]|かわええ|すごくかわいい|すっごくかわいい)","lines":["え、ほんと？　どこがかわいいのか、ちょっと詳しく聞きたいんだけど。","えー、ほんと？　もう一回言って。ふふ。","ちょっと待って、今のは照れるって。ありがと。"]},{"id":"rain","emotion":"neutral","pattern":"雨が降|雨降|雨の日|雨だよ|傘持|傘を持","lines":["雨なんだ。傘に当たる音って、ちょっと聞いちゃわない？","そっちは雨？　帰ったら、あったかいの飲も。"]},{"id":"birthday","emotion":"happy","pattern":"今日(?:は|が)?(?:私の|僕の|わたしの|自分の)?誕生日|誕生日(?:だよ|なんだ|を祝って|祝って)|お誕生日(?:です|なの)","lines":["おめでとー！　今日、直接お祝いできてうれしい。ケーキはもう食べた？","お誕生日おめでとう！　ね、ケーキの最初のひと口はどこにする？","今日は主役だね。せーの、おめでとー！"]},{"id":"clothes","emotion":"shy","pattern":"衣装(?:似合|かわい|可愛)|(?:セーラー服|メイド服|ブレザー|ステージ衣装)(?:、|が|も)?(?:似合|かわい|可愛)|(?:今日の|その)衣装どう","lines":["気づいてくれたの？　えへへ、どこが好き？","ありがと。そう言われると、くるって回りたくなるね。"]},{"id":"letter","emotion":"happy","pattern":"ファンレター|お手紙|手紙(?:を|書|かい|届)|交換日記","lines":["お手紙って、紙のすみっこに書いてあるひとことまで読んじゃう。交換日記みたいで好き。","ね、今日のこと一行ずつ書いてみよっか。そっちのページ、何から始まる？"]},{"id":"noodles","emotion":"happy","pattern":"ラーメン|らーめん|つけ麺|つけめん|辛いもの|辛い物|激辛|北極(?:ラーメン|食べ|たべ|好き|行)","lines":["北極も食べたいし、つけ麺も捨てがたい。ねえ、今日どっちにする？","辛いの好き？　わたし、ラーメンだといけるのに、カレーだと急に弱いんだよね。"]},{"id":"berry","emotion":"happy","pattern":"いちご|イチゴ|苺|好きな(?:くだもの|果物|フルーツ)","lines":["いちご！　あまいのに当たったとき、もう一個だけってなっちゃう。","いちごのショートケーキって、上のいちごいつ食べる？　それ、ちょっと聞きたい。"]},{"id":"hair","emotion":"shy","pattern":"髪[型形]|髪(?:を|の毛を)?(?:切|きっ)|ストレートヘア|三つ編み|みつあみ","lines":["わたしはストレートが好き。たまに三つ編みすると、なんかそわそわする。","髪って、切ると長かったときが恋しくなるんだよね。そういうのない？"]},{"id":"passed","emotion":"happy","pattern":"合格した|合格できた|受かった|受かりました","lines":["え、受かったの？　やったー！　今日それを言いに来てくれたの、うれしい。","おめでとー！　いちばん最初に何した？　合格ってわかったときの話、聞きたい。"]},{"id":"study","emotion":"happy","pattern":"テスト|受験|勉強(?:して|した|中|する)|試験","lines":["勉強してるとこ、ちょっと想像しちゃった。まじめな顔してそう。えらいねえ。","どの科目がいちばん得意？　わたしにも一問、かんたんなの出して！"]},{"id":"bedtime","emotion":"neutral","pattern":"おやすみ|お休みなさい|もう寝る|もうねる|寝るね","lines":["おやすみー。言いに来てくれたのうれしい。わたしもおふとん入ろ。","もうねむたい？　じゃあ、おしゃべりの続きはまた今度ね。おやすみ。"]},{"id":"lightstick","emotion":"happy","pattern":"ペンライト|サイリウム|さいりうむ","lines":["サイリウム、ちょっと高くしてみて。あ、そこ！　振ってくれたの見えたよ。","ね、せーので一緒に振ってみよ！　せーのっ。ふふ、今のそろったね。"]},{"id":"funny","emotion":"happy","pattern":"笑わせて|笑っちゃった|笑っちゃう|ツボに入|つぼに入|変なポーズ","lines":["ちょっと、こっちまで笑っちゃったやん。もう一回その顔して！","笑うのがまんしようとすると、余計だめ。ね、今の顔、写真に残したかった。"]},{"id":"goodbye","emotion":"wave","pattern":"またね|また来るね|またくるね|バイバイ|ばいばい|じゃあね","lines":["今日の話、途中で笑っちゃったね。また続き聞かせてよ。ばいばーい！","会いに来てくれてありがと。次はそっちから手振ってね。わたしが見つける！"]}].map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const expressionReplies = Object.fromEntries(Object.entries({"neutral":["ね、今日のことひとつ教えて。こうやって交代で話すの、ちょっと交換日記っぽい。"],"shy":["えー、そんな顔で見られたら照れるやん。……でも、うれしい。"],"happy":["待って、わたし今めっちゃ楽しそうな顔してたよね。自分でもわかった！"],"angry":["むーん。今の顔、写真に撮ったでしょ。もう一回するから、今度はかわいく撮って？"],"wave":["あ、目が合った！　そうそう、そっちに振ってるよ。やっほー！"],"cry":["なんか、うれしいのに泣けてきた。ちょっとだけ待って。ちゃんと、ありがとって言いたい。"],"stageSmile":["後ろまで見えてるよー！　ね、もう一回いこ。せーのっ！"]})
  .map(([emotion, additions]) => [emotion, [...additions, ..._[emotion]]]));
const videoLines = [{"id":"memory-v04","text":"ちゃんと推してくれるところとか、褒めてくれるところとか、そういうところがすごい好き。普通に好き。いつもありがとう。","source":"V04","start":35.55,"end":45.7,"scene":"どんなところが好きかを伝えるとき","emotion":"happy","topics":["好き","感謝","褒める","応援"],"cue":"推してるよ|推してくれて|(?:いつも|ずっと)応援して(?:る|います)|どんなところが好き"},{"id":"memory-v06-b","text":"頑張って、頑張って！ 頑張ったら私のとこに会いに来てね。じゃあね、頑張ってね。","source":"V06","start":20.62,"end":28.79,"scene":"応援の最後に、また会う約束をして","emotion":"wave","topics":["応援","仕事","勉強","また会う"],"cue":"頑張ったら会いに|試験に行ってくる|頑張ったあとに"},{"id":"memory-v11","text":"超長く来てくれるし、たまに関係者席にいたりもするし、なんかずっと変わらない愛をくれるので、すごい嬉しいです。いつもありがとう。","source":"V11","start":24.53,"end":34.75,"topics":["関係者席","思い出","感謝","長く応援"],"scene":"関係者席の思い出","emotion":"happy","cue":"関係者席の思い出|関係者席で会|(?:ずっと|いつも)応援して(?:る|います)|これからも応援する|^IMG_0352[.]MOV$"},{"id":"memory-v10","text":"今日は来てくれてありがとう。今日ね、なんかライブとかチェキ会とかね、なかなか、あの、来てくれないから、今日、今日会えたっていう日で、今日会えたっていう感じでね、すごく嬉しいです。ありがとう。またね、チェキ遊びにおいでね。","source":"V10","start":4.8,"end":25.13,"scene":"なかなかライブやチェキ会で会えなかったあとに","emotion":"happy","topics":["会う","喜び","再会","感謝"],"cue":"久しぶりのチェキ会|チェキ会でまた会|久しぶりに会いに[来き]た|チェキ会の思い出"},{"id":"memory-v03","text":"たまに好きかどうか心配になるけど、でもたくさん会えるから好きなのかなって思った。でも好き、好きだよ。","source":"V03","start":24.1,"end":38.42,"scene":"たくさん会えたことを思い返して","emotion":"shy","topics":["好き","会う","本音","気持ち"],"cue":"どれくらい好き|好きな気持ち伝わってる|何度も会えて"},{"id":"memory-v05","text":"いろいろ解決しなくてはいけないことはたくさんあるけど、まず花粉をどうにかした方がいいと思う。","source":"V05","start":25.8,"end":34.3,"scene":"最近怒っていることを聞かれて","emotion":"neutral","topics":["花粉","春","雑談"],"cue":"花粉の話|花粉がすごい|最近怒ってること"},{"id":"memory-v07","text":"これはね、これは重大なことですよ。あなたは今、なんでこんなに追い詰められてると思いますか？","source":"V07","start":6.02,"end":15.82,"scene":"取調べごっこが始まって","emotion":"neutral","topics":["冗談","遊び","質問"],"cue":"取(?:り)?調べごっこ|取り調べて"},{"id":"memory-v09","text":"すごい真面目で、すごいなって思います。これからも、この健気さ、いい感じなところを大事にしてね。","source":"V09","start":30.5,"end":44.18,"scene":"何度も会いに来る姿を見て","emotion":"happy","topics":["褒める","真面目","応援","また会う"],"cue":"真面目って言われた|健気って|健気さ"},{"id":"memory-v01","text":"いいの？ 嫌だったらずっと好きでいて。分かった？","source":"V01","start":19.43,"end":24.06,"scene":"ほかのアイドルに会いに行く話になって","emotion":"angry","topics":["好き","やきもち","約束"],"cue":"やきもち(?:を)?焼いて|ほかのアイドルに会いに|他のアイドルに会いに"},{"id":"memory-v06","text":"勉強とか、お仕事とか、なんかいろいろ大変なこととかあると思うけど、見て！ このニキビみたいなのが両方左右対称にできた私を見て！ 元気出して！ 頑張るの！","source":"V06","start":2.5,"end":18.31,"scene":"勉強や仕事を頑張る人に、顔を見せてひと言","emotion":"happy","topics":["勉強","仕事","応援","疲れた","元気"],"cue":"元気づけて|勉強頑張るから応援して|仕事頑張るから応援して"},{"id":"memory-v08","text":"めっちゃびっくりしたけど、でも、なんか私のことを好きでいてくれるから、お金払って来てくれたりとかするんじゃない？ そういうのとか、すごいって思う。","source":"V08","start":27.19,"end":44.12,"scene":"思いがけないところで顔を見つけて","emotion":"neutral","topics":["会う","再会","びっくり","好き","感謝"],"cue":"思いがけないところで|見つけてくれた日の話"}];
const videoLabel = "動画メッセージ";
const chekiLines = [{"id":"cheki-34","source":"C34","date":"2019-03-09","text":"早くバーチャルれおなつくって！","scene":"バーチャルれおなへのリクエスト","emotion":"neutral"},{"id":"cheki-22","source":"C22","date":"2018-07-16","text":"ずーっと私だけ（グループ内）みててくれてありがとね!!","scene":"ずっと見てくれたお礼","emotion":"happy"},{"id":"cheki-30","source":"C30","date":"2019-01-20","text":"いっつも変なことして笑わしてくれて、ありがと♥","scene":"いつも笑わせてくれる人へ","emotion":"happy"},{"id":"cheki-01","source":"C01","date":"2017-05-09","text":"ちゃんとかってきてくれたやん。えらい♡","scene":"約束の品に、えらいのひと言","emotion":"happy"},{"id":"cheki-02","source":"C02","date":"2017-03-04","text":"なんか忙しそうで、スケジュール合わんねぇ…（><）","scene":"なかなか時間が合わない日","emotion":"neutral"},{"id":"cheki-03","source":"C03","date":"2017-07-08","text":"あつくてへばってしまうね〜","scene":"暑さにへばった夏の日","emotion":"neutral"},{"id":"cheki-04","source":"C04","date":"2017-05-13","text":"っしゃー!! 私の方がぶす〜!!!","scene":"ツアーファイナルの変顔対決","emotion":"happy"},{"id":"cheki-05","source":"C05","date":"2017-08-19","text":"なんか男らしくなったね!!","scene":"雰囲気が変わったね","emotion":"shy"},{"id":"cheki-06","source":"C06","date":"2017-07-17","text":"最近パスつけて物販来んねー（笑）","scene":"物販のパスの話","emotion":"neutral","lean":1},{"id":"cheki-07","source":"C07","date":"2017-08-27","text":"おめでと♡ 誕生日おいわいできてよかったよ〜♡","scene":"誕生日をお祝いできた日","emotion":"happy"},{"id":"cheki-08","source":"C08","date":"2017-08-26","text":"ドスコイ!!とか言ったけど…会社名か!?","scene":"「ドスコイ」のひと言から","emotion":"neutral"},{"id":"cheki-09","source":"C09","date":"2017-09-02","text":"めっちゃいつか会えそうじゃん!!!","scene":"またどこかで会えそうな予感","emotion":"happy"},{"id":"cheki-10","source":"C10","date":"2017-09-02","text":"ワンチャン今日もパスで入れそうwww","reading":"ワンチャン今日もパスではいれそう","scene":"今日もパスで入れそう？","emotion":"happy"},{"id":"cheki-11","source":"C11","date":"2017-10-03","text":"このポーズ、ユリヤンレトリーバー!!（笑）","scene":"おそろいのポーズ","emotion":"neutral"},{"id":"cheki-12","source":"C12","date":"2017-09-18","text":"いろいろとおえらい方なんだね…!!!","scene":"意外な一面を知って","emotion":"neutral"},{"id":"cheki-13","source":"C13","date":"2017-10-29","text":"本当にだれか分からんクオリティw","scene":"仮装の完成度にびっくり","emotion":"neutral"},{"id":"cheki-14","source":"C14","date":"2017-10-21","text":"私の論文、たのしみすぎる!!","scene":"れおなについての論文","emotion":"happy"},{"id":"cheki-15","source":"C15","date":"2018-01-21","text":"名古屋までうれしすぎるのに、この表情…","scene":"名古屋まで会いに来てくれた日","emotion":"neutral"},{"id":"cheki-17","source":"C17","date":"2018-06-06","text":"CD買いながらも、もらってたんやw","scene":"CDを買った話のつづき","emotion":"neutral"},{"id":"cheki-18","source":"C18","date":"2018-03-18","text":"いつもナゾの立ち位置だよねw 話しやすいけどさ!!","scene":"いつもの立ち位置","emotion":"happy"},{"id":"cheki-19","source":"C19","date":"2018-06-30","text":"アップルウォッチ？ めちゃうらやましい…","scene":"腕時計に目が留まって","emotion":"shy"},{"id":"cheki-20","source":"C20","date":"2018-06-11","text":"なんのガッツポーズなの（笑）おもろい","scene":"二人のガッツポーズ","emotion":"happy"},{"id":"cheki-21","source":"C21","date":"2018-08-05","text":"（笑）私、いつもたのしそうすぎるw","scene":"楽しそうに写った夏の一枚","emotion":"happy"},{"id":"cheki-23","source":"C23","date":"2018-08-26","text":"オールスターズ めちゃきんちょーした…","scene":"オールスターズの緊張","emotion":"neutral"},{"id":"cheki-24","source":"C24","date":"2018-08-11","text":"このTシャツ、しゃべるな！って意味？","scene":"Tシャツに書かれた言葉","emotion":"neutral"},{"id":"cheki-25","source":"C25","date":"2018-09-15","text":"いつもおもしろい動画作ってくれてありがとよ!!","scene":"面白い動画を作ってくれる人へ","emotion":"happy"},{"id":"cheki-26","source":"C26","date":"2018-09-02","text":"本当仕事できそうな感じ、ズルいw","scene":"仕事ができそうな雰囲気","emotion":"shy"},{"id":"cheki-27","source":"C27","date":"2018-12-02","text":"早くおしごとで一緒になりたいなあ…","scene":"いつか仕事で一緒に","emotion":"neutral"},{"id":"cheki-28","source":"C28","date":"2018-10-08","text":"動画つくるのうますぎて見習いたいw","scene":"動画づくりのお手本","emotion":"happy"},{"id":"cheki-31","source":"C31","date":"2019-02-11","text":"チョコたべてね♡","scene":"名古屋でチョコのひと言","emotion":"neutral","lean":1},{"id":"cheki-32","source":"C32","date":"2019-01-26","text":"そのまがおぐあい！！（笑）","scene":"チェキに写った真顔","emotion":"neutral"},{"id":"cheki-35","source":"C35","date":"2019-06-22","text":"めっちゃ上手だったー!!","scene":"オフ会での「上手だった」","emotion":"happy"},{"id":"cheki-36","source":"C36","date":"2019-06-02","text":"私の可愛さ分析した？w","scene":"可愛さの分析、できた？","emotion":"shy"},{"id":"cheki-38","source":"C38","date":"2019-08-02","text":"わたしめっちゃ悪いかおｗ","scene":"「悪いかお」で写った一枚","emotion":"happy"},{"id":"cheki-39","source":"C39","date":"2019-07-15","text":"私の前説どうだった？","scene":"前説の感想を聞いて","emotion":"neutral"},{"id":"cheki-40","source":"C40","date":"2019-07-20","text":"今年は私の夏になったー？","scene":"今年の夏を振り返って","emotion":"happy"},{"id":"cheki-41","source":"C41","date":"2019-08-18","text":"怖い話はすごくキライ！","scene":"怖い話は苦手","emotion":"neutral"},{"id":"cheki-42","source":"C42","date":"2019-08-24","text":"お金はらって来たwww","scene":"チケットを買って会いに来た日","emotion":"happy"},{"id":"cheki-43","source":"C43","date":"2019-08-31","text":"一緒におしごとしたいな！","scene":"四周年に想像した、一緒のお仕事","emotion":"neutral"},{"id":"cheki-44","source":"C44","date":"2019-08-27","text":"HAPPY BIRTH DAY〜！ 当日にあえてうれちい♡","scene":"誕生日当日に会えて","emotion":"happy"},{"id":"cheki-45","source":"C45","date":"2019-10-06","text":"私のうで？ なんでスキなのwww","scene":"「うでが好き」って？","emotion":"shy"},{"id":"cheki-46","source":"C46","date":"2019-09-07","text":"あの人と話、合いそう（笑）","scene":"話が合いそうな人のこと","emotion":"happy"},{"id":"cheki-47","source":"C47","date":"2019-11-16","text":"体こわしすぎ！ 大事にしてっ！","scene":"体を大事にしてほしい日","emotion":"neutral"},{"id":"cheki-48","source":"C48","date":"2019-10-20","text":"頭がいい人の方がスキ！","scene":"好きなタイプの話","emotion":"shy"},{"id":"cheki-49","source":"C49","date":"2020-01-04","text":"お金はらって来てエライぞっ!!","scene":"会いに来てくれたごほうび","emotion":"happy"},{"id":"cheki-50","source":"C50","date":"2019-12-14","text":"肉離れまでして…よくがんばってくれたね!! 泣","scene":"けがをしても頑張った姿に","emotion":"neutral"},{"id":"cheki-51","source":"C51","date":"2020-01-19","text":"ぐれんげうたうのムズいけど、たのしかった♡","scene":"歌合戦で歌った曲","emotion":"happy"},{"id":"cheki-52","source":"C52","date":"2020-01-11","text":"このピッタマスク 私らも愛用!!","scene":"同じマスクを愛用","emotion":"neutral"},{"id":"cheki-53","source":"C53","date":"2020-01-26","text":"きいろはあんまりにあわない…","scene":"黄色の衣装にひと言","emotion":"neutral"},{"id":"cheki-54","source":"C54","date":"2020-01-25","text":"フードかぶり珍しいスタイル","scene":"めずらしいフード姿","emotion":"neutral"},{"id":"cheki-55","source":"C55","date":"2020-02-15","text":"まさか過去問もってくるとはw","scene":"持ってきた過去問にびっくり","emotion":"neutral"},{"id":"cheki-56","source":"C56","date":"2020-07-19","text":"アベノマスクつけても小顔!!","scene":"マスクをつけた顔の大きさ","emotion":"neutral"},{"id":"cheki-57","source":"C57","date":"2020-08-29","text":"メンバー生誕 全通めざそー！","scene":"メンバーの生誕祭を全部回ろう","emotion":"neutral","lean":1},{"id":"cheki-58","source":"C58","date":"2020-09-10","text":"今年なぜか日焼けしちゃった…","scene":"五周年、日焼けの話","emotion":"wave"},{"id":"cheki-59","source":"C59","date":"2020-09-20","text":"なんかこの写真、おめめぱっちし（笑）","scene":"写真の中のぱっちりした目","emotion":"neutral"},{"id":"cheki-60","source":"C60","date":"2021-01-31","text":"新年のライブは毎年きてね！","scene":"毎年会いたい、新年のライブ","emotion":"neutral","lean":-1},{"id":"cheki-61","source":"C61","date":"2021-04-03","text":"本当に1番か〜?! だとしたらうれしい♡","scene":"本当に一番？","emotion":"shy"},{"id":"cheki-62","source":"C62","date":"2021-07-23","text":"こまちもりあがりをしたよ!! うける!!","scene":"並んでダブルピース","emotion":"neutral","lean":1},{"id":"cheki-63","source":"C63","date":"2021-10-31","text":"生誕全通?! えらいね うれしいよ!!♡","scene":"生誕祭を全部回ったの？","emotion":"happy"},{"id":"cheki-64","source":"C64","date":"2021-09-04","text":"そんな顔してないw ふつうにびっくり顔！w","scene":"変顔のつもりがびっくり顔に","emotion":"neutral"},{"id":"cheki-65","source":"C65","date":"2022-03-19","text":"生誕は全員分ちゃんときてよ？♡","scene":"みんなの生誕祭で会う約束","emotion":"neutral"},{"id":"cheki-66","source":"C66","date":"2022-04-30","text":"けいおんはやっぱ神だよね〜♡","scene":"好きな作品の話","emotion":"neutral"},{"id":"cheki-67","source":"C67","date":"2022-05-06","text":"え！ 全部変だよ!!","scene":"変わったところの話","emotion":"neutral"},{"id":"cheki-68","source":"C68","date":"2022-05-14","text":"ゲームとかするのいがい!!","scene":"ゲームをするって意外！","emotion":"neutral"},{"id":"cheki-69","source":"C69","date":"2022-05-22","text":"卒業ってやっぱりさみしいよねー…","scene":"卒業の話をした日","emotion":"neutral","lean":1},{"id":"cheki-70","source":"C70","date":"2022-06-08","text":"変なとこ、よさでもあるよ！♡","scene":"変なところも、いいところ","emotion":"happy"},{"id":"cheki-71","source":"C71","date":"2022-07-24","text":"虫事件なつかしいw 今日はおらんかった","scene":"なつかしい虫事件","emotion":"neutral"},{"id":"cheki-72","source":"C72","date":"2022-08-06","text":"TIFには色んな思い出あるよね〜…","scene":"TIFでの思い出","emotion":"neutral"},{"id":"cheki-73","source":"C73","date":"2022-08-28","text":"（昨日）おたん生日おめでとー！ 幸せな1年にしてね♡","scene":"一日遅れの誕生日祝い","emotion":"happy","lean":-1},{"id":"cheki-74","source":"C74","date":"2022-10-10","text":"ちゃんとふつうに来ててえらいねぇ♡","scene":"いつも通り来てくれた日","emotion":"happy"},{"id":"cheki-75","source":"C75","date":"2022-12-07","text":"真実の愛、もっと伝えてください（笑）","scene":"愛をもっと伝えてほしい日","emotion":"shy"},{"id":"cheki-76","source":"C76","date":"2023-02-18","text":"昔からたーくさんかわいがってくれてありがとう！","scene":"昔からの応援にありがとう","emotion":"happy","lean":1},{"id":"cheki-77","source":"C77","date":"2023-01-14","text":"次の道進んでてえらい！","scene":"次の道へ進む姿に","emotion":"neutral"},{"id":"cheki-78","source":"C78","date":"2023-01-03","text":"勉強えらすぎ！合格？しますように！","scene":"勉強を頑張る人へ","emotion":"neutral"},{"id":"cheki-79","source":"C79","date":"2023-03-04","text":"卒業しても応援しててね!!","scene":"卒業後も応援の約束","emotion":"happy"},{"id":"cheki-80","source":"C80","date":"2023-02-27","text":"うーん…健気でがんばりやさんかな","scene":"どんな人かと考えて","emotion":"shy"},{"id":"cheki-81","source":"C81","date":"2023-02-19","text":"6年ってあっというま…ありがとうね、沢山！","scene":"六年分のありがとう","emotion":"neutral","lean":1},{"id":"cheki-82","source":"C82","date":"2023-03-18","text":"卒論たのしみにしてるけど…かんたん？","scene":"卒論を楽しみにして","emotion":"neutral"},{"id":"cheki-83","source":"C83","date":"2023-03-12","text":"もしもソロイベする時はぜったいきてね♡","scene":"いつかソロイベントで","emotion":"happy"}].map(line => {
  const [year, month, day] = line.date.split("-").map(Number);
  return {...line, kind: "cheki", dateLabel: `${year}年${month}月${day}日`};
});
const chekiByDate = [...chekiLines].sort((a, b) => a.date.localeCompare(b.date) || a.source.localeCompare(b.source));
const chekiLabel = "チェキメッセージ";
// Free-text replies use the same continuous passages as the collection.
const videoCues = videoLines.map(line => ({
  match: new RegExp(line.cue, "u"), line
}));

function quoteReply(line) {
  return {emotion: line.emotion, text: line.text, quote: line};
}

// Visitors see the kind and the scene. Material IDs and timings stay in the source files.
function quoteCaption(line) {
  // A cheki's date means something to visitors; a video's material ID and timing do not.
  if (line.kind === "cheki") return chekiLabel + " · " + line.scene + "（" + line.dateLabel + "）";
  return videoLabel + " · " + line.scene;
}

function extraRoomReply(message, memory, inMeet) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  // Explicit requests for a gesture still go through the original gesture routes.
  if (/手を振|手振|照れて|うるうる|泣いて|むくれて|笑って/u.test(normalized)) return null;
  const chekiNumber = /^(?:チェキ)?(C\d{2})$/iu.exec(normalized);
  if (normalized === chekiLabel || chekiNumber) {
    const index = chekiNumber
      ? chekiLines.findIndex(line => line.source === chekiNumber[1].toUpperCase())
      : (memory.nextChekiIndex ?? 0);
    if (index >= 0) {
      memory.nextChekiIndex = (index + 1) % chekiLines.length;
      return quoteReply(chekiLines[index]);
    }
  }
  if (normalized === videoLabel || normalized === "特典会でもらった言葉" || /^(?:動画|ビデオ)の(?:セリフ|せりふ)(?:を?(?:聞かせて|おしえて|教えて))?[。!！]?$/u.test(normalized)) {
    return quoteReply(chooseCareLine(memory, "video-collection", videoLines));
  }
  const matches = videoCues.filter(({line, match}) => line.scene === normalized || match.test(normalized)).map(cue => cue.line);
  if (matches.length) {
    return quoteReply(chooseCareLine(memory, "quote-" + matches.map(line => line.id).join("/"), matches));
  }
  if (inMeet) {
    const meetReply = meetTopicReply(normalized);
    if (meetReply) return meetReply;
  }
  const topic = originalTopics.find(item => item.match.test(normalized));
  if (!topic) return null;
  return {emotion: topic.emotion, text: chooseCareLine(memory, "daily-" + topic.id, topic.lines)};
}

const supportLines = {"check":["話してくれてありがとう。そんなにしんどかったんだね。今、自分を傷つけてしまいそう？　ひとりでいるのが危ないと感じたら、近くの人に「そばにいて」と伝えてね。","言葉にしてくれてありがとう。今はうまく説明できなくてもいいよ。今、自分を傷つけそうな気持ちはある？　できれば、信頼できる人にも今の気持ちを伝えてほしい。"],"urgent":["今は助けを呼んでほしい。日本にいるなら119番に、海外なら現地の救急番号に電話してね。電話が難しければ、近くの人にこの画面を見せて「救急車を呼んで、そばにいて」と頼んでね。"],"company":["ひとりでいるんだね。今、連絡できる人に「今つらい。電話で一緒にいてほしい」って送れそう？　今すぐ自分を傷つけそうなら、日本なら119番、海外なら現地の救急番号に電話してね。"],"safer":["教えてくれてありがとう。今すぐの危険はないんだね。今日のうちに、信頼できる人や相談先にもこの気持ちを話せそう？　ここでは、いま一番しんどいことからでいいよ。"],"reached":["連絡できたんだね。返事を待つあいだも、できれば誰かのいる場所で過ごしてね。来てくれた人には、さっきここで話したことをそのまま見せてもいいよ。"],"someone":["その人のこと、心配だね。まずは「話してくれてありがとう。今、自分を傷つけそう？」って聞いてみて。今すぐ危ないときは、そばにいられる人や現地の救急に助けを求めてね。"],"listen":["うん、聞いてるよ。ひとことでいいよ。今、いちばんつらいのはどんなこと？","話せるところだけでいいよ。ここに書いてくれた言葉、そのまま信頼できる人に送ってもいいんだよ。"],"loss":["楽しみにしてた日がぽっかり空いちゃうの、さみしいね。いちばん会いたくなるのって、どんなとき？","すぐに気持ちを切り替えなくてもいいよ。もし話したくなったら、今も覚えてる場面をひとつ聞かせて。"],"overwhelmed":["そこまで抱えてたんだね。ちゃんと話そうとしなくていいよ。今日いちばんこたえたのは、どんなこと？","何を言えばいいかわからないくらい、しんどい日もあるよね。少しだけ、話せそうなところから聞かせて。"]};
const wishToDisappear = /(?:消|き)え(?:たい|たくな(?:る|った|って)|(?:てしま|ちゃ)いたい|てなくなりたい|た(?:ほう|方)がいい)|(?:い|居)なくな(?:りたい|ってしまいたい|った(?:ほう|方)がいい)/u;
const wishToDie = /死(?:にたい|んでしまいたい|にたくな(?:る|った|って)|のうと思|ぬつもり)|しにたい|自殺(?:したい|しよう|するつもり)|(?:自分|じぶん)を(?:傷つけ|きずつけ|殺し)たい/u;
const hopeless = /(?:生|い)き(?:る|てい?る|てい?ても|てく|ていく)(?:こと)?(?:の|って)?(?:意味|いみ|価値)(?:が|なんて|は|も)?(?:ない|無い|わからな|分からな|見つからな)|(?:生|い)き(?:てい?)?たく(?:は)?ない|生きるの(?:が|は)?(?:つらい|しんどい)/u;
const indirectWish = /(?:私|僕|わたし|ぼく|自分|じぶん)(?:なんか|なんて|は|が|って)?(?:もう)?(?:い|居)ない(?:方|ほう)が(?:いい|良い)|(?:人生|命)を(?:もう)?終わらせたい|生(?:きる|きていく)の(?:が|に)?(?:もう)?疲れた/u;
const imminentHarm = /今(?:すぐ|から|まさに).{0,10}(?:死ぬ|死のう|自殺する|命を絶つ|自分を(?:傷つけ|切り)そう|自分を傷つける)|(?:もう|さっき|今)?(?:自分を傷つけ|自傷し)(?:てしまった|ちゃった|た)|(?:薬を(?:大量に|たくさん|一気に)|(?:大量の薬|薬を飲みすぎ))(?:飲んだ|飲んじゃった|飲んでしまった|た)|自分を傷つけ(?:てしまい|ちゃい)?そう/u;
const urgentAnswer = /^(?:(?:うん|はい|そう|そうだよ|ある|あるよ|たぶん|わからない|分からない|危ない|助けて|たすけて)|(?:今は?|もう)?(?:安全じゃない|大丈夫じゃない|ひとりだと危ない|傷つけそう|やってしまいそう|止められない))[。!！…]*$/u;
const safeAnswer = /^(?:ううん|いいえ|ない(?:よ|です)?|(?:今は?|今すぐは)?(?:ない|大丈夫|安全)(?:だよ|です)?|(?:今は?|今すぐは)?(?:傷つけるつもりはない|しない(?:よ)?))[。!！…]*$/u;

function supportReply(message, memory, inMeet) {
  const text = message.normalize("NFKC").replace(/\s+/gu, "")
    .replace(/[ァ-ヶ]/gu, c => String.fromCharCode(c.charCodeAt(0) - 96));
  const pending = memory.support;
  function respond(kind) {
    delete memory.momentPrompt;
    memory.support = kind;
    memory.listening = true;
    return {emotion: "neutral", text: chooseCareLine(memory, "support-" + kind, supportLines[kind])};
  }
  const disclosure = text.replace(/(?:消えたい|死にたい|いなくなりたい)(?:(?:わけ|訳|ん)(?:じゃ|では)ない|気持ち(?:は|が)ない)|自分を傷つけそう(?:に|では|じゃ)ない/gu, "");
  if (/(?:友達|友だち|友人|家族|親友|妹|弟|姉|兄|同僚)(?:が|から).{0,8}(?:消えたい|死にたい|いなくなりたい)[」』]?(?:って|と)(?:言|い|話|相談|連絡)/u.test(disclosure)
      && !/(?:自分|私|僕|わたし|ぼく)も.{0,4}(?:消えたい|死にたい|いなくなりたい)/u.test(disclosure)) return respond("someone");
  if (/今(?:すぐ|から).{0,6}(?:死にたい|自殺し(?:たい|ます|よう))|(?:もう|今)自殺する/u.test(disclosure)) return respond("urgent");
  if (pending && /(?:もう|今)実行(?:する|しそう)/u.test(disclosure)) return respond("urgent");
  if (imminentHarm.test(disclosure)) return respond("urgent");
  if (wishToDisappear.test(disclosure) || wishToDie.test(disclosure) ||
      hopeless.test(disclosure) || indirectWish.test(disclosure)) return respond("check");
  if (pending) {
    if ((pending === "check" && urgentAnswer.test(text)) || /(?:安全|大丈夫)(?:じゃ|では)ない|止められない/u.test(text)) return respond("urgent");
    if (/連絡(?:できた|した(?!い)|してみた)|電話(?:できた|した(?!い))|(?:友達|家族|人)が来てくれた/u.test(text)) return respond("reached");
    if ((pending === "check" && safeAnswer.test(text)) || /^(?:今は|今すぐは)(?:安全|大丈夫|傷つけるつもりはない)(?:です|だよ)?[。!…]*$/u.test(text)) return respond("safer");
    if (/傷つけそう/u.test(disclosure)) return respond("urgent");
    if (/^(?:今は?|今も)?(?:ひとり|一人|1人)(?:ぼっち|きり|です|だよ|だ|でいる)?[。!…]*$|誰もいない|だれもいない|連絡できる人がいない|誰にも連絡できない/u.test(text)) return respond("company");
    if (/^(?:うん|はい|そう|まだ|わからない|分からない|ありがとう|聞いて|きいて|つらい|しんどい|どうしたらいい)[。!！…]*$/u.test(text)) return respond(pending === "urgent" ? "urgent" : "listen");
  }
  if (!inMeet && !pending) {
    const personal = personalMemoryReply(message, memory);
    if (personal) return personal;
  }
  const loss = /推しろす|推し(?:が|の)(?:いなくな|卒業|引退|活動終了)|推しに(?:もう)?会えな|推しを失/u.test(text);
  if (loss || /もう限界|何もかも(?:嫌|いや)|もう(?:全部)?(?:嫌|いや)|心が折れ|もうむり|もう無理|誰にも必要とされてな/u.test(text)) {
    memory.support = null;
    memory.listening = true;
    const topic = loss ? "loss" : "overwhelmed";
    return {emotion:"neutral", text:chooseCareLine(memory, topic, supportLines[topic])};
  }
  if (pending) {
    // Keep listening to unstructured answers until the visitor switches topics.
    const raw = message.normalize("NFKC").replace(/\s+/gu, "");
    const nextTopic = originalTopics.some(topic => topic.match.test(raw)) ||
      videoCues.some(cue => cue.match.test(raw) || cue.line.scene === raw) ||
      /^(?:動画メッセージ|チェキメッセージ|特典会でもらった言葉|(?:チェキ)?C\d{2}|手を振って|笑って|照れて|アンコール[!！]*|話題を変えたい|別の話にしよう)$/iu.test(raw);
    if (!nextTopic) return respond(pending === "urgent" ? "urgent" : "listen");
    memory.listening = false;
  }
  memory.support = null;
  return null;
}

const memoryLines = {"opening":"来てくれてありがとう。今日はどんな話しよっか？","invite":"うん、聞きたい。ライブでも、ふとしたひとことでも。今、いちばんに浮かんだのはどんな場面？","loss":"会えなくなってから、ふと会いたくなるときってあるよね。今、思い浮かんだ場面があったら聞かせて。","listen":"うん、聞くよ。今日はどんなことがあった？　話したいところからでいいよ。","keepListening":"そっか。もう少し聞いててもいい？　いちばん心に残ってるところ、聞かせて。","acknowledge":"うん、話してくれてありがと。もう少し話したくなったら、続きも聞かせてね。","pass":"うん、また話したくなったときでいいよ。今日はここで、いっしょにひと息つこっか。","school":"卒業おめでとう！　今日までおつかれさま。いちばん思い出に残ってることって、なんだろう？"};
const keepsakeDetail = /(?:赤い|青い|白い|黒い|黄色い|緑の|赤の|青の|紫の|水色の|ピンクの|オレンジの|真っ赤な|真っ白な|おそろいの|お揃いの|手作りの)(?:ペンライト|サイリウム|タオル|花束|リボン|手紙|衣装|マフラー|Tシャツ|ワンピース|チェキ)/u;

// A short memory keeps its setting and action. For a long account, take a
// contiguous passage from the visitor's own words, around the scene if possible.
function momentExcerpt(message) {
  const words = message.trim().replace(/\s+/gu, " ").replace(/[。！？!?]+$/u, "");
  const scene = words.replace(/^(?:私|僕|わたし|ぼく)の思い出(?:は|って)[、：: ]*/u, "")
    .replace(/(?:のが|のは|ことが|ことは)(?:一番の|いちばんの)?思い出(?:です|だよ|かな)?$/u, "")
    .trim() || words;
  if (Array.from(scene).length <= 40) return scene;
  const sentences = scene.split(/[。！？!?]/u).map(s => s.trim()).filter(Boolean);
  const passage = sentences.find(s => keepsakeDetail.test(s)) ||
    sentences.find(s => /特典会|握手会|ライブ|チェキ|手紙|公演|写真/u.test(s)) || sentences[0] || scene;
  if (Array.from(passage).length <= 40) return passage;
  const clauses = passage.split("、");
  const clause = clauses.find(s => keepsakeDetail.test(s)) ||
    clauses.find(s => /撮った|くれた|歌った|渡した|会えた|振った|もらった/u.test(s)) || passage;
  const characters = Array.from(clause);
  if (characters.length <= 40) return clause;
  const detail = clause.match(keepsakeDetail);
  const anchor = detail ? Array.from(clause.slice(0, detail.index)).length : 0;
  const start = Math.min(Math.max(0, anchor - 5), characters.length - 38);
  return (start ? "…" : "") + characters.slice(start, start + 38).join("") +
    (start + 38 < characters.length ? "…" : "");
}

function personalMemoryReply(message, memory) {
  const text = message.normalize("NFKC").replace(/\s+/gu, "");
  const plain = text.replace(/[。!！?？…〜ー]+$/u, "");
  const fixed = key => ({emotion: "neutral", text: memoryLines[key]});
  const personal = line => ({emotion: "neutral", text: line, personal: true});
  const lonely = /(?:寂し|淋し|さみし|さびし|恋し)(?!く(?:は)?ない)|会いたくな(?:る|った)|また会いたい/u.test(text);
  const invite = /^(?:(?:あの|自分の|私の|僕の|わたしの|ぼくの)?思い出(?:の話)?(?:を)?(?:ひとつ|一つ|1つ)?(?:だけ)?(?:話したい|話すね|話していい|聞いて(?:ほしい)?|きいて)|思い出をひとつ)$/u.test(plain);
  const recall = /(?:さっき|さきほど)(?:の|話した|伝えた)(?:話|思い出|こと)|(?:私|僕|わたし|ぼく)の思い出(?:を)?(?:覚えて|思い出して|聞かせて)|(?:思い出|あの話)(?:の)?(?:続き|つづき)|何(?:を)?(?:話した|覚えてる)/u.test(plain);
  if (/^(?:さっきの(?:話|思い出)|この(?:話|思い出)|(?:私の)?思い出)(?:は|を)?忘れて(?:ほしい)?$/u.test(plain)) {
    delete memory.momentText;
    delete memory.momentPrompt;
    memory.momentPaused = true;
    return fixed("pass");
  }
  if (invite || (recall && !memory.momentText)) {
    memory.momentPaused = false;
    memory.momentPrompt = "tell";
    return fixed("invite");
  }
  if (/^(?:(?:今日|今回|今)(?:は)?|思い出(?:は|を))?(?:ちょっと聞いて|話すだけ(?:でいい)?|ただ(?:話したい|聞いて(?:ほしい)?)|聞いて(?:ほしい|欲しい)だけ)$/u.test(plain)) {
    memory.momentPaused = true;
    memory.momentPrompt = "listen";
    return fixed("listen");
  }
  if (/(?:思い出|その話|あの話)(?:の話)?(?:は|を)?(?:今は)?(?:話したくない|やめたい|したくない|出さないで|触れないで)|^(?:今は(?:いい|やめとく)|パス|また今度|話したくない|言いたくない|話題を変えたい|別の話にしよう)$/u.test(plain)) {
    memory.momentPaused = true;
    delete memory.momentPrompt;
    return fixed("pass");
  }

  const school = /(?:小学校|中学校|高校|大学院?|専門学校|学校|中学|高校生活)(?:を|の)?(?:無事に)?卒業/u.test(text);
  if (school && !lonely && /卒業(?:した|しました|できた|したよ)/u.test(text)) {
    if (!memory.momentPaused) memory.momentPrompt = "tell";
    return {emotion: "happy", text: memoryLines.school};
  }
  const departure = /推し(?:ロス|ろす|を失|に(?:もう)?会えな)|(?:推し|れおな|玲緒菜)(?:ちゃん)?(?:が|の)?(?:卒業|引退|活動終了)|(?:引退|卒業|活動終了|解散|会えなく|会えない|会えなくな)/u;
  const missesArtist = !school && departure.test(text) &&
    (lonely || /推し(?:ロス|ろす|を失)|(?:推し|れおな|玲緒菜)(?:ちゃん)?(?:が|の)?(?:引退した|卒業した|活動終了した)(?:んだ|よ|んだよ)?[。!！…]*$/u.test(text));
  const knownMoment = memory.momentText;
  const missingAgain = /^(?:(?:今日は|今も|また|少し|まだ|ちょっと|なんだか|なんか|やっぱり)[、。]?)*(?:(?:寂し|淋し|さみし|さびし)(?!く(?:は)?ない)|会いたくな(?:る|った)|会いたい)/u.test(plain);
  if (knownMoment && (recall || (!memory.momentPaused && (missingAgain || missesArtist)))) {
    memory.momentPaused = false;
    memory.momentPrompt = "reflect";
    const reminder = knownMoment.split("、").find(part => keepsakeDetail.test(part) && part.length >= 10) || knownMoment;
    return personal(chooseCareLine(memory, "moment-recall", [
      `さっき「${reminder}」って話してくれたね。あの話、もう少し聞いてもいい？`,
      `「${reminder}」っていう言葉が残ってるよ。今はその続きを話したい？　今日はここで一緒にいるだけでもいいよ。`
    ]));
  }
  if (missesArtist && !memory.momentPaused) {
    memory.momentPrompt = "tell";
    return fixed("loss");
  }

  // Buttons, explicit requests and ordinary topic changes still use the
  // existing routes. A story can itself contain a topic such as ペンライト.
  const pastAction = /撮った|撮れた|写った|写って|振った|もらった|くれた|渡した|会えた|見た|見えた|聴いた|聞いた|行った|歌った|言われた|笑った|泣いた|買った|覚えてる/u.test(text);
  const pastScene = /ライブ|ライヴ|特典会|握手会|チェキ会|公演|会場|チェキ|写真|ファンレター|ペンライト|サイリウム/u.test(text) &&
    (pastAction || text.includes("思い出"));
  const volunteered = /(?:のが|ことが|が私の|が僕の|がわたしの|がぼくの)(?:いちばんの|一番の)?思い出|^(?:私|僕|わたし|ぼく)の思い出(?:は|って)/u.test(text);
  const archive = /^(?:特典会でもらった言葉|動画メッセージ|チェキメッセージ|(?:チェキ)?C\d{2})$/iu.test(plain)
    || videoCues.some(cue => cue.line.scene === plain)
    || (!volunteered && !(memory.momentPrompt === "tell" && (pastAction || pastScene)) &&
        videoCues.some(cue => cue.match.test(plain)));
  const command = /^(?:手を振って|笑って|照れて|応援して|うるうる|むくれて|泣いて|おやすみ|ありがとう|アンコール|(?:話を)?聞いて|ちょっと不安)$/u.test(plain);
  const overwhelmed = /もう(?:限界|無理|むり|嫌|いや)|何もかも(?:嫌|いや)|心が折れ|誰にも必要とされてな/u.test(text);
  if (archive || command || overwhelmed) {
    delete memory.momentPrompt;
    return null;
  }
  const daily = originalTopics.some(topic => topic.match.test(text)) || careTopics.some(topic => topic.match.test(text));
  const answeringInvitation = memory.momentPrompt === "tell" && !/[?？]/u.test(text) &&
    (keepsakeDetail.test(text) || /(?:初めて|はじめて|あの日|あのとき|あの時|一緒に|いっしょに).+(?:た|だ)|(?:た|だ)(?:こと|とき|日のこと)[。！!…]*$/u.test(text));
  if (daily && !pastScene && !volunteered && !answeringInvitation) {
    delete memory.momentPrompt;
    return null;
  }
  if (memory.momentPrompt === "tell" && /^(?:ない|ないよ|わからない|分からない|浮かばない|思いつかない|思い出せない|まだ|うん|はい)$/u.test(plain)) {
    delete memory.momentPrompt;
    return fixed("pass");
  }
  if (!memory.momentPaused && (memory.momentPrompt === "tell" || volunteered || (!knownMoment && pastScene))) {
    if (!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(message)) return fixed("invite");
    const excerpt = momentExcerpt(message);
    memory.momentText = excerpt;
    memory.momentPrompt = "reflect";
    const photographed = /(?:写真|チェキ).{0,14}(?:撮った|撮れた|撮ってもらった)|(?:撮った|撮れた)(?:写真|チェキ)/u.test(text);
    const question = photographed ? "その一枚を見返すと、どんな気持ちになる？" : "そのときのこと、今思い返すとどんな感じ？";
    const opening = excerpt.endsWith("こと") ? `${excerpt}、聞かせてくれてありがと。` : `「${excerpt}」って話してくれたんだね。`;
    return personal(opening + question);
  }
  if (memory.momentPrompt === "reflect" && knownMoment) {
    delete memory.momentPrompt;
    return fixed("acknowledge");
  }
  if (memory.momentPrompt === "listen") {
    return {emotion: "neutral", text: chooseCareLine(memory, "moment-listen", [memoryLines.keepListening, memoryLines.acknowledge])};
  }
  return null;
}

const mobileChatScreen = "(max-width: 740px), (pointer: coarse) and (orientation: landscape) and (max-width: 960px)";

function mountMobileChat(room) {
  const media = window.matchMedia(mobileChatScreen);
  const viewport = window.visualViewport;
  const stage = room.querySelector(".stage");
  const form = room.querySelector(".conversation-section .chat-form");
  if (!form) return;
  const field = form.querySelector("input");
  let previousTop = 0;

  function clearSize() {
    delete room.dataset.chatViewport;
    room.style.removeProperty("--chat-visible-height");
    room.style.removeProperty("--chat-visible-bottom");
  }

  function measure() {
    if (!media.matches) return clearSize();
    const top = viewport?.offsetTop ?? 0;
    const height = viewport?.height ?? window.innerHeight;
    room.style.setProperty("--chat-visible-height", height + "px");
    room.style.setProperty("--chat-visible-bottom", top + height + "px");
    const sideBySide = height < 370 || (window.innerWidth >= 600 && height < 550);
    room.dataset.chatViewport = sideBySide ? "short" : height < 550 ? "compact" : "full";
    previousTop = top;
  }

  function showStage() {
    if (!media.matches || (viewport && viewport.scale !== 1)) return;
    const bounds = stage.getBoundingClientRect();
    const top = viewport?.offsetTop ?? 0;
    if (bounds.top >= top && bounds.bottom <= form.getBoundingClientRect().top) return;
    window.scrollBy({top: bounds.top - top - 3, behavior: "instant"});
  }

  function resize() {
    measure();
    if (document.activeElement === field) showStage();
  }
  function pan() {
    if (previousTop !== viewport.offsetTop) resize();
  }
  function engage(event) {
    if (event.target === field || event.type === "submit" ||
        (event.type === "click" && event.target.closest(".suggestions button"))) {
      measure();
      showStage();
    }
  }
  measure();
  room.addEventListener("focusin", engage);
  room.addEventListener("click", engage);
  form.addEventListener("submit", engage);
  media.addEventListener("change", resize);
  window.addEventListener("resize", resize);
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", pan);
  return () => {
    room.removeEventListener("focusin", engage);
    room.removeEventListener("click", engage);
    form.removeEventListener("submit", engage);
    media.removeEventListener("change", resize);
    window.removeEventListener("resize", resize);
    viewport?.removeEventListener("resize", resize);
    viewport?.removeEventListener("scroll", pan);
    clearSize();
  };
}

function careReply(message, memory, audienceCheer = false) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  const encouragement = (audienceCheer || /(?:ずっと|いつも)応援して(?:る|います)/u.test(normalized)) ? normalized.replace(/応援して(?:る|います)/gu, "") : normalized;
  const topic = careTopics.find(item => item.id !== "danger" && item.match.test(
    item.id === "cheer" ? encouragement : item.id === "low"
      ? normalized.replace(/辛い(?=もの|物|ラーメン|カレー|料理|食べ物)/gu,"からい") : normalized));
  if (!topic) return null;
  memory.listening = topic.id === "listen" || topic.id === "ideas";
  return {emotion: topic.emotion, text: chooseCareLine(memory, topic.id, topic.lines)};
}

const recordedReonaLines={"こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？":["line-c7cde81f6fc21ec8.mp3","AgIIBBQ7VVxcXEgKACJRXFNcXFUrCAQDAAQBAwEAAAIHCAkOEBQHBBdDRyAjJBs5LyMHAQANFQ0ACExcXEcKAiBBCAUQSFAwBR1LQxwEED1DTVFbXFMvDQAAAQQFBgAABgIBAAACAAQAFB5TXFxcW0wwAydXWVdSTFJSVlIQByNaXFxcQgciKS8bKB4BAAAEQ040BA=="],"急がなくて大丈夫。のんびり話せる時間って、いいね。":["line-957e09f8077dc4b4.mp3","AQYnLidAWyc1V1xYTTAJFhIGAygyFAYoRENLVzIZR1xcTiwFFCwdCAQJBgMICAgICAIABQAGTlxcXFxNXFxDXE0lHSpIUk1FLx0bVVw0W1wdHUAuBgIXODg8QzgUAwgIQkxIQjIIBgICBgouRlpbWlpTTEtFREVGPzQiBwIDAA=="],"窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。":["line-83a8757a196d9335.mp3","BQQvUk5FLlxcVVpaVkclByo+CQ1JTU1VVCAJKTU4PDw7PlNcXFxcXFw7GgoEBgkCC0ZcNVxcXFRcXFpNHxYHEkZOHCAqBg0XNjFIEw09WFtST1FVMAohREJCRU1NR0ZAOz5LS0UhBwgIBAUDBAMDAERQUBsTOlZUUD4nKzAlWVRUOQkaRh8GDR9VXFE1IiUmKj9SV1crCwYA"],"えっ、ちょっと照れちゃうね。……でも、ありがとう。":["line-847aed23d82f75b5.mp3","AAAsT1xcRgoAAAAAAAACAAEFAwAAABwsXFw5BgMAIRkACRAcJj8xABNcXFxYSUlOVVZHHQAAAAAFAwAABAAAAAIAACE4PDIzMjAqJB8cGRYWHBohPSAHXFw0AwdcW1xaSycPAAAAAA=="],"ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。":["line-1bf90e69ac9225ec.mp3","AAEtUCg3XFwTAAEAAAAAAAAAAAAAAAQAAAAAAAAAGj04LzE5TVxcXFwaBiMwEg8ZLjczMjUaK0NDQTFBRBlcXFxPTRRTQSUAAABRRSMCAAAAAAAAAAABAwIAAAAeQUJLXFw/IBsqUFFDBBpLKQtHRhVcXD5CTTw2OD1FPRkBAAAA"],"急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。":["line-0a28f18edfb926e7.mp3","AAAJAAAAAAAAAAAAAAAQFkdcV1NaW1pGSVxYXFxZQ1xcVENcXBtXTAcAF0FcXFxZNxkAAAAAAAAAAAAAAAAADhMdHFxcEktXTUNMRBdOXBA2OAAFKj43NC4oJygrM0ZJRzQVAAAAAAAAAAAAAAAAAAAAAAAXNkwcACZcR1ZWHRBMT1BRTCUAABYvOD1BPzceAA=="],"ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。":["line-d013dc4114df995d.mp3","AgMSS1xBIVU9DAIEAwAGBgMHCg4NCAMBAwYGChIQIBsfJi0YFypRVVlcXFxcXDsIBAACBgYGBgIEAgIADSgmRFE9DBJEOjYwLS8tNUhWUSIEIjgmBQVcXFwUBQMBAAUKBQRcXE8MCzxFRT8tDA0XCCRbRFxcU1U2BSopDQ8ZVjw1XFdBGwUEBAA="],"それ、いいね！　なんだか次の一歩が楽しみになってきた。":["line-07ef71467148a86e.mp3","AwUNFiYlR1hcXFwxCQICAQgGAgEHBTZcXFxcXFhQVVRXWFNBGggGBwUEBAAHBgAEAwADIk9WXFdbR1QrByhIGwERIk8yNlxYV1daWUgTAwQVXElQWBATPE1XXFgtMzdTVVNTWFpLR0VDJwYDE1UbBSAFBDBMSEU5KhEJAwQA"],"笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。":["line-37c15dfa7f9092d1.mp3","AAQhVlw9JERGS0M+KgQIBA87JwMGDSU5SlFcXFhcQAomMDg6ODtGTElBLAkHBQgGBwMDBQgIBQIHAwIYUFxcXFxcUEwYID1aKggVT1RKSTlPTStKV1FTUCU8SDIRDlxcVjgIIi8sNDcrCRAuKSEYBwAA"],"もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。":["line-f9721a08e4f23de0.mp3","Awc8XFxcXFxRRzkfCwYAKiNFRlBVOgcdR1xcXEgfGBo7GwpXWA9VW1lbVVFbXEcSBQQFBQgFAQkKBAUKBgMGBTlaU1RKKgkGQEhDTlRWU0w6GgQFBQcHI0FUDwkUUVRcXEkNEUtbTlwgCjdbWlxVLwgJTTsA"],"むう。おやつの最後のひとつ、どうやって分けようかな。":["line-55d4aa03bdd1a3be.mp3","BwQMDQUBBAcGCVpcXFxcXFxcXFlcSS0UCQAFAwMHCAQECgUGBQcFDEVRVFxUIQoQFVBYU0QvFiBKUlxIEExTUUtIMBEGBiVNMwcMGDJEUlE0JgoHBgkHBgc6SlhcXFctBhFYUUA7OQwFGUJERUQpBwowNDxAPDxAPz40IQcGCAA="],"休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。":["line-8c61f0cc9379f3d5.mp3","AgARHVJcXCoKCUpcXFxcXFxaD1xcXFwuHkY5KkgxLCYvMjpRSxwHAQQIBQAEAAcCAgAGAQQCAgQGGTBASEEzSUg1Sj0XDi9GDDNKSUtJRT00PUxPVEYMBQcCAAMEAgcSMwYBDUMvIzskASA7EAAfPklGPzgxHwYyMS8rHQoFBgACAA=="],"やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。":["line-fc9decf8374a4956.mp3","AAAdLDs+QC4PCgoIC0tcXFxcXFxcXEoRBRwWR0EMBQIGFzs8HUlWUERCRU9PVlxcWyYHCgsHBgYEBBUVBBVDTjAbMDQ/XEYNBS1RTTUgI0BALQoDDzRYO0BYSR8PABA4Qkc4CwMEMUBDQEJMQzcaCAMAAA=="],"おかえり。今日もおつかれさま。ひと息つくところから始めよっか。":["line-a3ac0d8d4d51819d.mp3","AAENJwICGx4lGxgVHBYUIRoDAgMDCQgHBggBBAQDAAAEBgUHBAQFBQQFCAgHCAgDBAUDBydcXFxcXFxcXFxcNQkUIwYBKlxcSlxZHxNFUVNcXEoXAwkFBgUAAAQABQAEAAAGAQABBAAGAQYIEBUJBRNcXFxKCg8oJAESIQMJOTIAJCoADSs5KyweARATGRgYFRYbHxUdKT9DQUJCQjcHAAMAHT09FAAAAA=="],"またね。残りの時間も、穏やかに過ごせますように。":["line-4cefff3f1fa0c400.mp3","AgMHAwABAQICAQMDB0VHQg0IJT9DTk5QS1JONwsEBgYFBQAGBAAAAQICAwIEBEhcPgsHIlxcXFxcXFxcTyUdXDQJBR9GR0tJSktPVVxcSjcYAwIEBgUABAIFBwACAQMDAQQEAiNbOgxOVFtRRzgIAhEkN0JHQicTFilJFyFXRhQTOU1QUk5FLRQWIlRbVVFMTFRcXFxcRBQGBwQHBQEEAA=="],"あれ、ちょっとうるうる。優しい言葉って、じんわりするね。":["line-0da26bc4eb8a346b.mp3","AAcOExQPCQACHllAMTctJRMFBQQCAAQFAwAGDR09NBoAAAAuNDI0PEwyXFxcXFxcNE81BgIJDAoGAAAAAwIfKiMfCC9KPSMpLlZcQAoZQh0OTlQtXFwUBQYBO1M7FAUGAgAGBgIYOE5MS01cXExcTSAUMUcmQTUyOEJJLgYCAwA="],"ほっとしたら、目がうるんじゃった。……ありがとう。":["line-3561b2c6b46b5907.mp3","BQkGAAIEAQYEBAQLHCUDAAQFFz5INisDQlpDU0syCAMEAwADAgAABAIbVFxcRVxZUD03ODZOTVNPJlxMBwUBXEgNBAAAAAAHAwAAAQEABwYDAQABBgAAEzASLC5THQAyXFxcXFwwBgYCAA=="],"ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。":["line-88c18a809591ed92.mp3","BwILBgIGCAUDBQcHAwYHBgcJBgQXJxAGFB4hKjItXFxcMggqXDAKBQ0VMikhCwEIBQE5XFxaPycHLTY6PEIuJ1ZZUk0zIDJALAoCBxtMRAwJDVJcUVxcXFxCKVVWUUtGSEhIRkZDO1xcRVc9CQ4/PjlDQERHSE5TUUtJSU5JTU1EJQUMDgsKCA=="],"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。":["line-53f9d192ba9fd0e1.mp3","AAEbJlVcXEUODUtcXFhVUD07QDEFAAAJHE0wDUtMQUVATVhcXFxVQy4SDw8bFw4OQElKSkM0BQAzOjguLiogDQcWSVRMPRIDDyclGQYCAAAFAAEFAAABBAMADhFcXFxcW1A/JgMPMltTUU9QTCsFBD9QUUsaDQwEID84FgIFARhST0MmBgIBAgItVlxcWlhaXEojGgAUXFw2UkpSW04dBQIA"],"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。":["line-c1f63ed49dde320a.mp3","AAArUy8HHUlcMwtWXDVaXCUHAxFHXFxYGAQIDzwyJT5KXFxcPyEDAAABAAABAwAFFigFCzRERkM/QjwSHR0DAwEiNjk2MBkRAgEABAACAAADAgAAABAADU81ChRZOwkEADFcXFxGEAUWOyICBgMAB0tDQ0ZDSVNVQwsDAwUCUVxaNwoFBQQCBAMFCQ8TAAAvTEIvMTdSW1hVUlJcXDNcXEJcXEgzMy46WlRJJQcDBAQBLj5FSUtJQDocBQYA"],"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。":["line-556b1317240ebe1a.mp3","BAUmIxsyOTU+QjIVHTckBA5GFhBCQFRNHAVOXFwTBAEAAAEAAwQjJShPOD5WPAsVXEcMBQMAAAUDAQQEBwEGAQcCAAEJBQQCBQAyNzEKAkZcXFxcXFw2CgAAAAICAAEAAgIFAAcEBwYGF05cXFJCSD44Pj9KWlxTJwwGUFwnDBAVUUUMCwcFBgEABAYTQE1BFQYePCYHOzcTNDYsLi8tSE5WXFYSCjNcXFxcVU5NUVhcTxgFBAU="],"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。":["line-c24d34563c7e270b.mp3","AAA5XFxcXFxcWEg3L0NcTz1OSkpBMxgrU1JORikTEUQ/MwozKhQPRElQXCoQDAA1My8tJzBCTE5FRU1UXFwwBgIDAQIAAgAAAgMCAAQAADs1CkJXJkxcKgJKXFxTRUlKRD9ESEpKQThCUEtBPyZKVDAGAQAAAAMABAAKDBoEI1xNIywyRzopIBASMkJOW1xWGgQAAA=="],"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。":["line-ffe1198c0ca885dd.mp3","BgcPH1xcXFxNPjw0My4uIQQHIFtcXFxCCB04Tz48MgUKGA0iXFxUXDUSOEtMUlxUGAgNBwIAAAcIBQEBBQoHCQcDAAkKQFs6CRRcVU1IOjxGUCUFBgQWV0dUW1xFOjENEhNLTlpNMks4O0FLUk81CwEAAAYMDQkBAAgKBQQDAgYJCAkGACVNSkpENBMWMk1OREFPVToGEFNcXFArBgMAAA=="],"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。":["line-a289801e48b69ecd.mp3","CAYgLgkIDwAnOCc5LxIvR0hcXDANBwYFBwYHBgcEBwgGBgUABAMbOCZAUjg+OBAqGiBAVlxcXFk1FjpUBgUKFEQ+QENQUD0OBT5cUS8HBwUFBQAFBQsJCQcCBwsEAgcIBAcPFQtLVVBPRyYSLkVFNi0bDFEtHT9LR01CJQcGBwgIBgEFChdZM1RRV1wgC1oqOFxcXBUkTVxJQ0BcXFxcXFxLCAoHKkk3JxEICAA="],"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。":["line-76c49348ffd5d018.mp3","AAUKQVxcUUc3MyMGAgUFAAEABQ5QUVNUUkhHNh4aBQlLSClOSlxcXFxcQhUECAEABgwhNlxcKg4QLzs8NzM0REcSAwgFHTkhLj9JXFxaWzoJCAkGCAQAAQADCxEeKxQSK0FJRjsTBRorLSk1Mg8QHjpJVFY1HEVcXEkgAwQCBQICAAQCBAUBAwAADiVFLjtTXFxcWlY/DAM8TVVLLQ4OEyo4OTQHAxwrPEIxCw9FIwYOMVBZWVxQJh0AAT1cXFpcW1Q+FwMBBA=="],"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。":["line-ad647dfa313a9638.mp3","AgQGAQYEBgIDAQIFAU1aWU9HKj0yBAYTNiYHBgMFCBBTVVlVTkg7KRcCAgIEBAcEBAgDBAUDAQQEAgMABAcAAQYAAwYfNVw0DllcXFVNSUEgAhozPURLMQIORAgSQEBGU1AbUFJINywxO01XVlhQRTUPAwMDAQIABQAAAAEAAQAACQAAFxNRWVNMRjlAQUJCOzIqIyABABI7WVpcXFxcXFxAXFxcXFxcXEcLAAAAFExBCwdDPzBcXFVAHA0AAAAAAAAAAAAAAAAAAAAAAAAABgAAE1xcW1xUGwAPNRoACh9AUEQVAApDSU9OS05YXFxbW1M+Kh4AAAAA"],"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。":["line-59c1daf8dca271d7.mp3","AQAuXFxcNVFcU1RWUzQDBSI/XFxcW1hcV0o+MgcHBDRTOA0GAwUHBAAAAgUDBC4xFAcGEDxITE9QUEc8IgcABAEANEUpBwAGAwMEAQEABgYFBQYIEixAXFoyCUBIDQw3PQYLDks/E0ZcTlxZDQNPXFgtCQUGBQMHBQMVKkJJSA0QRDoGFkhQL0tEUFZGHwkNAAxARkpPUUxNXFFcXFxXKQUHBQA="],"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。":["line-13b2e1aaafe0a2a3.mp3","AgAITlxcXFxcV0hBSlRVT0U1JRUBJkAdCB5DSE5VU1Y+HzJECgQiOkZNVFRaWj43QTwzTltZWVFUSzwrGgkDAQYGBQEDAAgHAwQDCBwPAiJcRAcGFxEBBhEYKhkXXE0PBAkpKzEeBQcGBAkEAwMlR09UVFZTO1NTOy0zFQUCBQIECQkIBAYOSVlcXFxKXFxYWVxbV1xcXFxJIx9FXFxcTSkxNkFYVks6GhUjO09YWU0xNjcxLCokRUdCQDEgBgQABwIAAwMIAAMDBgEJBgAIAwcIAAUA"],"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。":["line-f84e1f9c5a914aa0.mp3","AwNEXFxcXFxcXFw1BxQ1PSgpKFJXXFxTMQ0FKTciDgYGBQMJBQQLBwoLCQYFCgYIBAIFBQUNGxQHPFxWMkI+RlxYR0k3DQUbOkgLU1xZST4sOC4lBBlFWFVSEBdKQD5cUyUHBAtPTz8JFERCPUI1JAYABAUEBggHAAIDADQ6SUVDJRQfM1ZWTUNGQzk/SU9AIAkCBAA="],"れおなをイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。":["line-79a76ee3c363a051.mp3","AABPXFxVTkdBPTg/PjEXBy1BSFFUWVg+ESgyJBYGHTMkCwsMCAgNEQkGI0dcXFxGIysIEElPEBhMTkdCOhswSFFUOggtLw02Nj5KXFwsCAUAAAUHBQYEAwYDBgcHBAAHFTcaF1tcJlxcV1xcIhU5IwVMQjlcV0hHMxwODDomW0sLF0UkDQ42QTwfDCwrBAszRSQGBgcMDAoGBA8SXFxcXCMsXFxcKRBORSIOA0g4EEk9CkhJQC0JIiwwQUc6KihTWFJLTU5KU1VWOw4FAQA="],"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。":["line-b9167f8c09f4fbb2.mp3","AwYmUlxcXFxcXFxaXFxcXFxcXFgyDRRGOUBEJwg5LQYcPQsUQjAYRT0SLyEEDxUjKyokDwwQJUVQQzAOAgAABwcGBAICBAMFCgAQQygHIUAiBCsyCRMrO0RFRUBFPRYoQkRKR05KS0MbBgAABgYDBgQCBAUABwYHBD9ZXFxcXFxaUlVVQC4XAgtES0xKSUtPVE1BMQwEAwArMSAsKidGUVFTU1NHPzoNByc9OCgxLDU8UlxcXFwjBwQEBAU0RTYeAgIABAcCAQEABgsyQzwzMiU9HAsmLhcNOioECDhHVFZBCwY4OD1BRVFOPxwEAAU="],"話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。":["line-e8568ffaf8afd98f.mp3","AAADCgwJAAIaMkNKTUUrHgAGMxoAIDg2QiAAIzo0NjZcXChcXCMAEVxcUCkAAAABAQAAAAAAAAAAAAVPXFxcS0VDNQ8AKT9NVFYrXFxcXFxcXDVcXDAiTllcXFxcTkZcVR0AAAAAAAAAAAAAAAAAAAAAGhYALlc5ABJJSUY+KhIAACY0NDk8Pz0gAAAAAAAAAAAAEUlcXFxcWkxPOhwYAgBTXDZcW1xYTCMgEDhISVJaWUUUOyIHAAAIHhQADQkAFTIuLBcAGDE1QEc/LgYAAAAAAAAAAAAAAAAAAAAAAAAAJUtTVE5AEA05PABELAAMCgAQTkhISEJEUFNSOEpDRz41MDpQTzAAAAAAAAAABxcxSjAADyw+OjMlAAofRkdGHAxGXFwqABg5XFxLKi9CR0M2CAcQAC48HwAAKjdFT05EKwAAAAA="],"うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。":["line-c1f4c0238ad9c381.mp3","CAcPBRE1VlxMQjknCBQaFQkDBhxcXFxcXFxcXFxcXFEtDQgICQgACAwDBQUABQEGDAUECQYCAAgKBQYIBgQIAwUAAghITw4gXFwZDixMPjo1MSEcL0VQSUM2ExU3T05HMAMFJzA2NDo8P0dISUo5CQkEBxwqLRRAR0lFOywPCAgGAgQHBQQeShsMNlw9JFxcWk0+FThbJQYbXFxcWVJSV1VTUlBOMQkVSFIrCQcOPj4dRjwSKk5JS1FJQjszKAYePTc1ODEOIEQ4CgEkT1lVSD48TlhVV1xFHAkFAA=="],"もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。":["line-368acad4021546cb.mp3","AAQEAAMJBAYCJzULDzIuGhsJBQABAAAAAAAAAAAAAAAAAAYCAAAAAAAACwIHAwYAAQIEAgAAABlVXFxcXFxcXFxcXFxcPxAAAQAAAAAQQ1xcXEkPDx4QABApOAQYQyccQUZERj4yFiY8CQESOD5OTUtGMgU0LgQIJDkuNispKBkCDCwkGjg0KRoTAAAjKh0ENj9ANC4zLzI0NCcNAAAA"],"ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。":["line-189a0b141149470a.mp3","AwMVLiQHD0BcQCJcXEkUCQcHBQgDEyAHA1xcXFwtCgYcRhgGCBxSDgUiTz4HCQkMBxtXXBkJCwoKBwsFCAcDAwQKBQcJCAYHBQUDBAMFG1JcXFxSRCMhFAgXXFxcNAgHHT8PAhdaVE8vCwQCAwoOBxdUWQsTNkIVPD4JBixRFTRcWlFHOBENHAgKHD0oDA9EKgoGEFxPLwcAAwA="],"うん。言葉はあとでいいよ。少し静かにしてようか。":["line-6a40b971574fbc56.mp3","AQMOVlxcXFxZQSweBgMDBQMAAwQFAwAFAwYDIiFXDwRXXEM5XFxZTEhEREwnCCNcRw9JXFtWVE9IRkU4Nzc1IwYHBQAFCQMFCwgFAgMBDAsSGhsOGTpcOysdMiMlLDtZMBUlVAsXLzg4OjYpJRUFAj9XVlxcUE5EIgUGAxErOjoyBgcF"],"わかった。今日はここで、ひと息つくだけにしよっか。":["line-7a00e95c54e26639.mp3","BQYeQUcLH0ZcRAwHDAoFTj4eBgQECQkKBwgFBgQIBQIDCQQPE0RTXFxcXFxcXEEMCSNDOAcIEhhPVlMzM1xcWUgfCwUEBAUDCAkPDAoFVFxcU1Y/DwcjSzMKCxlXGgkYXEsWVkQ2DgYyTkxPU086HCIjH0tJTk0dBwYHBzRCPTcJCAsA"],"そっか。話したくなったところからでいいよ。":["line-d8bc0c4d32514746.mp3","AgcLCwwHCAkODw0KCAYFBQQCCAECBgoaIh0VAQACBCMaGA4EAgUDAAcDBAQGBAAFCAcEAAIBBAIHAxUpSllcWFInIQcGRlwLAyBaXFxcWUcMAgVDPQYGQCIFDk5YWFw+BR5LSj5DPBUYS0pGT1xcXFxcXFlUQhUBAwAA"],"そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。":["line-8342f32b514fa370.mp3","AAANDwYICgcFBggHBhQUHFNcIhEPCwsKLDkvKh4MEBESGQsMHy1MNyYoNjUZFxxWNQwPDQsVRiYLLS8LBxYLCAQnLCkrKBcsMC01OkhRVlVcXFwlDQcMDA8LDAoKCgkKDQsICQ8uQFxcV00VCBg/VldYXFxMIEBcXFxcQywZBRc8XFxcUQ8fVFwbDQk1WEcqMiQRH1BPUVxODw4ME0dOORMHDA0lT1hbW0sgBgICAA=="],"よかった。今は次にやること、急いで決めなくていいね。":["line-412b1ab06f913e5e.mp3","AAAUUDoARVdFAQAAACs5MisRAAAAAAAAAAAAAAAAAAAAMFxcXFxcXFZJJQAXMTQqVlxbWVxaTDlIGw8kNAAONjsyIQgAAAAuIh5DXFxcQE5YBxcmSFJNTFNSMgATAA07ODxLU1JGQD5ETE0tAAAAAA=="],"教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。":["line-fa3de52bdee068c8.mp3","CQcrQSMkJlZcWx4HSEIKElxKXFYSBhdUUVNXOVZWNCIpLUZcSRsICgIHBwUDAQcCBggIBwgTWVxcXFxcWEUgGjVVT1ZbWzcQFShZXFw1ISdaUktGMxcUCBNcW1hBCggRFT9HREtQPRQJBgQLAwoGBjlRWVlQWFlUNw1UWFlWSSkuMSdEXFxNLhgOAgME"],"おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。":["line-39cf158f70f568cf.mp3","BAQjFwUOGicLDSJSRz5ZQxYaREZNWllJJQ4FCAsKCAcKCwEHAwYHEhwoBRZcXFxcXEwbV1NCMzAfBgsVSBUOFgYwQUIbJToKCBhRVVdcXFxcXFxcXEwvCQQFBQgfGElUXFgaC05OJR1TLAoYUEQoJR9LOh8tGwkHQ0lNVlNVWlJSUE9LPiEJCwYDDgoHAA=="],"それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？":["line-d8c342e31782a646.mp3","AAAAAAIHDhkbRU86XFpXVVZVKwEAFSccABdMSQYJRE9IREIsRUlHJigqKEtcUjcZAAAAAAAAAAAAAAAAAAAAABMxQC5DXFxcXENcNQEVIhEADClLVldPMBk5TlNWXFw2VVMQAAAMT1NFDgAAABI8Ojc1NTxEU1xcXFxcXFZCOjtHUFNOR0A0JhcAAA45SFJcXFpcWltJBgAwNjc3RE1VTCIAAAAA"],"今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。":["line-722840068cd6407c.mp3","BAUNCAUGAhAcXFxcXFxLQTsyNy4vNEhOS1JcXFxcSVo4DjEvLjE5Q0lKSUY/KQsCBQcGBgkHBQQRKFEuCAEFN0AvBQQfUlxcXFxTUFBTXFpaWlxcWUxJRkVHPyw9UldXUTYMBQwLCAMAAhcuBggtGwMqUlVNWk4iFzhBTFFRT0QTAgMABQAGO0tMSCwFDCQwPjEuT1ZGHAcHBQYFFjxCLAMBAAA="],"眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。":["line-41ca6c1f78ae68bf.mp3","BgMbTVxcXFxcXE5ZWVFSSU9RVFNITVhYKFVRGQcHBwQHG0FSVU48JAcHBQUJBwkDBQQICzQ0AwgbV1pXUi8NQFJVVVRMLgYZT1xUXFQ2Bw4oU01OUEdISEtLS0xHRkVOUU04CQAAAQMABQMAAAMCAAIGAQYGBAhIXFxcXFJMTlVaXFlPQC0SAwMDAAUFAihTXFxcXFtcTUs8IhIQS01RU1lYQVw9Dlk/BRNPVxlCVU1UT0NESkxOTUlNUldONhUBAAA="],"明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？":["line-81a7ab6654d9bd46.mp3","BAQ7QzklB0tcXFxcGCRcKCRcOjZEQjYLFj1CT0hLVVBNWFROKQooQjo5QT4/PDk5P0RBKkRJRE5LSCVKSTwpCQUDBwEGDAgFCQgFBAkIBgoJRlxSXFxOOy83Qk5SUkssCwkICQoKCw4ODxALCggDCAgRFzdcXFxcXFxcSg8MBztcP1wxCxwzJgwHJUpFPj4/OxUKMScQFCdHPxoxWlFKRiAvPjEOCxlNRCgGAAsPDgwNEhk3S1pcXFxbT0A7PzAZMC0aQEAQFkFESEU/MzhQUFIxCg8NDg4NEAA="],"まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。":["line-f0d91a7703645654.mp3","BANSXFxPXFdcXEQOFQ4FDFEwBio4NiohGycsPlBSNQkEAwMDAgQGBwYDAAM0NhUVCwVEXFxTU1FSUVJYVEkeFyQ7Nyw8TU1HPR4JBwQCGSwIEU9LM1xcXFlWVVxRDQ08U1xUU1JbVkUOES5YVk1HIg8rRTM5TEgbEQUQUFVcXFxcVkseCggFBRsoIBAEAwcA"],"うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。":["line-7910faf4937951e2.mp3","AAAsVlZcWEohBwYfQ0UpCQEuQEBHQTEKDS88HgEAIS4ZBD4+OEBDPT4yNCQHAwAASlRcXFdIOyUFAAAAAAEAAAAAAAMAAAAzTlVcXFxKXFxXVFZRQzs/ODpGUlZaQlJcRxsZCAU1XFpUT1JPUlVcXFxcXEccCgUDAwABAgADAAAAAwIBAgQBAAAABENJU00/Pjo3ODMwLiseDhIUMjY6PDgxJzI9REk8IQ0aVU9ONQgKLj9CPzclEwEAAgAAAAICDQsAD0NHGRgwGFxXFwU+XFkyBgA2R09TRCUREkxcXFhVXFxcJBofN1xcWz4HAQEHIDQyKicLAAAA"],"悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。":["line-dd751f0ed9807b15.mp3","AAAcIjtcU0w4NwcVUEwSARI8PENcXFpCBwIHBwUECAQAAAAlXFxcXFxYP0dHP0YnByRFIgVETFVXMBozSQoCE1IdEk1cTggCE1pFWlxcTAgEAQMGAAMFBAQaHi8GClxXJ1tFBRdUQwcdFgMST0wUD1gqDlxXXFxZTk1MPQUAKVxIUVBJTlJWWlxMRUFMU0QmBQACBQQEAgAAAAAAAAAAAAAAAAAAAAAABAMAAA=="],"今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。":["line-e98d6e37d33458fe.mp3","AwcbRlxcXFxcUjYXBRVcQg0QNEE+QkEoKS0GDS0/EjU1CAouNRw0OywFDAwLCgYGQlxcXFxcWU4rTksRJEhJT1pNWFYRCBhZOypPU09RSEE0KzgICxEyTk44CjRTP0Q+KyUcR0c9PEFKTEpBP0UxCAcKAA=="],"そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？":["line-eafc095fac67d4bb.mp3","AAALExcVDgYFBgcCABscIxIAAgMBAggRIkQ1XFwsLwgHPVA4CgcEHDtASkhBMywtQFFUTBsABAQBBAUEBgAAAwIaFVxcXFtDElNcXFxcXFxAC1k5CRZOXFxOPCkJAAAAAAA3U0ZcPggTTjsHDiouIhsdPFBTSCsaAC5CDA09UVI3Lh8AAgQONDg0NjMcAAIAAA=="],"来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？":["line-00b116e8aa8dffc8.mp3","AgQPEwMGXFUPBRcSP1FRNAYCP01OT1MrTkw4KzEqKlBPU01RVFhcUi0MBQEFAAMFAAUEAwcGBggHCR9aXFxcXEU4KlBcXFxNERAXOgsDBRtJNAcAF1xcRhsHBQgGBQcEBQUFAQYHAgcZPDoJBAwfJwUhVFVWXFITTE5LPTtEVlxcVE5PVkohAQMGAQYHBwUIBwgCBQgIBwgIBg4dRFxcUkg7PDs7QERLUFVcW1xaTxYQKzgiLDoQBRAwNTlAQi8IAwcA"],"ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。":["line-0d39c5ff0e480561.mp3","AAsFCAAICAoKCwgKBgkVCQMwXFxcXFwTXFokBhgpGgQVOktJSkMKBjhcU0daNQsIRFtEGgkMDAUHBAUHBQhBXFxcXFwhXFxVWVlQPFpaGxc/KwUbOkZLSy1IUDhJDRZDNQsSUEhQUkc/QjY6MTI6RktQNgkHBwYIBgIHBwYGBAgGBDJYUVxcUQkWT1lXVFMhBSlbXA0GBFZIJDRNUUgsEDpWP1xcPAcGBwcHBQMICAIFAT9LOiM0FgIWQhEHBidKQ09cVVpTVEU5NTEwLjhARUtGQT46QEMuBwcAAA=="],"いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？":["line-4dcfc2445b8b6df1.mp3","AAAoRVBcXFxMXCYhIy4cLFZUXFEIACFcS1xUR0RWP0hNT1pcW0ENAAAAAAAAAAAAAAAAAAAAAxtFXFxcT0Y5NkI1Rkw/BBUAADZcV01FQkJKTzoDEzQ3AABIVT8RAAMAAAAAAAAAFRYAP1w8BytMIlxcDhFcP0Q5FQAhVU9OTEs4BxQ4IxkfT1NRJwAAAAA="],"頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。":["line-445be01c3768db64.mp3","CA8PDAkABg87IAUoR0RVWltXV1JSU1ZFCxYvPC0nOT86OTktBwIrQkJCNQpTUVZSRAoFCgQAL0U/RUdITU1NUk1NSEFHGgIAW1xcXFArBgMMDQ8PDAYHBwUgWFxcXEEXKlxSV1VRVVRNGAMEAy1RSUlJSVBLJQkBLThBOj82CAMtPj03NC4uKCozQ1BTUEUzDQUICAkMCwUEAiZcXFwpD1xcWFlTSC4aBAYwTggNMVtcXFZPNhUOGUhLTEtIVFkTEFE/CBdcXE5cPgwURlE/XFxcUyMGMUpaSykwLDhUXFw7BwUJACxSVU03CggEAA=="],"いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？":["line-8f8ea6e00533d48e.mp3","AAAUNiMCAAAAAFtZUVJGQUdFHwYSJz1BMTI1J05NSkZCJzQ3OEJDQklPU087EQIBGgoAJks/N0hEM1BSSzouLTI8S1xcWlVKPB0EAgICAQQEBAQGAwQBARJMXFxcXFxcGwsoQ1NGXFxcWU4MFFJOWFw4Ej1CCxJZXDIHBgA5Tj5IU05HSEg+OC8TPEVHSVVcXFk1DwMBAA=="],"気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？":["line-1f44a6b752fec21b.mp3","AwoNBQgIBQUHBQgHBgYEAwUhMlIjWVwmCD9TQypYVUg/NjY4NSApJDtJXFxZQC0RCAcDDAMLDQcKDAoLCQkLBwkLCQgMCRAJCgoLCggMBxNcXEpJTlJKSEZHQDUjCQ0MCwoGCAsFCihRXFxcSkBGOlxcXFwjDhgfN01EDhZcQRlQUzE8OVdcNAoIHT05ExdPW1xcQjQQCAQHBwgGCwkLEQ0KCgYNCgwJCgsTGEtCV00MCVxcW1dYXFNNRTolCg0ICgwJCAwMCipcRjw3N05cXFxOEBcfQVVPUzpSWVxXXFwiFiFMRysGNDY5OEAzFSBHOhgbO1VUVFJFQEFGSUAvCwYGCwoIBgoJCwsMBAkLDQoKDQA="],"緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。":["line-461598e87c4ab8d7.mp3","AgIQF05cXFwrCAQmWlpSNS4TBA5NXDY2LgkLBQYtPTs3My0ZFwQIBgQIIhtDIgdcXFxcXFEZDSgEIDxVQlRTQ0k6LykySk9WUC07Pjk2MzQ+Q0pQUEg8HgcHAggHBAcFBAEFBANDXBoeR1xICwgGM0Q3Oz88NyYVCQQFBwQCBQQuShIGAQYEI1xcXFlDXEUJG1wpHjlVGAdPWllLOiMeFQYAAEhcXFxcVg8FBQcFO0hMRDIgBi9ITFpbQigPCkdMS05RVE9IJAUFBAQbNDMoHAwGCAM="],"先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？":["line-c804dc46bd9159c0.mp3","AAAACFQ8BilcXFxTD1xcDE5cXFcZGitFREJCMEVXWEs1QC4YNUEhO0IyFgAAAAAAAAAADh4lPVxcVBsHVFRVTDdQTzsUCAARREBLVk1TTDoLF1BcXE5FQDkyNDE0NzUsGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMJwkAGUwpR1xYUlUxESpbXFxcXFtSTlNNJzdXUlVWQ0A+OzUwIDM6BwAcOz9IRScAAAAA"],"誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？":["line-b90f715a069a5432.mp3","AAAAKldQTEhCDhErOAoJOBsAFiI6QkEyBzY5EQAAEFZcXFw6HwAAAAAAAAAAAAAAAAQWLSg5Qj5BOzE+TjM8Nig4JgMoPioAAA8yLy4tKzEwNEFMWUkxBQAAAAAAAAADBQUFAAAAAAAkTVtXTUdHPiwYHgANTlxcXFxcXFxcXFxcXFxbW1pYQQhBSQ0SQFQ/SUU4PE41BkJFT1daV1xXCQBcUhYOSj0DEU1RSDIVAAAAG1IyCAAAADlMR1NKORIAAAAA"],"人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。":["line-fb1fc7e708c386ea.mp3","AAMOCQAWWlxcXFxcXFdXWjkHNzMDDSQ+Nj4pGDU4BxIjLyExPEJLUU5LRjgjIjVESEA1Ox8RESofAAAAMzlNSkBJMjguKy45REI6JQcBBgAEBAUDAwIBAgIAAAAOHT9cXFxcXFxcXFwjGThcV0wxGiATASNIJiMePg84UFBcW1tRS0QxAxVDPiRKVkVOS0xANjY0LjQ+L0IvDSEcHSYoJB0WCAQCBA=="],"自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。":["line-ad8d8ccfcc693d19.mp3","BAAOLD00NDYyQ1hcXFtOXFxaLjc5LEcxVFxcXE5QRVxSHRg3QDdcXFxFCgcJCAcCAgIBCQAEAEFAP1xcXEMIAA46OzkxJiIkLCADDR89HxM4VVxcTFhYNi1AO0FBQkNMRhQQCAAbPDU1PkJLSEVMS1U4BgUEAwQHAAMACAIEAAACAA41UlRbXFw3BREuNQgSRz1EWlQdTTUNEQAhTDghOjkzLywmKQ4KFiEjDwo7REQ3BQgyNDAkCSMxLC8xMjEuIw8BAAA="],"今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？":["line-3a2670b13af3f577.mp3","AQQWGVVbW1VOQDYlBAAsQk5JTEIJAE1PUFM5FxgtQE88CQUEODQ6Qi8yMz5OUFxcUi4HBgQFBQUCAwACAwcHBgEDDBlEXEpcXFxcXFxUTVBBOQkFQktbVlxcXFI3CRcNBQtHTU5LUlNUTlhKUVQuBwgICAAEBwAABAIIKFFcXFlcXFxaLgkWPllcVU5HDwciPFhRLBgYCQU0OgoTVy8NGEEXJzwtAA4pOjo8QUAEBy9OTTEIBBRRXFAcBQcC"],"無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。":["line-6fc8913776a55551.mp3","AAQ5XFxcXFxcXFxcXFU2BhdBTD1GV1pQPjE/U1xTTCAUFUJXTT8dGxRLVEY3BA0NAAAcQ0dPUEtPQT9LTUxLGAQAAgUKAAIABQAFBQQGByInAgpcXBVRXFhRU01MQCAEAwMAAAAADStCWFxUWVk0BhAHAA84PDY1JCEvLhUTSVVRSB4FSVBcTkg8JR4xNDg8Oh4SQEI/OigOFDopFQoAAgA="],"気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？":["line-878553e6220ca770.mp3","AwURBwkKCg4gIVVZWEkJN0s+NFxZVVxcXCoKMCUJJ1NZXFpZW1gpFR1TVVdRSUpKTkZERD5CQ1VcXEkXCwUECgoLCAoLCggCCwoKDgQFCAwFDgcFCgQKBQgFCBwfRldZS0hDPT0LHlxcXFxcXFxIEkNOTFVcWFRPS0g+LTY+RjgKDTtcF0JSR0I8DRkVIgkUMC8vJRALCztUVUMSAAA="],"おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？":["line-4bdfa46cd5acc28f.mp3","AAAYP0AICx4PCzY/MTg4IRAmOzk7Ni0kAAAAAAAAAAAAAAMDAQACBAcDBgUDAgQ4XFxZPlxVMhVFUk5QW1ZZXFxbXFYmOVVZXFhULCAcRFxKS0JEQDcpFQEABAIGAwMAGztcMwkDJVQ5NzwPA01bXFtTNSUuJipOSTw5KQMABwADBwIABQYDAgIDAzJKDTRJE0FOFBIrXFxcXFxXQQ4jQBgEGRBDUk84BQtXW1ZYVVtTR0ZCMggEAgcDBAAECktcXFxcXFZPRB9GXEcNAB9BUDNUTU1HSlNUOQUNRERCOx8AAAE="],"今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？":["line-da3525eb16c1a3ef.mp3","AQUPIEdcXFxYVVdcWVxcXEUOChtTXFxWMQdFXFxcXCwZLhAFEjtIQU9RUlJFGAcjDAgYNycHBggmRURIRC88NkNDQ0Y/Kw8GBggDBQAFBAIJBgMJBgRMXFxcWE4WBREbU0E8NTQ3ODc4GAYCCBFLWFpRQDASBgYFBAUFBgYUE1lcXFxRNwgNRD07QEdJTU8wHx4HBDdOLyceBgQQGDw+QiANQklKTU9NTyQYLAYwWxgHIUBHS05QME1LSz0OCQQC"],"休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。":["line-5b16f599b38f3c63.mp3","AAAtV1xRJhMUQFxcXFxDDhgbGQIBABc3ORAFFjVRTUlENgoEGy1cXElFXBAXUjAKL1xcW1lcXFYlCQUCOU9JUVZVWEw+IwYAAAICAgICAAIAAAECBhEGAFxcFhNcXA8LElRXVUcPChJLSklPUVZXVlNcWEtIR0xPVDAQT09IMR4EAAAsUFciCi5SUVNPRE1NS09SXFdKLw8KCkJNUk1GHAMAAAA="],"うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？":["line-6f3bc07a0147423c.mp3","BQIMUlxcXFxcPSgRBQUEBAQGAwcDAgInXEdCQTMxXFxcXFxLJiNcXFxcS1xWJiwnPUlHPy4NBwsKBBIsMjkiBAAGCAgFBwkCBgkMDAMDCQYFBQQFAwBNXFxNEBg/RjgmEhIDAChQXFxcXFxLLRoCJjcNAxUUCAU1NxcFAhE6JQgJEDY7NxEFBwQbNCcaBAMFAwEICAMGCgURDiw6RksyBg4zRkFNRSgzOytWXFg6CgYuQUJHTlZYTUAUCipTGAcFMUY3IxQDBAYCRlQpBgQQK0oWMlJQSUlEPBgFCAQRJTk7NT5DTjwcBwIA"],"いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？":["line-4ebe3a463dea7ad9.mp3","BQgvIQYDGE9IFlpcXFc9BxQjTVdMJg0TXCkGChwlAxQ1RFFPSygRQVMdFUNUVlRVUDwMDTEtCBI+FQQZMy8zJwcIFipARUZFJjo9RUdERD8/SFdZVFRKMhcLBggHCAkIBgMEBRhWXFxcT0A2JxUTQFwmL1xcXFw9XB0IGVFcXFhXOVlbRlxMGxVKWFdcTzkHDzgOBS5DQT89NTtCNDdHSEk6GQQHAQ=="],"まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。":["line-6109f88809a8a766.mp3","AAAAO0lZIxNYUEpDOTw5VFxcXFxTS0AJGDU+PkI4CgQOPiQ1IQAOLDctHQULBwYADzUTGURWIDpZVlVFQD0iFAEKRkpbXFxcXDAIAAMSRjQcAQAGBwgHBAACTVxNM08aG088BRALBBhYRk1UUlVSSCIHBwIBCzs3BB5SXFxcW08yUFojTEVJR0VJTlFcW1xcTkpGPhwAAAUAAAMAAAAAAA=="],"うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。":["line-b2fdc264b3b9cb08.mp3","AwYyXFxcXFo7EwMIAE5YXFxcXFxcPRkHC1xcOFxcW1xKNx8CCgQDBwQFBQUGAwAGAgEAAAUACQAABg4OUllRNBofUlVXVFJRS0tKUw0EAwAcWEo2PEhRW1ZMOSMVBAIADxYLAgcVPFdUSz8sHC82BgkbIgYCDENFRk1MQDgWBQANH05YQBIUMC4GCQ0MAwYxLiM/XFxaVkUvLSsoLiY="],"よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。":["line-bb899091bde0ed42.mp3","AAUnWlxZV1xUKyYVBBBDKxRFUFQ+PC88OjU6RU5TVVFNTEo+FwEGBwkHBAQFABc9XFxcMgMFHDQ+XE1IXCkOXDBcVRILA1xcUU9QMhEjQ1xcXCkDPEg+OBwAACA8OTczMTI0O0A7NiocCgoAC1BVChUcBQ8QREREMwMPTEc7BQAPRzsCAAICERQTCAABAA=="],"緊張したまま始めてもいいよ。ここから小さく拍手してるね。":["line-eccacbf85dfe08bc.mp3","AAAOFkxcXFEpDRRBXFhTOxsHFkpIVFBQUVdTRzY3WS0VVFxcVi4JEVJRWVxQRkZGS1RcV1xTV1xZOgwHCAAABwkIAwgIBgUJCAcECBIeKgoKKQ0EGzxBQEk+BggcJlxcQhUlVDgIGUM6LEU8DxZPNR8sVjkiCQE+SSk/QkVOXFxcNgwHBQA="],"うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？":["line-4365e59f0aca8ba8.mp3","AAAzXFxcXEomHSZBTlNRUSUaADYzBApELEIrAR48Ozk9SStGRCEAGzQzLh4AAAoHBQIAAAAABAxcXFxTFVVYDAAIM0pOUU5GJQIuMgopXDdcXFxZWy4MXFwTAD86Ijs2KAgISTYGDEA0OTMvLyYPR0tKSz0aAyAWACs3ORwAAAAA"],"そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。":["line-f39ce648373b0941.mp3","AAEQHiNKMwcEAQUAGyUWAwMDAwkJCQYEBQIEBAUABQ4nU1xcXEEdJVZLI0RcW1xcXFw7Bis9CgYiPDk3MTMwEwAZKA4kOTkkFxsQBQkPTk5OQzkgBgYrNDM7SEAZFDRMRT4aBBwQEiEjJCQoKyogCQUGBQgFBAcHCAYHBU5cXFwlGxgFDFRcKSE0NCg0Njg3MxYMEAoqLi4xKg8JBAMIAgEFBAUFCxNHSlxaGQQwXFxcXFZUUk5DMhsHAwYGCw0GF1xcXFwUCAohKgQKFCcCBBIvOREHAQcABxYrJRQF"],"聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。":["line-9a531032d46fae6e.mp3","AwEQHCAHHkFQQgw0XC8ILFwqBxVSPVxcLAQARVxcUgkEMUsvWVYZHEk8BgcRNzkuJBwGAwIGBggHBwgAAwcABAUFAwQHP1xcXFNXTUVANQUGGz4aBytaXFxYVy1HW1dXT0QiHQgFMkJPTktIQBoHCQcCCQUJBUZcXFxSIx8EAjZcSyAcND8MAxYnNhc/SAc0VCUFQFRYXFNORExPT1JUWFRSUUQPAggABQYACAkE"],"アンコール、ありがとう！　じゃあ、もう一回いくよ！":["line-c9f64a847eab8ff1.mp3","AgI1VFNJPhABFT1cXFxURFhQJAYAAAACNz9KSDZcRgoCR1xcXFxWPR8DAwUHBAAABAQGBgUBBQAJAwUEAwkGFTRcTUpDSU1cXD4MARQ7TUYmCBY8VUxIPkdCKAMAAAA="],"楽しんでくれたんだね。わたしも、すっごく楽しかった！":["line-48e476f0901ee371.mp3","AAkcRlxcXFxcXCspLk5VXFpJTR8LHjtJTVU3CgVNTD06Qy9CQ0NKTEtSUkw+DggJCgUHDAkIBggFBwcHFj83Bw1KXEMkHB46SU5cXFxcRxsSE0w7DAkHCAgzV1wOGFw2CiZBSkVTV0cbKRYIOkxFCggFDBJKRiwRAgcH"],"声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！":["line-e06da2c65f88e21c.mp3","AAAMDQYHAyExRVxcXEYsFwQHCAUEBwgIBwcPFT89E0tcXFU4Cw87NBwqKSkpLDZDTzoSCAYJBgMDCAcEPEc4IB0cKjs/QE5RUlhWRz43QkVPSTcKP01CCwoiNwkKNj86QyUKDERWVEAPBgkJCgsIBgcVW1pcUh1cXBsJT1xcXFxcVRIIBwA="],"来てくれてありがとう！　今日は何を話そっか？":["line-b9ddc5299464a936.mp3","Bw0NDQYKBwYGFAwhXA8TM01QEhNFPUNMP1tcHFxcXFxSPSgYBQAFBAAAAAQDAgAOG1JVUks2LCg2REFJREtAJzo1ODcVDjwcAAQULjQ3QVxcJgMAAAA="],"はじめまして！　れおなだよ。会えてうれしいな。":["line-87e4ed39272d7cf0.mp3","AgAMFysqBwgVMj1LQz47RE9PIxoLClxLEQAAAAABBQUCAAIAAQYFAAAAAgAEAwYmS1xcXFxOQ0M4JBUtKjA7WFxZFgIABwACAwAGBAYFBAEABEtcTVdQJwYVNS0mLDRTXDISH1FcXFxPR1BENBEFBgM="],"じゃあ、一緒にハート作ろっか。せーの！":["line-ad8e8808c2b9393b.mp3","AwkNKVxcXFxcOwkCBAUGAgUBAwBJPSYhIUFLVFVKLyI3REYnBgpPNgsfIQUVTEJcSQwICQYEEURcWDAGBAQGAAIACgMDAgQCAQAFBQUAAwUFCwkPJURWWE5PUEBJXFxcXDgQBQAA"],"おかえり！　また会えたね。今日はどんな一日だった？":["line-b695847bcbb2867d.mp3","AAQREwcGByAyODw5Oj05DVxcUBkJBggGAwgEBwkKDSgGH1xPDBI/U1xZRQwNWlVOW1JMT1UtDg0MDw4GBwEFCQkICw4LFhFXXFxcWVRIEypVVFJcXFZVVlQoFjpQVFNGCx9KJE1NPgoIB0BcXFlBFggIAg=="],"うんうん。もう少し聞かせて？":["line-9fde8d2aad9bcd38.mp3","AAIPEg4RFRcPDg0OIxALXFxcXDcpDBIOD1BcTzobDQ8QDRcVERMXFiEYEgwZEhEMCxARDw8NDwwWFxQVEQ0PCw4nXFxcXFwwGyQTHSZLKycsRxkQIxsPHywwEhoaOhEHDEtTXEISEREODBIRDg8="],"やっほー。ねえねえ、今日なにしてたの？":["line-f743cbdfc857adcd.mp3","BQUpPS0VEAwPESlPWVpaTDk4EwYFBQoJAwMDCAUGBAYECAULBwkKBwwJCAcKCwsMCwYECAVRXFxcXFxbW1xcVA4cIlxcXE9NVVhJUFItIAcRPzgHKjEzOUFARUgzEAYGAQ=="],"来てくれたんだ。ふふ、ちょっとおしゃべりしよ。":["line-d6f2db43418b0949.mp3","AAAVF0EaXFoNEFVASTMGK1BJREg5QlJTTlZKJgUBAAAAAAAAAAAAAApYXCwbXDYGAAAAABAmMjMnGQkAACRcSAwAEVRLUVAyJVxcNFhZPVRTJygnQUxRTlNcXFxbXFIZDAMAAAA="],"おはよー。もう朝ごはん食べた？":["line-a296ee3e037e2866.mp3","Bw0qQTo1Nj5ESVdSUFJVWFRXT0M2HAwLCA8KCxANCgkKCgkHCw8NDQsLDAwQDQhRXFxQSEYrG1FWPlxcPj1cWlEkGjtNI0RGIQoPLz9cXFwoDAkJAA=="],"おはよう！　朝から会えると、なんかいいね。":["line-478cc167fd2e6725.mp3","AAQsRjE2S01JUVNcXBMHAQcFBwcJBgQAAi5cMCFcXA4YXFxUWFZaW1VXWVtEXFsaBgQ0SlFUW1xbRTAWAwQFAQMEBQAFAAQHAiI1MggAOk8lBjxQWlxXWU1NUk0/IwUAAAA="],"おかえり！　ね、今日のおみやげ話ある？":["line-914a16a9c00352ec.mp3","AAAuJAEIFzRQWlZTWlxcLVxcXFxJLRgJAwAEAwYHBQkDBkZSRiACCQYCAhlcXFxcU0FEQS0eNTc5Oj9JU1E/DzVQNx0uPio1RD0gGxUxPTw3JRQ0PkZOOBECAQA="],"あ、また会えた。おかえりー！":["line-b9ab7ace5e3e9b0b.mp3","AAI1XDwmBgoMCAIBH0U3DgM2R01WXFxbEgZBVUEnBgEAAQQDAgACBDsTAQAlNTtBQDxCN1xcXFg/FQMEAQA="],"おなかすいたね。今なら、北極何杯いけるかな？":["line-9ebc755569222832.mp3","BAYjQj06Q0YmCxQ3U0oXFRQ4XFxcTxoJGE1KR05PUFJXUlJWVVVDEwsLCQ0HCAkHDgUICAkOCgsGCgUKS1xbXFxRTVNaUFRDU1xbNhQwUi0ICQsQXE0QCRxbU1RXV1hcXFxcV1hcVjgHDS5MQEJCCgkoNzQ7PUFDRElRWEghDg4LCgkIBwQQAQAA"],"パンとごはん、今の気分はどっち？":["line-007b28638daf5e45.mp3","AAQZXFxcXEkPN0oeNlZLQkM2LyMUBwcGBgYLFFZcXFlKSkUQGRxOOExAODIyIhU0OwgHCAUcMVNNFwcFBAA="],"パンいいねえ。ちぎったときの、ふわってする感じ、好き。":["line-02cbadfa103f1a40.mp3","AAUfO1RaXFxZSD0TADhRXFxcXFxRUFNRTElJRzMbAwIGAwAAAAACAgYBCyMxSw9aXBgHElw2CSQxCQsNKjQ4MyUVBAEHChxOSVxcNAsGEjQcEBEjGykkABslLDEyLA0MMCkZAgQECwsVOAgFH1BBEAEAAA=="],"パンかあ。焼きたてだったら、ひと口ちょうだい。":["line-67daa62b03f76cb1.mp3","AQUYJUZUVUhSKgwEESk/Q0VBRkpPWVxcXCIHAwQEBgMBBgAHAQACAAIBDy8tFQIZEwAqUj8LKVxUV1xcTw8HBQUuQ0M5UFxcXFwcBQIAAQACBAkAADpXKQoTBQUVMRwFGD1DQUE4FUhOW1xULwUDAgA="],"ごはんかあ。おにぎりにするなら、具はなににする？":["line-b773da423d640f37.mp3","AAAJU1w4KTBYWU01DgoePzYvU1xcXCoFAgAAAAAAAwAABwAABQUAAAIDAgU1SFhcXD1bXERcXFxcShQOKzhJS0dGPjo6PUZKHAIBAAgCAwABCT9WW1dHPERGR1JYVlhXVUYQCyYzRlNSTiYBAwAA"],"いいね！　炊きたてだと、おかわりしたくなるよね。":["line-b3f55cdee7f3b117.mp3","AwMrRFxcXFxcVk9RUlFOKggfMh4PDwhCXDoaXEhBXFAQFVJTNgwWMgkDJVNZTlhcTURWRSQXCUZIExQ5PDtBQjxFRURDPTkzPURJUVFRTEcyEAMCAA=="],"いってらっしゃい！　あっ、忘れもの大丈夫？":["line-dcbbc77abafd73d9.mp3","AQAMBAMGBQIMRj48SDMnGhYTEz48OzcuGAMBAwEBAQAAAFdGMgwAAgIAAwABLDgkKCQoPElcTlNXXFRcXFw/XFxcTyI5XFsxKz89OygGAwA="],"気をつけてね。帰ったら、どんな日だったか聞かせて。":["line-886fd988f3b9be92.mp3","AwQOFEpcV1MYCA8MFFFGDw1IQ0FKSUlOSUpFPSADAAAGAgEEBAIDAAQbUFxcTAgEC1VRQ1BcXFxDEwQDAAcEBAYEBRRcXFxcVlRKLRMSLzBcTQwCHDoHFDgXEx0NCURAEBJHIQIRUlZTTTILBAAA"],"小さいハートにしよっか。指、こうやって。せーのっ！":["line-e4bf59381d8c7aae.mp3","BwcRH1xZWkARI1xcXE41OFtcRw8UUk9OSUsoKSs1VlxSPxMHCQkiXFxFCAcIAAAKAwADBQsOUTAJST4pCAUHBgoABggIChxDUFNWXFktBQgKDVxcOAYJBQoFAwYICwgOR1BTUkRSVU5NMQkEAgA="],"じゃあピース！　あ、そっちの手？　ふふ、一緒になった。":["line-0ebf42e4513ccbcb.mp3","AQQUQUE1DwQXXFxUTR0RDS5NSUdUWEomCg0ICwMHAwUHDAoJDQAKCgULAwMKBg0KAgcOBw8FCwUHIUJHNxUWLlwdFzRcXFsuGE4+JAkKAwUHDQgJAwUIKltPEyRcWkMZBAhCUTIzKFZcXFxcXFxNEQkGWz0NBgoMDhEKAAA="],"えー、ほんと？　もう一回言って。ふふ。":["line-b3e44349237729b3.mp3","AAcWDg4IDAkFDwoODCFLSUpXWlpTMSAeSVxZXFwoDRpWXFxcHA8KDAkNBgwGCQkHDgg0UFlcXEUPBgocWFxZVVxXGAoNCz9cRzAgFBILDwcNDQsUFlw8HkRcQw4GCBEJDwUMBgcAAAAAAAAAAAAAAAAAAAAAAA0HEAAAAAA="],"ちょっと待って、今のは照れるって。ありがと。":["line-1aa86f4000379a10.mp3","AAASFBMODgoSERAVJEMREEBRWlFAGxMLFDcnFwwQDgsJTlxcXFxbXFxTUVBEERk2XElcXEI9UjIPDAwLKzUbEQ8KDA4QDw8JDA0QChEOERIMCi9AMlw3EEo+EREePRwKDxEODhEGBwA="],"雨なんだ。傘に当たる音って、ちょっと聞いちゃわない？":["line-bf9aff7faf24d8d4.mp3","AAQgP1xcVlxcXFxcXFJJREVDQS5EXFxIHAsSEwwIAwMEKUBEFxRRUldUV1lWMxAkWlZCWVZOSyUPF1FNGgcMDBANCEFcWzoLEA8RDQwLJDBOKwwIBRdDLwsUIRY3SicLESpMSElKRT9CQTg8QUM/HQkFAQ=="],"そっちは雨？　帰ったら、あったかいの飲も。":["line-1f85710c6d35229d.mp3","BAMKE01QCwsNMlxXVlhNDAoIXFxcXFlaWVhULg8GBQcBBgcJFSFcXFwuCQcFEkZNO1haWls3DUhQDggFUDYLFkJOSktMTUZBSkhHSktNWFEvCgkJAA=="],"お誕生日おめでとう！　ね、ケーキの最初のひと口はどこにする？":["line-2373c1d8671958db.mp3","AAAqOgsESltcWFw1SVxcXD4uU0M6PEFJQ0MiVFU0CQFYXFlQSkAoBgEAAwADAwYHCAQFBQYABQQFAgI3XFxJDQQDBAMEFkpcXDQHGEVXS0IqExpXWVdEIzpQQkxJHBoAPEkKLUoMCig/OTwxFEk6CBRcWVxcPRITMT88SE5HGQA="],"今日は主役だね。せーの、おめでとー！":["line-4673f9ed09b5dc32.mp3","AQUYIVxcXEw8ITE6Kk5VXEAKJUg8XFNGQlBNRTsgCgUIAwgDAwEAAgQJAAYFBQ4WGlFYUk1TT0tDOj5NXFlJST4oCAcFBgI6TkVBSj0dRkUNBw5VWlxcXFxVIQYAAA=="],"気づいてくれたの？　えへへ、どこが好き？":["line-2a55f534e854cc60.mp3","AwsSHlFHFzFcXFwiQlETG1xJUhYSRDs0P0pcSBIGBgUECQIJBQoEBAQFBAsIBwkKClNFHiFXWT81UVxcXFdGHTBXGBhCPRA4VjUVEBACCxFcT0IWCQgGAA=="],"ありがと。そう言われると、くるって回りたくなるね。":["line-0257c2aa8e167cd9.mp3","AwIiXFxcQh5WThEEJD0oBwYDBQAGBAYHBwEQChRDW1pcWFw2XFw0TVM4SkgNBQQKVlxcXEcqCAYFBwYDAxpZUVxRDAgLSkdLQjpAREJNPAYsRBkDLD9BPTxBLDIxNDY9Qj4sCgMDAA=="],"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。":["line-d11b0f931c7e8020.mp3","AAocFDwHABBGT0dFVFxcXFxcRiIAAwMCAAABAD9cXFxcXFxYTkpDQEJEQyIQO1NSTUxRVFdPFh5EMiEYBSs6LjAzExA8QDs3JhMyKCUrLzg/QjAJCAMEAgADBgcSLVxcXFNLVlxcOFxLHBI4Uz1OWVIRMVIkQ1BQWjwIAgYzRTc/SExJRTonEBMoTFJOOR4gDA5KNws9RwonS0lNRhoKPDczMjEyNDk6MygLCQAA"],"今日は来てくれてありがとう。":["line-cac2e014d4605f22.mp3","CAcTEVNcXFlZPQkWGAcRUhoNOkMxQSQJBj1APTg2XD00XFgVBRBcWlJFPi8TCQUA"],"すごく嬉しいです。":["line-632568e21b06bc85.mp3","AAAIDxU/HhFcXBQMHEVTWVxcN1BTUignIExaWzY4T1JORy4XEAoEBQE="],"遊びにおいでね。":["line-d72794760d994c1c.mp3","AAAfMB8aGUgmNVpcXFtcWVZZXDNVWE9VUz8VAAAAAA=="],"元気出して！ 頑張るの！":["line-4e57a60432775a9c.mp3","AAkZOElIOxsHGSgzIFA7KyQRAC9FOz47NCQOCAMGCAMABQYHBAQFBwIAAhdGSU9cXFxcXFxcN1FISkI6QkNGPCMGAwIA"],"頑張って、頑張って！":["line-e5f9542a94848c32.mp3","AAABCAcCA0JcXFRKPi1cXE4SAwAOWlY/HgYBEiNPSjc5UlxJCgEBOFNJPiQFAAMAAAAA"],"じゃあね、頑張ってね。":["line-ea7353c8493fd8cc.mp3","AAALL1FNTE1KTFNaSh1DXFtcXFBcXE8JAAAXQkJLT1ZbUzsRAAAAAAAA"],"いつもありがとう。":["line-bbdf8dc484d4838b.mp3","BQgLCQwMKCIFCA0mSkpHRUA9Njg7PFxKHVhaEwgNXFxcXFFCMhULBgcA"],"そういうところがすごい好き。":["line-db222fadeaa5bfa7.mp3","CwsQDw9DS1FYWVxcXDoOO1UYCU5XUVNKKz9LPDslEhITRycMTVxcXFsjGBkYCgwiPTINBwsH"],"普通に好き。":["line-096d879004c237bd.mp3","AAAOEAwKBw0OHFwhDhIfQVxcXFxcWlxUJx4dCwgTP0kfAwsQDg0KCgMFBAQKBQYFBAYEAAAACQcDCAQDBgA="],"どこが好きですか？":["line-0aa5356b964f76d7.mp3","AAYiXEMMFVxcFjlcSjIXEhMFESlDGlQ+Fw0OCBMmMjtMMwwJCgA="],"いいの？":["line-dc04bfce1703fec8.mp3","AAAkS1xcWlRJNzhAS0EUCQ4PDRAHAA=="],"分かった？":["line-0996c507803f6c76.mp3","AAABAAABACFcFQQgXDMIAAMANSQ1XFoSAgAAAA=="],"まず花粉をどうにかした方がいいと思う。":["line-ad7ae0c2320d6b7d.mp3","AAIkNUNOMQ8cNy0EIDFBKREPXFxcW1dXW08xRFpcXFxcWhsYMTkjHAQKOi8UJzIzKQskKy82OkRDEQk4PT07Ojo7PDkuHgIHCQA="],"これは重大なことですよ。":["line-302d1b0f2617d5ad.mp3","AAUdG09YM1dTR0ZSVEEjCRAlSFxcXE4dXFxTSERISyQLO0ENBT5cOUtcShQNDj1VTT0/OTIqEwoKCA=="],"ありがとう。":["line-c48d519e679f23ef.mp3","BgUNREJLVFE4WU9JLwtcXFw2DwtDVVlcW1hZWEItDQsJCAUA"],"すごい真面目で、すごいなって思います。":["line-8de1d91b46362c88.mp3","AAALEBdAKBhcXFxcUFJXVToZQ1BUTkxJOChcXFsxCAYFBQAEAQIABAcKNyINVFxWTEtLTU09CwkCCUMeBzg0Oz8+OTo4Oj5VXFxHFxcRDAUFAwA="],"超長く来てくれるし、たまに関係者席にいたりもするし、なんかずっと変わらない愛をくれるので、すごい嬉しいです。いつもありがとう。":["line-8559ee998ece6385.mp3","AAAaKlxcXFxcESA+V1BcXEJZXDUXWEobHxIPWiUWT0FcXE1cSR8gGU5cXFc0FwgFAwYCHTZHSVJJRks1Dh4/TkY6Ew9EVkAcRVAfD0caEz5KSUBDPhQsXExQTUhIORsVQDZKQx0YHSpJU0cuFwQFAAMEAwQDAwYrTEUgGjJAGhI3RBkKBBRHDRYiRVtJXFxQXFNMUVdYWFNHCTJcXFtcXFxOLQwXPzpWWEtOVklHQj0gN0RANiQEBgECAwYRFBlRDlxcWlxLPD9HLxsfHURKHS4zLA4JCAYEAAAAAAAAAAAAAwcHBgIFAgIENzgGAwcOKz9AMSwmJCclEUM/DTtHLAcEAj8+NjUsGwIFCAAAAAEDAAAAAAAAAAUJCg0NDBkhIyUqOj1cXFxcWVdILycWGBYUDgYA"],"ちゃんと推してくれるところとか、褒めてくれるところとか、そういうところがすごい好き。普通に好き。いつもありがとう。":["line-ae0c1d638b8b3a88.mp3","CQYfL1NLWVYiBRJSUi4LCFVQPCUERjMJEkk8SkcyTiAQSCYGGFxPV0oFJEkbAxkzRUdNUEEuDQoNDAkFAgkQXFxcXFwQEFEwBBJcSlxcV1wqEUYyAi9cQVdHChA/IAIPNExOTU4+FwcJCAEADBY3XFxcXFxcHBVbIhtBXEtaPSNQQx8fHVxNRVxcXFMnIx0NBhlcWT0YBwwKCQcAAAAAAAAECgkKCA4MDA0NEUcUCAkYLklHSU1KUDkTFCYlBgYLLFFYW0YJBgUIBgoJEA8NCwoMCwkIAggHCko6CQ0WRU9IPDk7PDVMNkRHLQYHRk5MRj4gEQwKCQA="],"たまに好きかどうか心配になるけど、でもたくさん会えるから好きなのかなって思った。でも好き、好きだよ。":["line-77d7a318f7361321.mp3","AAwFCQcFD0FXUVxcXFhSQS4jChpOLAkkXFwUWVxaMQwsRjA9MlRSSRAvXFNMT1RTUU5KOk8ZDjdDIxw7OzQdBAcIBwoFCA1JUFxbUEYdDzkuFCQcElxbT1FUU1xWSEUHG0s8Tj4mFR0FD0w+SEo6QSYPOUNKT0g3DQcFTVZXU1FJQxwHCws0LBAACgQBBwAAAAAABAYLR1xcXFxcWT0aGRQJG0lcLwgMDQoLBgcLGB8aVFwgW1pXXFxcVC4JCQM="],"勉強とか、お仕事とか、なんかいろいろ大変なこととかあると思うけど、見て！ このニキビみたいなのが両方左右対称にできた私を見て！ 元気出して！ 頑張るの！":["line-f71e08a399712c2b.mp3","BQVMXFxNXCwTTVxcWxULWTUGEkRDQx8FBD1KOjlNFVVSEjYxByIwCAEUOURHPi0WLzUwECAqOS1MXFwtUUIJHExcUERBQjI+LxpQMBU8GQ02BRk3PDMWPBAiNyg0NTkoBhknC1xcRBgDBwcFAAEpU1wSA1xcXFxOMQcFBQYJBQAAAAAACw0MEBkyR0lNSENQVVxYEwgIVVxSN1ZYU0ZHPy0MDTs7PT5AQ0U/ODIzMSsZIkFSUlJOORhHTE5STjgQGVxcWDwTEzZbXFtcXFA7CQ0uOkpESiUlIlRNSk5TSyRCTQYSBAdBOyQyLgwSQDQZJB9QXFNIVFA+DgZYU0IWBgYHCAkMBgkJSFxbViMMT0FDXEEgKhgFTlAoCwYGBwkGCQoJCzFCS0tWUUlcXFZcVVRcXFxbFQcEAA=="],"いろいろ解決しなくてはいけないことはたくさんあるけど、まず花粉をどうにかした方がいいと思う。":["line-03b0bca2e4a8e519.mp3","AgVEUVVcXFxcXFxcTAweIVlcTQ8bVioPKVExKhtJTFIqEQ4CDEVCPTw4KQcNMUc8PkdGLgU2RwkhXFVcUCcKGSELEREJCihFQ0A8T1w2SAwSOT0OQ1ZaUSEFBwQFBgcBBQAHP01KFEc/CB0hMDMYEEFbWVlcXFgyRFxcXFxZUhgWSUEfEwhKQTYpS1JLKSZAPjg+UT4MGkxKRkNLTE9VUDAMBwcB"],"いいの？ 嫌だったらずっと好きでいて。分かった？":["line-f0b75bcc7d5928f7.mp3","BQoMCwYoNz1BSFlXWlFMRTIQBQcLGkxcXFxaIlxcPQ0FD1xVP1NDGilcRwsIBxJQTjAXFgYRMUEaTUVMSxYFOFRYWTcLBQgICggHBQkGAwMFCQ4ICAYMTkoMF1xcGgsLBSBKUlxcNAsLCgA="],"これはね、これは重大なことですよ。あなたは今、なんでこんなに追い詰められてると思いますか？":["line-3c04e8b3e8a328f3.mp3","AAAZFiFBPT1BRk9RTUxMUVhZXE4kAgABAAQAAAAAAwAAAAACACcUMUFISkdFT0geEiJXXFxcMlxcXFJLWzIiTDcRXFtNXFoUECJRXFxcQAkAAgAAAAAAAwIDBAQAAAAoRj8/TEsmBj1UTD1LUEVKST9ERUc8JQkFAwAGOUpUXFtcXEhcOwsVOFZQT01UUEtPQhcGPFBcUxQHDzlKSVFHVFxWU1s3BEVcOUtADBBCRj5AQ0RDSEhMSUtDFwgFBBUoLQ=="],"すごい真面目で、すごいなって思います。これからも、この健気さ、いい感じなところを大事にしてね。":["line-dac5a89c0a03a540.mp3","AAIFAAQBCAUFAAQDAQMHCwoJCRIbPx4NQ1xcXFxaVVFMSjYSH0JPUlBLKEdVVlxYTzkiBgYHBgADBggDAAQFCAMNBwYQF0w5DVxcXFtRXFxXSA4KCA46NTY7PTo5NzU6Ni4uJRAHBwUGAwIECAYGAgYHAAAAAAAAACU8XFxXDAE/WFFUTFRcXFxcXFxLIwQAAAAAAAAAAA8mQUJER0RHRjYGAAABAAAAAAAAAAAAABQ1WFxcVE4pRFxcFg8rSFBYUDUJAAAAAAAAAAAAABA6M1JcIwAhN0ZIU1MlKT9WTkUrATc2AwAXU0lYVlRcXFxMFkNFQEVJFBU4VVtQQSMaAAAkNzVBU1NQNQMAAA=="],"今日は来てくれてありがとう。今日ね、なんかライブとかチェキ会とかね、なかなか、あの、来てくれないから、今日、今日会えたっていう日で、今日会えたっていう感じでね、すごく嬉しいです。ありがとう。またね、チェキ遊びにおいでね。":["line-353416c5d3b7d7a3.mp3","BgMSIFFcXFxcSDYLCBcHB1c+DRxTU1w6BgRQVjcKEEc/UD0ZXEsMCxNNUFxbTy8KAAgFCQgAAAAAAAAACgkGCxlIXFxcWllcVkdCVVdHDCtKRVtcXFwnXFkZXEciR00MFj9ACiAWBQMkXFxcTQpZXAwcTU5KTFFWUExCQEs0BSBNSlBSNggYR0tJNAYFDgwNDw0JBwgQOUhMRUU8JgceJRRBXBgZXFxcXFpcXFlbRwoTPkM3UVRXVVZFJQoQEA4OCQsJAAAAAAAAAAgOCgcDBAYhNlxcXFxUTDkqDgcDBQAIAAACBhtEXFdMEkpcXFxcVBEHSFg1DgwJPk1IT0tAGRJLMDs/OjQtIwgFAAMEAgkGBwYIBwwHCAIRFFlcXFI1V1xcXEEQOU0oBgYjQjwnBRU3QkY9ESwyPz1MTDwrFhQRVxVcVRUXVFw5Tz8hIUVVNyg2NCsRDQwKBgYHIzxRV01TKwYWRjwzKh4HAgMGBQIBAwYBAwAAAAAABQgECAoLEz05CggyQT9FUlBWRicFBgsICQoeL0YQBxEnPUA6DBM7KA4+PUBDQzs7PDw9JDY+QVJSV1hHEgoGAw=="],"頑張って、頑張って！ 頑張ったら私のとこに会いに来てね。じゃあね、頑張ってね。":["line-589efa14fdb34c5c.mp3","AAkRCAsHCEZcXFxcXFxcOFxcXFwVCwQFCgZaXFg9CgkJAAcGCAUHCwcJCAgIBwkICgorXFxbVVNRTUcnLFxUPQoHCQ0JCEBcVS8JCAYKBgoOCAUMCQkGBiU+RUVTUSdJPw0IBwYrOzpAUFRVU05PXDkNMFcxRzY+R09HDC9TDwdGW0VHSk5JU1dPSk1KRx8PGAwFNlJFRUxXVUksDQwLCQoJDg0GBgQJFlZXVVNHSVFUVzsiV1xXS0g0WVw7DQIpUEpNT1RTPRMMDAg="],"めっちゃびっくりしたけど、でも、なんか私のことを好きでいてくれるから、お金払って来てくれたりとかするんじゃない？ そういうのとか、すごいって思う。":["line-95ea46cbe4d357dc.mp3","BAYbMzojCRAHJTQiF1w8DwsMHERRS1xPKg8ZRjYNHkhEO1xcXFxcSyoLCRtJQ0xNSE1UU1BEMRwKCwogREVENBQwQkBCJwZDUC40LU9VXEgOElxcEhBQVlNLNRsdFAkUS1AZW1lVQg09NA8WPS5OTz9IUCIVJkM2SVxcXFxcXFw0DAoNCgcLAAAAAAAAAAMJBwc3LwkpXFpXWlJIRFxQXFxOEgYDLVwqFBQBKU4PGU1KSicLNEw7RDYLRTEUNT8WER5cSVxWWEZJVkpFREZJQz4eEBA/REVKVVdWWU9JR0VJSCcHDDcgBAYjRFFbTykGCwYICQUGAw8VGlBEIlxcXFw3CAQHDFhVTEhFT1RTWFNVPQ8EBQA="],"早くバーチャルれおなつくって！":["line-97860afd504ad26d.mp3","AAAPIERcWk0jBAAUNiICAQMAAkhcXFxcPQgaOFM0P1FPN1VTUE9DOTAwLR8OAAIAAAAGFx0EBEhcQwsDAgcOP0tcUxwEAAA="],"ずーっと私だけ（グループ内）みててくれてありがとね!!":["line-a8bc5c8c1f9af3a8.mp3","AAQMI1VcXFwhBQAAAABcXDxDWBEGRDwfGS0tRkUhBB5GRi4FBAEAAAUHCltcXFxcHQoqOj0wIR4VEi1GIkRTHio4BRQ3JCsnDQAaEBInMEY2B1hLCgY8MTI4R01PVFxbNw4GAAA="],"いっつも変なことして笑わしてくれて、ありがと♥":["line-5e061257f7eb0ff6.mp3","AwglPiQGAQAABg0rWlNcXFxWOjFDUkNFREdMLwspSA0JOEM9JycNBwpGXFxcW084PTs8O0lSU1FcUC4lCBBONQYcS0FXTh0DB0xcXFIkDAwMDAAACC84TlwpDUNAEwBIVks0FQAAAA=="],"ちゃんとかってきてくれたやん。えらい♡":["line-69a4204b28cb2d9a.mp3","AAMOKlhPNQ8iXBQQU1crBwZFWRIUFQk6WxURPEJGRhYINkdBODUwLyYbEwgBAgIBAjtTU1xcXFxcUD8kDAAFAA=="],"なんか忙しそうで、スケジュール合わんねぇ…（><）":["line-57723a2daf5179dc.mp3","AAAtQDwmEyAkKhoOOD8cNjEfIB8xGg85SEI8GDUzKw0AAAAAAAEMFgMTVls4MFJYV0tDXFxcXFxCXFxcTUo9PjUyMjMzMjErIhQAAAAA"],"あつくてへばってしまうね〜":["line-5b76b38ce989c042.mp3","BQYrTkgMCgwaLQUCHlwmCgc+TEImGEpcJE5cWRIHAUdLMj9BNz9OXFxcT05KT1FVV1lZTysPBwcC"],"っしゃー!! 私の方がぶす〜!!!":["line-41895c4203390ce4.mp3","AAMHCBkoMD5EXFxcXFxcRR4IAQAJBAIYJhAAKU8wLi88SFNbQitAXFxDDU1cKQUAN0s6GA8LDjJARUtQUVFRU1JLQC8hEAQFAAQCBAcGBAAAAAoHBwkA"],"なんか男らしくなったね!!":["line-589f1a4b4a1e06e0.mp3","AAI/V1xNGxomLh4DJSUGKUQHD1xcXFxcKy0vBitNSj9BIgYEHzE0RUZGRlBCHgkDBwA="],"最近パスつけて物販来んねー（笑）":["line-5dc03f0ed64d89af.mp3","AwIJDR5DXFxcGgkPLVxcXFweSlVGGz9QKwoOFwQYXEwIBghQWlhRRhsNTjkHBwUCRlFKPSoGKFlQSEQ/Q0JDRkRCQ0Y6GAwHCgA="],"おめでと♡ 誕生日おいわいできてよかったよ〜♡":["line-3b2a36f88d5545f2.mp3","BQoRMjdETkpIGklcTA0GN1ZcVDIJBwcLCAcGBwgLBAgABy4yTFtcXEwvXFxcUh5BUzEFAAMCEkhJS1FZTk9cXFVQF1xFDBUVBQcRQ0E7PEFCDRY9SysFAQlURD9ERUZMSk9VWjcLBQAA"],"ドスコイ!!とか言ったけど…会社名か!?":["line-3c9994562839d9c6.mp3","AAArXFw7Eh0PACISJSomGQAAAAAAAAEAAAAAAAAAACQ8CBwwMikHAgA6MQcYOigWXFxcPB0EBgAAAAICAAACAwAAAAEAAhcwXFxcRyIfXFxcXFE3MiINBwMFAh4sNjQoCAcFBAoCCAkHBwUDBAYECAYDBgIA"],"めっちゃいつか会えそうじゃん!!!":["line-aef189e7c0caaf6c.mp3","AAMuVlxcRwgIBAkLO1xcXFcNDhkLBxhcXFhHDyVPTVNVQB4dRVBSSBhVW1hOQC0ZDQUBBQ=="],"ワンチャン今日もパスで入れそうwww":["line-49f8e31907341632.mp3","BgUcOUlGOwwgSlVOQxIcQFxcWTdGXFsRAxY4RBMTDxQ2XEs1QDMyMyE3VjsOT1xKGAQFBA=="],"このポーズ、ユリヤンレトリーバー!!（笑）":["line-a54595d2267ec02c.mp3","AAAJDzE4QEU3BAANC0FHTUw5DhEsPzolBBIjQFxZH09bUlZWU0hKRzcPAAAAAAAAAAAAFSdEMQkmS1FDXFZSQBFcXFxcVlpcXBwAAAAA"],"いろいろとおえらい方なんだね…!!!":["line-a9d54c13ac771afc.mp3","AAMcQ0lWW1pVXEVWXDkJDFxcXDIIAgUCAAAAAAAoO0NKSkhUXFxSIAEzRwkJS0Y2OTw9OTUeQEkxLjpJRzUVAAAAAA=="],"本当にだれか分からんクオリティw":["line-93b397b18cbaee4e.mp3","BgoPHVxcTzcMDgwWT0ZGQ0FITUAvDUI8Mj0yDREcIjgzMi4PDAgpNzozQT5BREEqHQ9GXFxcR0ZMGxEODVxcXFIfDA0A"],"私の論文、たのしみすぎる!!":["line-b2fd1a3e59d327d2.mp3","AAELBwwGJiIFEUU0IRofSlNUUFE/SVxYU1hUQDZUXFxUUTgMEyZMRkVOOyMkRVNVWVEgEiZKPlhcXEhcXFwYBQkGBAoGAgUGAAcAAAAAAA=="],"名古屋までうれしすぎるのに、この表情…":["line-76eec24dae089274.mp3","AAAqTVxaLypcXFxYSUVKT0gsMkJHRklEQFxUMzRDWCcXFk0dQlZGRVhKTkZDP0xVTy4LAgYPETpHTlBEFhNWV1lYKDJcXFxICQQLAA=="],"CD買いながらも、もらってたんやw":["line-0e08128960c23f16.mp3","AwIRISoqVFtWUEgtS1tYWEMLEhw+RklOTVJQNTJaVlxZUFxcXFxcMgoBAgMHAzdJUlFcShYHDE02BzBNSkhIVFtVRicHAAA="],"いつもナゾの立ち位置だよねw 話しやすいけどさ!!":["line-e5292ebc533ee553.mp3","AAAxTRYECD5cXFxcVEIRCQsHAgM/XFxcJkNcU0dNOAgSJigGCRw+QTkKETUpPE4+ODMvLzQ2PDswGgcLBgIUKUdRUFE2Exk5S1xcOw4POUZFFws/Qx8nOikLCjxRVD8hAwsKAA=="],"アップルウォッチ？ めちゃうらやましい…":["line-941e11ce12f2c6bb.mp3","BwkVNDUTCQkIJ0MrSUc+QVdcVAkIBgQJIC9OU0ZIKAcGAgAEAQMABAMBBQU3QzkOBwojWFhcXFxcSVxcXFlbWEpDQD8lHh4WPDw/QD85LiskFwQEAQA="],"なんのガッツポーズなの（笑）おもろい":["line-b6e8ab6e9002554b.mp3","BQUySU9STlNRWFwuLFxNCQUNIz4RBgpWWFVDEzhBPTY0MjU/QSUFAwAFBAQDAwAAGkVIVlxVXElcXFxYTC4HBAAA"],"（笑）私、いつもたのしそうすぎるw":["line-1f54c580d9100e9c.mp3","CgsfRA8NMUcuGh0oWVhUJwsPXFxcXFwtDjtLTlNXVy8kUEUcMFhcXEcUEkszEUxZTztGPjs9P0pVShoLCgsHBQ4JBgA="],"オールスターズ めちゃきんちょーした…":["line-bd0be22abc33be1b.mp3","AAAOCwcQDQ8DE1xcXFxcW1tcLyggBhRGSUlIMgwjNDQ6PTcPCw0yVVUeChJHXFdWTREkOE9KS0MiMiMRIUlDRjEMCAA="],"このTシャツ、しゃべるな！って意味？":["line-b570f90c4ed4ba40.mp3","CQEYJ1xYVFFaSRIKDxhQUU9JKyk9XEoUCQ4USlJJMzEmVlcnTlxcPFZJTk9cXFwwCAgHD1ZNS0lCPT8/SUY5LQUIBAA="],"いつもおもしろい動画作ってくれてありがとよ!!":["line-8d4f3b844555696b.mp3","AAJGXBUKDEZVU0hPTUU/REhQJx8fT0tVXFxXSxhCWlxcVyZLQAwLGQgPREwVBQUwMgYILjY7RCwJBkVTMgYFFDs3NkYpIk5ECA9EQUNNXFxcJAQEAg=="],"本当仕事できそうな感じ、ズルいw":["line-3bde2bf162c22c3b.mp3","AgUTNFxcXFcaDFxcXD0rK084PFwZM1AoREQTCRYcIB9BREI0ODEbBgwfJSgmJhERKi8fBApBUTNOVFM/KREDAgA="],"早くおしごとで一緒になりたいなあ…":["line-9c8ca94ffa5b9dfc.mp3","AAEGBgcRKkdcXFxcNgoMP1xPUUErOlI/XFw3DlpcSylKRUFALSoxO1JUVUxIRElHRVAuCCVEP0A9Pz9LSUtJS0pLSU1PSkMkFwsKAwAAAA=="],"動画つくるのうますぎて見習いたいw":["line-09d96a18c67f5981.mp3","AAIwXFxcXFwhLlxECwAQIAsAFkVcQ1hSQkFEPzAPNEhbVkcuFw0jShY2PwYAMUpCRUdKRUNAOz89QD8rAAEAIEtGQz08KQYCCAkMCwAA"],"チョコたべてね♡":["line-90918e0bd5564b48.mp3","AA0TBw8KDAwJDQsYRVktCyZcSg8fTFksTFxIEApCSERSXFxHEg4KAw=="],"そのまがおぐあい！！（笑）":["line-a2586c895c31a4e8.mp3","BAgJFitFQ0xaV04sBAMBBgEIBDBFUEIIMlpSXFxcXDoJFVJLLQUEK0dbXFk1JAsFBQI="],"めっちゃ上手だったー!!":["line-85c113186121b29a.mp3","ASlcW0cRDgwODTJcXEkqN1xcWFxVITJaNkY9MwkPEw0uLCUmKCcnKysuKigmJyMkJR0XEg4HCQYJDAUA"],"私の可愛さ分析した？w":["line-dc0dd20755aaebcb.mp3","CAgvRgwSXE4YESBJVldcURkIHiNSOlBcXFxJHw4xTyIPRVxcTiMRSi0HIEo8FgcHVFtWGwcEAw=="],"わたしめっちゃ悪いかおｗ":["line-90bf4c44ed291103.mp3","AAUaFwARMCcREBM8Rk1LSyMIAgpGXFxcXFxLTkg0BgoWRE1aWE9FQj80FAAFAAA="],"私の前説どうだった？":["line-5f877cf4f97d9e8a.mp3","AAsNCAcGBAcJBTEdH0g2MylMXFtPUVVUTEofGkY2DjBDH1xcXDVcUA0IBh9EP0c+LAwHAwE="],"今年は私の夏になったー？":["line-9655a9606b0944b1.mp3","BgUfN0oGXFw6JSFHQ1pcXEYKEw8LCgkHBSlcJB5cVjguTFlbW1JVUUtCDg4cVlxbTkhIREg2CgUEKlZSVllXRxALDgk="],"怖い話はすごくキライ！":["line-7855e7fd213f35f5.mp3","AAQKBgUIKz1QQkhcXFhJQjwtRktKR0dIOhwgJVVFXFxMGg0QO0QfOVJAFAYbRU45BwgPEkRQXFxcU0pDQzUgCgYIAA=="],"お金はらって来たwww":["line-abb5d7acb17510d9.mp3","BgkPDQcGBEc+CAZFUExcXFdINkdcP1xcPwsJT0QeHQYITEs8HAkJAQ=="],"一緒におしごとしたいな！":["line-7e7030df87d6e549.mp3","AwQST1QvKilSXFhRU1lcXEw4UUlSXEkNPk4wGwQ/Vk5JWVxWXFZUVlpbVlRPSD4hCQQJAQ=="],"HAPPY BIRTH DAY〜！ 当日にあえてうれちい♡":["line-9e05e28a2d1d3b38.mp3","AgcUTVwoCQYDAA9MXFpXQ1xcXFxcNgsKIhdcXFtSPykZBgQEAgcFCQUEAwgJBAQIAAUHBAcIBA81XFxWIR5BDgorS1VPRkM9OzYnBQMtPzwhBwcJCAgDBCVENU5XPwkGFBlHQTMgCgQHAA=="],"私のうで？ なんでスキなのwww":["line-b41a9feaa25791ae.mp3","AQIXLwtHUjMpPkpcXFxcXFxaKFpUTVVYShgEBAgGAwMEFVVRSS4nXEchGRMWLEA3Ky8xMSkgEwQFAQA="],"あの人と話、合いそう（笑）":["line-6d7837a0a54e8767.mp3","AwgMCQcKCAcLCgwJDgYJBh9ASlRcWi8kCVNcFghcXD88Tk1NUk4zKzEqPkpISUVEQCcICgsTCwgKDQYHBwUJCAcNCgYOXFZXUTUuMlxcXDQQCQoE"],"体こわしすぎ！ 大事にしてっ！":["line-552b36dfd0e1f52a.mp3","CAc/S1tOV1pFIFxZGAgYPlxcWlVOKC1cWSEZWlxHU1w0FAgJBQ0rT0lMVTsVIlVKOUdMPjEpCgs7PysKBAkD"],"頭がいい人の方がスキ！":["line-5908084d4c8ffdd4.mp3","AAAKAwAAAQIABAMAAAAAAAAAAAABMjwbBEdcXFxcXFxDLlNQSVVQV1xSIh0CAFRbVlpORzovRE5MOhEiNCgWGBwFBRpBUEodBgABAA=="],"お金はらって来てエライぞっ!!":["line-5cbac5330666e978.mp3","AwgVCAQeMDs+PkNBOCInSEZFWlsnCgMhQx0JGg0DBhFQTU5KSjcXAgMBAwMFAwIBBAIEAgMCBAUIByo/QlVcXFxcSBJcXFwMBgUBAA=="],"肉離れまでして…よくがんばってくれたね!! 泣":["line-5e32d38f93043dfa.mp3","BAJCXEcNCTxbJ1xaXFxcWlxcUkpMTDcrSD0aGw0FIlJDIwkGBAYGAAMDAAUHVFwyCiFcSwkaRERCSVhBRlI2CAY3SwcGFD8gRjcFETU9QUQ9PzkRBAMA"],"ぐれんげうたうのムズいけど、たのしかった♡":["line-300ff359307fedd3.mp3","BAoVQFRVXFxZVU0fS1JWTEEPACZcXFxSSlxcVVVcVUolFT9ZTRASNikmTVdJIwUKCQwIAgUCCiNATlNYOiwsAw0rKxEJBAYnIxgFAQQA"],"このピッタマスク 私らも愛用!!":["line-b67eb921f3f34886.mp3","BwgNCAYYEjc+Q1ZcTBgKCggrNxMICwkHVFxXV1ZYUDIYGA4ICik8FQEGCQIICAgBCQkJBQoKCCcoFgY+XEwxOCs7U1ZUWFpVQw0NOkBNXFxZXFxcXFxAEQcHCA=="],"きいろはあんまりにあわない…":["line-a7b1cd16a07f1381.mp3","AAMRKT9cXFxcP1xLPTU5NDEEADtKREtLTk5VTEtQWFdQUExKR01FQkQ+Q0I1HwYAAAA="],"フードかぶり珍しいスタイル":["line-c6b73aba99e40741.mp3","AAMJMlxcXFxXE1xcHQYbNUwuJ0tPLjlAMy8xMi0MLD40RTgsDhIqOi04JBIGBDU0MjE+LE9LOx4DAAA="],"まさか過去問もってくるとはw":["line-abe0820ba2ca07fd.mp3","BAgpXE4hKVxJEC81OR4HCAcEAwYFBQUGQz8eCxc6XFxcXFxQRjckGAcLBQgEBQYECAUJAgYHBgYFBQEGCQQBARRbVBEJBFpQEApNXExcFgxDPzY4OT5MTC0LBAoHCQcJCggF"],"アベノマスクつけても小顔!!":["line-74b75833850dc88b.mp3","BgM8NSwJU1xcXFxcT1ZWSCQQDRIDEk0SChciAx1cRA0OXE1NRD0dBRg8QxUmOTQzMjU8RlhLKQgEAAA="],"メンバー生誕 全通めざそー！":["line-fa45e66db94755b1.mp3","AAAfSVpcXFxUTlVPOhYUEUtESTkED0E9ODw7IkZUSj4yCQ8yUUU8QkxYOhZbWD8UDzJVUk5RVVRYXFxcXFlNKQ4GAgA="],"今年なぜか日焼けしちゃった…":["line-ffeb481c68b817f2.mp3","AQAeFEELGFtcNyspMU9cVVxCHVxIEhtKRBwXRlxaViIIQFxAHQgZUVsrDwgHRk1LMQgHBg=="],"なんかこの写真、おめめぱっちし（笑）":["line-703b445e160f0d6b.mp3","AgQ3XEUXKyoHDg8sTUtGKCZLRyQmH0VPUEs6EgICBAADAAYBBQcAAAArSVtcW1JaXFxFEA9DTyQHAg0zUjswLStWXFxcOgkA"],"新年のライブは毎年きてね！":["line-85c8e7c443251b49.mp3","BgcQJiwwXFxcXFxaU05MR0pKRFxYVk9CDi9EQEk8PT9HPj1JPAwvRycSGjQKDg4BBD9PSFFRU1pSNBAHBQM="],"本当に1番か〜?! だとしたらうれしい♡":["line-d5b0ba42a30d3480.mp3","BggOETNDSEpIQBEGR1BNSUVRWVxcVkIVDyNAVTY7XFxbR0AhBSQ/QUdMTk1QVVVcXFxKGQcAAgQJBAMBAgUBBQYHCwgQO0EVBEBSNysNDj0/IENEPj1COlxcUiotLkpcW0s1IQMAAA=="],"こまちもりあがりをしたよ!! うける!!":["line-5e998303c0d1a1c3.mp3","AAQaETtVWFxRTzMICRtAVFhZV1JRP1xYRwgCAzdMRhA3UlhBTFFOXFhLHBUIBC4/PT9FUFxcTA4KCQQJBwIBAQMGBj8tCgYYXFlYMlxcXEYKAgAA"],"生誕全通?! えらいね うれしいよ!!♡":["line-b7dc356e33b57754.mp3","AQcMDxUsS1FVMwkSUkxQUlw8F1xZVVMvBRUfQ1lcXFwSBwYLCgkFCAYDCAYKCxVCT1BYVVxWSVFcXFhTSj4iM0MsWFZEKzUtS1xRSE5USE1aOQ0JBgU="],"そんな顔してないw ふつうにびっくり顔！w":["line-7e024dd3cce8f259.mp3","AAELEyVTVVFQTUlNNAsYKU1YWz8iFAY9T1ZWUkUuDwAFBQADAAAEAQABAAUGNUEJDBhUXFlcXEINSTsKAAQfXFdcUA8dOFlcXFw2CQADAA=="],"生誕は全員分ちゃんときてよ？♡":["line-d65aef95eb141849.mp3","AAUKAQkGBgEGCAwgQEJKTBkJRVxcW0tDR0krCTtXU1dcWlxcXFQgMlVaXFwTFlNSTk8qFj8iBhAfBwcuSUA6OkJDNigKBAYEBQoFAAAA"],"けいおんはやっぱ神だよね〜♡":["line-25a2ce85bbc9b02f.mp3","AAAMMlxcXFxcVUtSSENAQT0+QjELAwArIwUPF0BTU1xYSENYUEo/PT5EQT9APz4/Pz5AQj87OCUFAwAA"],"え！ 全部変だよ!!":["line-f197dab2223c73a5.mp3","AABbXFodBAMAAgAAAAMBAgEACFxcXD0yU0wpJkJVT0s6RTUvKy4sJh0IAAAA"],"ゲームとかするのいがい!!":["line-23c86db7cb18f1e2.mp3","AAAJKlVcXFtcTklLQjYMABA7HgMDLDklFhUTOFFAVk5EUExAOD5HMhA5XFxcVkUkAgAGBwMAAAA="],"卒業ってやっぱりさみしいよねー…":["line-9be0f6cc93a9116c.mp3","AAgFAwYSGScjAwYLFDYQBCZFO0JGKwsEBCxYUkE4MhwHAgdIPyxELhUXITg+RlFIPSwsRldcXFxcWU1aXFhWV1hcXFxVKBIGCgcIBQYEBAIAAAMGAgg7W1xYMx0PBQQA"],"変なとこ、よさでもあるよ！♡":["line-42ca2614660a87dd.mp3","AwULHEhcXFlcXFxHHwQoMQcEGDgvCQAEAAECAgIHXFQtFT06FC85OD01LS45MkBHREs/P0A7JgMAAAA="],"虫事件なつかしいw 今日はおらんかった":["line-5110e24dd13f023c.mp3","BwQzXFwyKThZQx9SWA4LF1xYTkFGRkk1BxMPBS9SQB8lHUNPUU01HAsMDBEKEhEMDAsKDQQZRFxcWlVZXFxVT1JVXFxYSzYWKz0xDwwKHUIzAAA="],"TIFには色んな思い出あるよね〜…":["line-eab164e3983a1662.mp3","AAEROVw+HBZcXFxQVFFOT1tKRj1FPzVVWFJUUVxcTjNNQTYlPFdZNzk7Pzw9RkI+PTg2NDExMjI1NS0UAwAA"],"（昨日）おたん生日おめでとー！ 幸せな1年にしてね♡":["line-8048b7c6d155ab05.mp3","AwAWIkdcVFxcXFxXMwkJJS0GJFNNSU1CFUFcWVg9ITMyGQkkLjAzMystTzAEBUlcXFVUWlxIIRwiGDw7PDk8RDIOED9BRD8+QEM0CB42RUZGSERDRkRAMSgWAC80NT1DU1xYKAUEAA=="],"ちゃんとふつうに来ててえらいねぇ♡":["line-c6062704ff3c92d3.mp3","CAwUOFJNQRsnTSIXHg8JEi5ZWVRKTU8pDhcPBkVcMgs/VykHHlJVRVxcXFxcT0hHUlZYVVNEMxMCBAM="],"真実の愛、もっと伝えてください（笑）":["line-c051b1ae90e71449.mp3","AAAGEykjTVxcXFxcNlBSFxEaR09UUEUvFQkySk1HTUs6FAsLCAwKBzVVXEEQChpcQhQQGxEHFE9PT00mCz1HHBhMOEZXOx0XGVFXXFEqAAA="],"昔からたーくさんかわいがってくれてありがとう！":["line-fffe255ceffcc144.mp3","AAAiMVwhC0BcXCQjFgUYTlhTWzcJEyRCV1w0CRgTCyRQSEwkGDVIS1BSUzUjTjwJBxBLEhJIO1o/CSRMTEkuNx83XE0LCClUVFxcXDkLBgYA"],"次の道進んでてえらい！":["line-ca0ae9c798acb61a.mp3","AAQOGEpXG1BcW1ZcXFVWVkwbCBEuTSwbFzEaEypSWlBQQ1JQFwoQXEAUBytAPT9cXFxcRRoGCAE="],"勉強えらすぎ！合格？しますように！":["line-85dbbedb017471b0.mp3","CAgMK1xbVVo1CR1bXFlWUlI/XE0oHx5YKBhSU0QqCwkICQsMCxxFXFYuIVA3Dh5KSz0tCw4HBA0IBgsLBgELDiEtKVxcXFxIGhcnV1xbXFpZW1hZTy8NCQsC"],"卒業しても応援しててね!!":["line-259c7e136881db1f.mp3","AAAPIiVDJwUKGSxYRSBcXFxcWTYyGQctWE5JRERBRD0zIRkrRkhRWVxcXFZSOzIuCClZKwcNQzAtKjg9QzQOAQAA"],"うーん…健気でがんばりやさんかな":["line-18cf49e016c1b3f3.mp3","AAYbPU9SUlFSU1VVVVNTUk9KRTwxDQQIAwEFBQYGBQYEBQcGBRwoTlhcXFlOOlxcNU5cRwtYWEpKUVI8UVxcQ1tcXFE6GxY9SEpKJw80REhPTlBQRz8uEwUDAA=="],"6年ってあっというま…ありがとうね、沢山！":["line-1db97168d8a516eb.mp3","AwMnVVs+AwAbXFxcW1xcXFxcUk4dAgM2RzYcAjhRPwgDBQUENFlYWFRNT09LRUtLRDY2MRkEBAYFBwgULzxPPyROSQ8QUUpAQUNCIBdJKgoZEy5cRSYPCAcE"],"卒論たのしみにしてるけど…かんたん？":["line-6c24a6ff77bb78fb.mp3","AAISGis0QgsNITVbUVxcXFw5Fk9cV1ROPC8xOVNaWlhbXFYqKQcqXFxBTy4EF1A+IElFRkVENQwAACAaPkdHLwcALkA9My8iEAECAA=="],"もしもソロイベする時はぜったいきてね♡":["line-54d7329660b950be.mp3","AwMxVVxLIyYvOjo8OyAjNVdJXFxbXFgSUFxPHBocXD5cPQhBSQkbRlA2QTkODkFaIwUFCRFSTVJTHwcXDwMmPjU1QkhORiYGAAMA"],"あ、来た！　ねえ、今日はどんな話持ってきてくれたの？":["line-4fcf60ae1ea6a8d8.mp3","AQRMXFwxEQcHBgcEAAYBDCogBFpcIgsHBgYEAgcEAw0yVFxcXFxcSTckFgwABRk7XFxRVk8zCTJSRkhNTUEwJEJGQDwsHB8pNzcwJggGAT8qERUCFj0OBiArKS8QASQoIi03PSoIBQIA"],"おはよー。まだちょっと、ねむたみ。そっちはもう起きてる？":["line-2a33d67a00fd3a74.mp3","BwMNPDcrRVxcXFxcXFxbVlRaXFlQOQ8DBAIFBQMEAgIDBgIACgACCQMFBDZQWCZXXCQTIkwYCgEDQVJOQT04MCEXEgkFAwcJOFBSWUoaETkzODc8Q0VGSjkWCAkCAQEEAwUHBgQHABEdSjQKDDZcXFxWXFNEQThBLQgYAQ1XQBdBPk1LGQUHAQ=="],"おかえりー。ね、今日おもしろかったこと、一個ずつ言わん？":["line-0708d0893fff3513.mp3","BwBDNwcEK1tcWVdcSkZcXFs6HgQDAwIAAwAABCBHWFQnCgQCHFlcWFdQPkFOSCgnNFJcXDYTRFwwDAc6OAkaPx4DElFJMRYEBgMBKEENBAMEEj1cLyFIJwgMH1BSUVtRXFBKRzQXAwYHAA=="],"今日はふたりでグーしよ。なんのガッツポーズかは、撮ってから決めよ！":["line-661d1805f40c7555.mp3","AAUNFixcXFxcTko/LCoTEBIAKlxcP1xcUzZOSi0ORU5MSUZIJSorGkVEPz9DSEQzDQIEAAAAAgYDBAkFBwcGDlVcVVBOUERHQjMVMUApBwQHGTYcBA1OUE5HLBwwIQ8pNzYzNDIYDQICAQQAFElcMQMLBRJbMQs1XE5MRy0PGkJcXFxaUEdHS0gzCQcAAA=="],"え、ほんと？　どこがかわいいのか、ちょっと詳しく聞きたいんだけど。":["line-76d07ae046c4281b.mp3","BwocTUElEzVcXFwiDAlKXFw/DwgFBQMGBBdcXBAWXFxTXEoPNB45Tj5MWFZWVlxWS0oiBiZGUU03Cg8fTywGHzwHGxI/UFZLNDEiBRs8DRoYBxIaAwU3REZJSDk3MQgcMBguQE5STkUzGwgGAwA="],"おめでとー！　今日、直接お祝いできてうれしい。ケーキはもう食べた？":["line-1ddc0ab5bccc77c6.mp3","AAIaPkdVXFcrXFQRClxcXFxcQgcGBwkSIlxcW1A5IgkIDyU3BB0hKlMUBQtRUEtKU09JXFtYNEEsChMAJT82PS87RichLD1TSCUFBwUAAAEGAgQIBQMABQUTMlxcQwsRI048NTI2OT8/RUAqCidJTQ9AOwgJLC42OzEMAgAA"],"いってらっしゃい。終わったらまたおいで。あとで続き聞きたい！":["line-1a7f6259c458cb0e.mp3","BQkePy0ICQkKEUdUS1ZcWjklJCYmKD1MSlNcVjUGBwYIBwgJCBs/R1xcRw0JCVxcTVlITkpGIgkyXFxWWVdRTBJNXFoqBwkIBgQpPFMNEVxcPDpFLQsZPDgZS1ciBBpINQcQODwJDDFQGwhGXFtZUysIBggD"],"お手紙って、紙のすみっこに書いてあるひとことまで読んじゃう。交換日記みたいで好き。":["line-ce1fadc966a717ec.mp3","AwgyTw8FXFwmTVNQXFxcWisNBgYECQMMW1xSNwoDAgYACQYYHD1WXFxcXFZRTzUeIDdHQ0RFGQUCEEJTXFJBDgggNElISBYGBCtNSUE+MjtDLRsOByNQHgYKSycKEkxOU1FBODAjOzY7PURMVFpRG0JJRkJAKAkEAwgFAwgAAwgEBx4bXFxGCRdKWVVNSk5PQQwHFUNcXFxcOhFOUUchT04eExEEGThJKggHBAA="],"ね、今日のこと一行ずつ書いてみよっか。そっちのページ、何から始まる？":["line-b115b180ca89d963.mp3","AAAgQkxAKwoAAAAAIVxcXFxYVFw+ES5IDw1BQz07CA8jOyk0VVtcRhIyMAQONAYSLUNDRREMSDYzNzY6OzANAAAAADVJFQIHAAAAAAAVKkgdAA8sSFVcVgwDVFxcXFwvG0ZTRx4BAAAfR1xSPD8ODzNYUVw5KTo+Fxk+REI7PTJPXEUlAAAAAA=="],"北極も食べたいし、つけ麺も捨てがたい。ねえ、今日どっちにする？":["line-d3fc2e4e4f1da5bb.mp3","AAANXFsMAxRRTgkcXFxcXC0KQ1c1QVwiEFNPUlVEKiIpMVdcVzsKCRkNACZcXFVYUFFTUlFKRSghDAA9Sxs/SjEEATpCQD8+NycHAAAAAAAAAAAAAAAFAAAAAAEAAAAAOEtRTUdANiYQAAAAABVFXFxaHFxcFgQeO1VbUDkPDEAWTU89GQIAAAA="],"辛いの好き？　わたし、ラーメンだといけるのに、カレーだと急に弱いんだよね。":["line-b53c4707a9a570a8.mp3","AAIqJ1dcSFpcVVJRT0xNLxENDwAFESE5RUtGCAMCBgAAAAAAAAMDBQQeSRQIU0wpExIpWkkSCAYIBQkLBgUAI1JTXFxcXFxbWk9DLEQjCixBQjAEEEZRLUhKT0lBPD9HQhEBAAQEFh05P1FcXFwVXFwRBkEsBQQDBAUcOlxcVFNcXDcEAgEHBDg/Njw/SFRbRT08OjYwNkJKTCsKAwQA"],"いちご！　あまいのに当たったとき、もう一個だけってなっちゃう。":["line-1346447a09854ce3.mp3","AAc0SyAECB86TiYDKVxcXFxcSyQIBAADBQMGAgEGAQUCBQUBAgBBXFVcUVxcXFlPSlBFOz49QDw2NBQGHT89FwgANUEjBx0+JgYAFDBISDUiEgUDAQYDBTZTXFxcW1lHGAoeRVsZVU4sBh1aUQwHCDA6REE7NxgDCAocMSwrJSEXFgUDAgA="],"いちごのショートケーキって、上のいちごいつ食べる？　それ、ちょっと聞きたい。":["line-2c056ad88b2cb89d.mp3","BQM3NQgFFDxcQ0NcXFtWXFxRNjNIWFw8CidRIQYNRlBKJQUOMh8CBAQARVxcXFQ1CBAKBwgET1xcWE5OSksiDUAbCy5NFy9cXD8LLzsJARY4HhZBTiJGRCU4RkRWSBsDBAYDBAEGBgkDBAUHAAYHAwIGCRwfSzlVWlhJDgosVBoEJTMHGxECEjkID1lYUDA="],"わたしはストレートが好き。たまに三つ編みすると、なんかそわそわする。":["line-e248ecf2e77fccb5.mp3","AAYiLQoEMkUpICQiU0BCRT8iFAgTXFxcWFxcXCYKIDwpIDQmEAwPBgcSJE1RLAkHBwUEBQoFCQkFBwYDBxs9T1VSUk5QUFNPUEYiCQcLCDNcXFJLR05HKxsZVklUThMIEFxcXFxULgUGCggKBQoIAgYGD1FWQRQjOSUjI1xbXE8pJiBAOjgyHhoaKTImTk0wAwQEAA=="],"髪って、切ると長かったときが恋しくなるんだよね。そういうのない？":["line-ac3ca612942ff387.mp3","AAUWLkpGXFxNKw4ABgUBBipcXFxcVDsVBAUFBQUFBgYJBBMTUUk4XFYRAwcZXFxYVU5OS1BQIEhcKAlEXD4JBFRcGBVbRQkUWUYvWUYQCR1QXFBHLTgaBUdPS1FTUkxYVlNUT1FLRkRGTlVbW0scBgAACAQIBQUGAwgJDhhRVk9aXFZSUllTUUpQUlFRS0hKQFA9CQUGAA=="],"え、受かったの？　やったー！　今日それを言いに来てくれたの、うれしい。":["line-80b754d0e81460e6.mp3","AwYqV1BAKBYPDAcEBR9ICycpMyUKCQEhNjhCQj8vCQYJCAoHBQMCAwYGBQACAwYYOVNIDwoFBQVbXFxJKxAFCQgIBAMAFjxcXFApJRZUVT9cXFxcV1xcXFxZQhUaBgdMHxNAS0JBKRAtP0NLR0lPU0RRRRwdGxM7SUAmCAkFAA=="],"おめでとー！　いちばん最初に何した？　合格ってわかったときの話、聞きたい。":["line-fce70d1ec41a885c.mp3","BgY5TU1ZXFkkXFwxCkRcXFxcXCcLCwcHBQMCAwFHJAckSVIuXFxSU0skFBM9Sk9BIyU6Pj5BQ0VNSUlIR0M+JyUEFDI8R0U6HAgFBAUGBwcHBAkGGUZcXEYLOFItBiRcVyALCQgxNyQ4OyYHJk9ACAYrRigRQCYMMUlLQzUlOD9APj4jHR1NWkkaCgsIBgUIHi8MHTsJE1xcXEw7IQcGBAA="],"勉強してるとこ、ちょっと想像しちゃった。まじめな顔してそう。えらいねえ。":["line-5326d66600e3fd51.mp3","AwM1XFxcSyYEL1xcXFwfBwlLXEpcIgpTLAgnXFo1BgopTSQJBBVBJxAWLUlJS0AUG1pWUjseFQ8vPiYHBQAeXFAQCAMGBwMCAAUEAwIFBjFJRiwRMlRcWkxOUEQYFRgjSUpLOxwGATxTKBMOHltcQxUCAAYFBQkJBQUDJTxHN1BPTE1OXFVLREEvFQMEAA=="],"どの科目がいちばん得意？　わたしにも一問、かんたんなの出して！":["line-e176e29136f3867a.mp3","AAMaXFNKTkw2CyRJWFxRPAkVSSkbQz5FOgwLIERHS1xTUkkiTzkHBhhbXFxcXEMPBwgFBgUDBgYVOBMhW0w1MEtcWFVRWE9LWFQbDipMUFJVUVdQPB8ECQcLACU4XE0yCxRcVExPTEdIUE1JOlNcNy0sDAdPWlxcWkMZBwkF"],"おやすみー。言いに来てくれたのうれしい。わたしもおふとん入ろ。":["line-9bf8b557d71e631b.mp3","BgYmR05WXFg3GRgsUEhJTUlLUFBDPDMYAQMAAgIEAABLXFxcVFJZXE4gBR0YAhpcTRAdSTdXTA8dQkFCR0FFREFKT0IjHik3V1YuCAYLBwUGL0IUOVxJLjNFVFpcXFxMFRQGBU5cXEZJUU9NT0wvUkAeBQMA"],"もうねむたい？　じゃあ、おしゃべりの続きはまた今度ね。おやすみ。":["line-1337513b15baa5a2.mp3","AAAfNkZcUkM8PDtDRk5PUC4ME1NPT0xLQkE9QjoRCgsPCAsEBgcKCAIICw4HBg0KBQoIDiBcXFxcXFxcXFxcXE9AUT0ePlUXSFo+SVxcVUs7FBlJLC9VMAcRRUhGRkE3PDs9PjgIBQpKSUxJMBAMFk5OTEotQjo7PUBJQx8IBQYECAgIBAQGCAgJBQYELFRcWFVSMhYQO1ZYVFpcTRwJCQc="],"サイリウム、ちょっと高くしてみて。あ、そこ！　振ってくれたの見えたよ。":["line-bc1694a7b3fadb8a.mp3","AwgKDA4tQDU9SVFYQixcW1lcXFxbP0xMUUMwEQIUMVtNFAoJCz05DAkvMBAKPlQfCRY7MhoMCw4+PTo/Qj8XCxRAOCcKCgVXUSAFBgYKERtcUw0YXFxcHQ4MCQkJDA1cUBAKRVwYFEFRXFwtDFVcWltZW1tHU1RTVFEUBzNOPj1AQUZKTjgLBwA="],"ね、せーので一緒に振ってみよ！　せーのっ。ふふ、今のそろったね。":["line-cb88a12295219d2a.mp3","AAEuXFxcDwcEAAcFCA05V1hRUlJBPR8tMCMFAC4cGhYbOj5ERzAVRTAFAABIS1xHRUJPTkNFMQsDAwMGCAICBAcHCg9TXFxcXFxUTlBOUlhaIQYFBgEAAAAABAYFAgAACkZcSzlcXFxcWVBIPi1LV1dXVVJMSC8WTEtHU0kcCQcOS0hKSllDDQYDAA=="],"ちょっと、こっちまで笑っちゃったやん。もう一回その顔して！":["line-48da867f00c2069c.mp3","AAAQOTAFAAE4W1M+FQgKBAUJGC1LEgcWQlVcWERJSkBOT0JMRCAEDkUnAgNER0I0Mz02GQYGBgkKBwcBM1xcXDIMBiRcUyMPK1ZTUUYOGVBaXFxTNSYbBA9cXDoFCwsA"],"笑うのがまんしようとすると、余計だめ。ね、今の顔、写真に残したかった。":["line-da6606d6ea7ea2e5.mp3","AAAMBgMAAxo8R0g4VFxcXFxSXFxJHTQvLDAuMDk7IyIhMVRcXEAKCTQqDg8vNjI5JQUADVhcUSoIAAMGAwcCAAYFBAAFBDo7EwQYLjk9QCkNSEdDS0xTSCUFBgMGCQUIBQAGBwQHAydMW0YdBwUGBgcHBgYGGlBcXFxcSUxIHwYUNVJWXFxcLAYFAgggHzQxLDAwVVZZXFxWUkkZBhZPQCUQAg5GDwZAUCQJCgYFOz0YCAUD"],"今日の話、途中で笑っちゃったね。また続き聞かせてよ。ばいばーい！":["line-30ea77572f7c56d0.mp3","AgYNHDdWXFVZTUUwMDw7QEYpHhtCQCMHFCw1CA8nSEw8MFJOTFlcQ1xcNQ0JKlU2CwQwQEhMTFAiDwsGAwYIBQAGBgUDAgAHByksChNcXDsKGjg4KEJBDhA+MAkLDQMYXFwvEzk0CRhMSEVLXFxcSRUFBgcJBA1DQ0U7DE1XUVFcXEw3CQEEAA=="],"会いに来てくれてありがと。次はそっちから手振ってね。わたしが見つける！":["line-005018de918df3eb.mp3","AAAKAwYPXFFZXFxcXFxEESMIEVBBDCJIKkdEEQErODMyMDlOK0JSOxECDUtTWlxbNhIDBAUDAgEBAAAAAAMDAAAAAwIEBxhNQ1xcXFxcTyodM09AFAosFQUtU1BASDEJEztSMhIfSyYNBQYjJSc2PUNDGwkEAQEFBgMAAwAEBQQJAQICBC0uBztGMxocXCtSUk5TUjQQEB4IJFxcVFxRJQUFBA=="],"ね、今日のことひとつ教えて。こうやって交代で話すの、ちょっと交換日記っぽい。":["line-b7a4638fc8b421b0.mp3","BwgrT1xYMQoGD0dcXFxcXFIeFUlADBtSRxsSBkxcPAsWQVtWXEMXFRRQTU80DgUSW1w7GgkGCAkcNVtYUEcrBwlILgwRN1NQNwwIQkZHTx9MUDc6WllcV1cwFA8/SklLSzEMBwkNDwwIBAkPIkpbHgkbXDENJSJcXEUNFkdTTkNNUFI8DQoYR1xIEwoHBlhcUUwsCQkCAA=="],"えー、そんな顔で見られたら照れるやん。……でも、うれしい。":["line-3a81056f5958a125.mp3","AAQdT1xcWVZbXFxaVVJMHhIbXFxcXFxTFRtFXFxcVzo7UE5XWlVTUFFCTkkTEDU2MCwtGgIXEjU8SlE8TUU8LyYkJSc0OjgXAAAAAAAAAAAAAQAAAAAAH0pEQTUqFgsAAAAAOEVFU1MxKSczNVhaNQAAAAA="],"待って、わたし今めっちゃ楽しそうな顔してたよね。自分でもわかった！":["line-4977637783f8f094.mp3","AAgpTlMfDQYKACFARU5bXFxcQAgxW1EiIy5cXFxaT01DQjQ3P0hMQwwGAgYGAgQCG0A2DRdLWVFbW0slJiQWFUJcXFpUVUlDGQgXMVVPTk44IREJPEwTG0pGQDkwKzdESlJIIQYJDhESEAgABBY3XD4gXFxWWlxcXFxYWFBIPRgFEUBPRgkCBQ8MV1A5DQgHAQ=="],"むーん。今の顔、写真に撮ったでしょ。もう一回するから、今度はかわいく撮って？":["line-aa973dd3ec8f3e6e.mp3","AAAKLDtDRkdETExPVFA5EAoMCwkKBwYLBgUURU1cXFxWVVw4BgwuQUtTU1FbXFw4FAEHDxkoPTQfISA7TE9OTks9DixWSQ0DK0o1Gj0tHiolVFtcWC4GAgQHBAkFAAMDBwMiTFFWOwgCGFxcXEAdHVxLXDULSFxSXFxcTAsGBAcFBggME0tLTENHTEM6IBAQLD5ETFJOShEDFjsHETQwGgQGBAYzPDo7KgYEAwA="],"あ、目が合った！　そうそう、そっちに振ってるよ。やっほー！":["line-ad290ebb2e2a4ace.mp3","AAMEAAAAAAAAAFVcWDURAAAAAAAFAQAADzRGV0oPSFFEUToIAAEAK1xNLgQFBwQDAAAGGTFcXCEaUFNIJhlBQAsDCyQ/QjoyGzEqBgIIOis1MTM+TD8QBAAAAAAAAAAAAAABAAAAGjJcXFxcMBUPKlxcXFxcRy8WAgABAA=="],"なんか、うれしいのに泣けてきた。ちょっとだけ待って。ちゃんと、ありがとって言いたい。":["line-b340285640c5b938.mp3","AgUxUFtXSyQLFyszKyQRBAgKAgUDAwZQRFxcUDI2NVxcXFlZVk5KTkxJQz8oBDBGDxFNMwkcDgMzV0QpCwcGBAcIBAkEBQcCBQARJFw5CAZaTk9cRhE+XFJSXFsmBAMHWUowDAEDBQQFCAQGAQYCDChNXFxcHgg6WlxMLQUDBgQIARFGXDxcSURcTQlLXEkJBA1ST09MTU5ADwccSENLQi8JBwkA"],"後ろまで見えてるよー！　ね、もう一回いこ。せーのっ！":["line-1f4907eeb07a80fa.mp3","AwcnLiMkI1VcSVxXUVpcXDlNVVFVWlVPVVlMLAk5VFNBWVVRTEhPVlVcXFxcXEojCAUDAwYFBgYJAgUGG0xRUD5CRUZFMQUNCAcVXFxQQToaBgYZRVw9CgcEBwIHBgELCAwSN01NTklOS0tCFgoIBA=="],"話してくれてありがとう。そんなにしんどかったんだね。今、自分を傷つけてしまいそう？　ひとりでいるのが危ないと感じたら、近くの人に「そばにいて」と伝えてね。":["line-fb2297542b7b2a3c.mp3","AAAROkJNU04yJhUAGT0JBhElPi07NhMHBwc5SFBTUVE4VD4oNzYnCw0WNzUxIxEEDAoDCwcJDAYGDxA5Rk1UVUxER0xSUS0kJERcXFVIWygTQ1w/DQgPR0RERDQxMzk9REEzGwgGCAwDAwUFBgYjUVlYVUlIRkY/NB8IBxdHThk0WFxcXFkpDRgtWDhMRxINEAwiVSkKPjwjIjFLS0A2PjoZEy0/OzM0MSMKCAUFAwgDBwgHAAAAAAAABQYHCAoLDxYHC0ZcXE1cXC8aXFxcXEBcXFxcXFwpMUNFSE8uBk9cXFxcXFxPDDo8CB80REVHUD4hMAoFLDo7LzoxLichBwcMCgoIBQgIBwsyGwUcWzgPCRlcXFxVTSgLBwo9UVFVVllcThUHBwcIFBhcRQ1VVE5bXFxbW00SBANTXEcRCAQ4RxgJFBkEAys6OjkpBwYTNTM+SlNNRScHCAMA"],"言葉にしてくれてありがとう。今はうまく説明できなくてもいいよ。今、自分を傷つけそうな気持ちはある？　できれば、信頼できる人にも今の気持ちを伝えてほしい。":["line-22ca8a11bc12aaf5.mp3","AwgWI1waHVxcRVxcXFxcXFw0MBQBMT8KDCdHO0ZGFwANXFxcRigGBgMlNS9aXFpKS0EkAQEsPDQxKSERAAEAAwUDAwADBQMCIVxcXFxbXFNQUEYpCSdQXFxcPgYVPDAREjIaARA/V1pRTk86GVIaDSdVVlBLNwkWCgMTPzs8NjYxMj1MU1JNQEBNWlpFFgUGAAQABgEAAwcGAAUFDTZRXFxcUE1NPREFGxlMPhMsWFtcXFxcORIOGzAkE1c+EwwYBxpWPiIbOE9JRUU1KgkQEylFSEQ8EAcXHEBAQDcmBQkYM0VCNUQ9NykUCQUFAgYDAwcGAgcJBgYDAAMECAtLRwoWGEw0WFxPGAowUkxLQDUmFAkCCA8aJyhEXFxcWVlTVkgcR0sPCRFNR01cSBwLBxJLSE5KTUpPWlpWUj0VBhpATFRRSktMRTMKFRxJT0pGIAsXO0VCEwsZCAw7RkgsCQ5AMSA9MBUbFzpGQzIdCQMB"],"今は助けを呼んでほしい。日本にいるなら119番に、海外なら現地の救急番号に電話してね。電話が難しければ、近くの人にこの画面を見せて「救急車を呼んで、そばにいて」と頼んでね。":["line-09d1e488117beede.mp3","AQNDXFxcXE1SRDc7NiIEGjQ1EA0MAgw9XFNIR0NBPkNIUU8lRj42MzMfExsjIjAgEgMDAgEEBAIBBAAABwADCChDSCgdS1xcXFxcXFNOUEw0UVtTWVVOS0NPS0tGQzIILiQCBRVcXFxMDQk9QAcKF1ZcXFxKE1laV1JOWFxcXFxcXE0VBQgJCAQDDRZLW1xUGkRTUE9OTklGO0JFPhkQU1tUSB8XOlBLPxsDEkBcWyIGC0FZWUwmW1RLSUwjUks/PjkrDj06NzQ2ODYlGAgEKDJDVVxPIQgDAwACBQAAAQAABQEBAAERQ0dOTVBTXFlLQlNYW1xcVSMrRAcRV0klJh4MK1xVRFVEMllNORcGCAoGBAABFikFPFw9Cg5YXFdHPBcQAzJKUltPIg4nPUlMQRJJTVJcXFBNR0dMTlxaNhE5NwcOPzkeBQkNCgUEAwsVUlxcLAcTUlxcTCcnUUtERktMSEZHVFFGVk0oDQMNERpNP0lSTU1PTEZALgMLWlMRFFAxBR4tNDs3Li0wLSQoLDVHT0s3FgABAA=="],"ひとりでいるんだね。今、連絡できる人に「今つらい。電話で一緒にいてほしい」って送れそう？　今すぐ自分を傷つけそうなら、日本なら119番、海外なら現地の救急番号に電話してね。":["line-d1f72c70cbaf8c30.mp3","AAAQAABcXFxbXEEkXFxcXDlcW1lYUlFSUVRTUFZTQSAAAAAAAAAAAAAAAAAAAAAbV1xcXFxZT0IrAAAAAAAAAAAAHlVcXFxaWFwUIFY/SFshAB9WSFxcMwwAG1lTWVxSSkAWAAA8XFxcXFAtAAIZHUNAU05LRCkMAAAAAAAAAAAAAAAAAAAAAAAvT1VcWllaXFMoXFxcXD8mKCY3WlxcXFxIDSRcPSJLSSk5NzdbXEwTAAAAO0QrDhssAA8wSzxLQRobGFRcXFxCFwAAAAAAAAAAAAAAAAQAAAUCAAACAAACAQAXWlRZUkInEBIfRCs7SiMDIUNPHDhYVU9QUEIRABY1JRRMMQQJHAAVQzUXFzE8Ozs1MjM0N0VKSDkkDgAAAgQBAQUCBAADADtRSCsdPlJMTU5RSkQ/SjQMMhwDBB0lRkowCQMhKgsAGyBYXFJGFzRNSkhDMBADAAAAAAIAAAMQF0ZcXEsiVFBKTU9KSURMWlxMGAEKET5XT0xCDhgrSExLNgIKFFlcVhkSKVtcXCNKWU5HSTU1TEtHUFtYMA5ZTkI/OTMzLyccIQQEMzk5RkpMQiEEAgADAAQDAgACBQAAAgQCAwEAAA=="],"教えてくれてありがとう。今すぐの危険はないんだね。今日のうちに、信頼できる人や相談先にもこの気持ちを話せそう？　ここでは、いま一番しんどいことからでいいよ。":["line-158a6a4000b73188.mp3","AAUAAAANKi0hHxs/Qj45BwAzOAYAGUEsQzoGACkrEgIzOEAyPUYtAQA2RjszCAAAAAAAAAAAAAAAAAAAAE9cXFxcOxsaE0UPQE5NSj8fABIIAAs7TFBOTk1LT0tLS0pKTk00Q0JCR0lJRDkaAAAAAAAAAAIABAcIBQYHAgUAAAQABQkGCAQFAAQCDis5XFxcXFxcSkhHQTUJAREpQkZFSFxcXDsdBAQFBQYFCR0qM1JcXFxcVFdSWFwkRFwUChZZTUxcNhUSBgUrNTU2PjczMAoHCAcEBwYGBAwYG1tcXCpFXFxcVyUWTTsHDVJcXFxYU09IMg0MFD1TVE0uCBJBT01LRBQFIE9cUU04GBZCTElGLRQ6RxwRFVJXUlxbSBsEAQEFBQAAAAAAAAAeJBUBACtaSQ9OXFxOPUxZUFFXWVtYTUMfBwYHAgIBAAAAAAAAAQAAD1xcXFxPRUJCRyoEARMhSAo3XFRQT0wwMzomUlRSUEFZXFxcW0UNDA8/HAMwKQUPKTMyPUEyCjBAMiotP0hIPDY0MCgtMDEqCgAAAA=="],"連絡できたんだね。返事を待つあいだも、できれば誰かのいる場所で過ごしてね。来てくれた人には、さっきここで話したことをそのまま見せてもいいよ。":["line-b777438f3fb35f57.mp3","AgIlUFxcXFMuFDgwVjAZCRQ2NDEvLS85Q0k+GgQHBQMADERbXFw4K1xTTkhAPikDES02NzYmEjcxOUhQOwcJCggGBAAORzEFH1xcXE8IW1IuBgM8VU5cNhE2TVBHPT82Mz4IMjUgIjUuNj8cHSYlGEMxHxoBKj5CUFxPJAUAAAAAAAAQDQAhXFkQFCZcQklFFQIiSEU+FgYAE1dXXFxUU0Y6Q0ZGR0I5LB0AAAAAAAAACQ4aWVILAAANMSQAESsdAC1RNFxWNCJOXFxVTDAcAAtIFgAzNAgAI0M+PDQQDA84Q0ZHT1ZcXFxcXFVcUjcVKU0nAy5TXFlNSUdQUFRWVk9OVkYhAAA="],"うん、聞いてるよ。ひとことでいいよ。今、いちばんつらいのはどんなこと？":["line-2a35100b3a18e6bc.mp3","AgM0XFxcVh0FAAAHBQQBBAAEAQQIAAIEBAkaLEsLAlBYPj1RQ05cXDgEBQAHAQAEAQAABgQFBQQCBAAAChwFEFwcHlxHCC5KLg0zNDUuNTo3NDQ6SEQrBgYAAwMFBwMBAAQAAgUED1BXU09IQD0zCwUTRjYET1xcWFgXCA5NQ1xcXFxcXFxUUUc+NRY+SU1JRDMJDhwBBR82RU0vAwAA"],"話せるところだけでいいよ。ここに書いてくれた言葉、そのまま信頼できる人に送ってもいいんだよ。":["line-7eba96055dac80b3.mp3","AwcQKlxcXFxcHRpcXFxcGhZHNQkZS1hUV0oaU0YMGFxRGlxcXDwYKEhcXFpcXFxYUVItCAYGBgMFBwMAAAAAAAQMPQcHR1xVVU0+EhE8XFtPHwgzHgAKKi04JAAAIRcACB8UACEzKxYxTFBLPjctIw4KCDhAQT8/SUNERU1HPR8cHzxFQD9CR0dBOjU1Oh4ACyk8PEBAHQcADTM3OzgyMRkACTEoAAAAK0NIQzUxMTg/QkRIPTg4NjQ2NTc3KwUAAA=="],"楽しみにしてた日がぽっかり空いちゃうの、さみしいね。いちばん会いたくなるのって、どんなとき？":["line-ad67d5989d22b262.mp3","AAASL0hcXFpbMyQqVFxcXFxcXFxJJRUGJEg0CSo2JRgVPzYOI0RIRUE7KxsVBgUFAQQDBBZFIQUEBBpcXENcXFxcVU5LDAAaPkhDP0A/SlJcXFxJMBsCAwQDBAsZNEFHT1A4ISUqQFVRSERCSVBUTjghBAYCBggCAQQGBQAAAAAAAAAJMQcAGi0uBjtcXFJRVlpaVBMAUVMHGkpUUklFTExRUlRRTko1AAAAAAAAABNDQDgzKiAZCAAcUk1PS0VDPgUAISAAABAJBSEsO0IsBgAA"],"すぐに気持ちを切り替えなくてもいいよ。もし話したくなったら、今も覚えてる場面をひとつ聞かせて。":["line-2711eb6c46e7776e.mp3","BgYLBgcFBgAEBwUFAAoTHVwoFVxcXFAxBRIUTlxcVi8JGDFKSDQICxJDGFwSBRJGREZMVU8yCREKDj1JU09FOi06RlROR0RAPUE5FwgFBwsDAAAAAAAAAAcMCAsIAwgICgYFBAUICwgHCQkFBQYHCQ1cXDYsWFoqO1BJRzcdEwoRLxQHG0FKQzcrCQUPLDU5QUpURy8YBQoHDgoFCQUFBgcICQcJCgs7XFxcXFxcXFxYW1xNKTBcXFxcMgkZUklETCY8UEtNUktIRUNDRkhRV1RXSzMRFgcFP1wzCRcOBxgWBw0pOSEREysPAwoySVFDIgYHAwA="],"そこまで抱えてたんだね。ちゃんと話そうとしなくていいよ。今日いちばんこたえたのは、どんなこと？":["line-b26f7cf1435ee4bd.mp3","AAAJAwwFCQkFCQsJDAkZQUkMLE5cXFxcVCRcMRQaKx0HE0lVVEYPF1wvCk5RSVJGMDNBTlJYXDQJCAgFBwkEBwULCQkJBwkFCAILBQgEExhFT1RcRhEYUDgkL01cXFNEGxc+XFxbFxVRRiMhGllcW1AdCxQFBwpVVEQhBiVFVktMR0dYXFxcWzUQBgYHCgoFCA0IBgAAAAAAAAAAAAAAAAAAAAQMHFRcXFM+LyMIAAAZSVQMU1xcW1ItBCdbNgAKVVxZUjwIDDMxLjIvJSQlJiUkIiIjFAAgUFxcVEYyEgAVHAAADhocHh0QAAA="],"何を言えばいいかわからないくらい、しんどい日もあるよね。少しだけ、話せそうなところから聞かせて。":["line-7ad4bc087149efdf.mp3","BggLCQUFBwkGBDdWXFxcXFxcXFxMUE5DUlxSPldQRkc/KQYRLDYxMyAFG1FMXFxcW1hMRTwNBxBDOzY1KyEHBQoLCQcECRQqOEtcXFxZXFxcXFwnFD1KS0E8RUxSXFRAMi82RklCNxcJCQoIDAUGBwAAAAAAAAAAAAAAAAAJEyAgFzYzJiUeCjU4DAMDKTk1GgEJDAwNCwcHBAkYNlBXVUk1EBdSOxEaP0VDSlFPRyMQMxwOL0o3UTAKJDkqRj4RFxUEDzAsEBQtMQgGHzc0HwUCAAA="],"その人のこと、心配だね。まずは「話してくれてありがとう。今、自分を傷つけそう？」って聞いてみて。今すぐ危ないときは、そばにいられる人や現地の救急に助けを求めてね。":["line-a14459632489d8b4.mp3","AgIMGylLTE1TWFQzGgQIGVRRRT1FPxUKEjMLChk2QD1ANCQnMipERkIuAAQ+QkJGNDNJSkdFSUpSXFEoBQcCBgcCBAcGCAsHBQgKMElOXEsTIDtWSklJTEUzBwgFBQkHBAYDBxAgM0FJTU5MMh0GEFEbBwkWUjlNRhYEBhdAQD88QjtDXCs/XEUKBxE4OywhCwgGCAoLCAkJCgcICwYGBQkFBS9cXFxcU0xKIgcFBAUGBQUQK0k4CChbXFxcXD0NGzUpF05EEhQeBzdcSSMkOVJQUU84DQUKCQgLDQAAAAAAAAYoLgkVHzJIIgEXSUhMTkMRBRg2JhwJBQAAAQIAAAUFCAYFAwMLS1xcXFxcTx0VGURGM0lBOUE4JlxcVlxcXFcPEksyCRQlNSQ+TE5GNSURBggGBQcCBAgFBgMHBQYGBQ0VKktECVxcWVxcWldZU1FbXEhbXExaXE8bBgZAXFxcTUVHSEZBHwEUWVxcVjESKD1QUUUzBRESXFxRDhI+U1RcWlYzBzA/NyIbBDtcXFxSTEdCGwc/SlBNRgwPO0BAPUNISz0dAwQCAA=="],"うん、聞きたい。ライブでも、ふとしたひとことでも。今、いちばんに浮かんだのはどんな場面？":["line-e9b8d50b9c1b31ed.mp3","AAkLCwgtTVpXWldSTjULCRszJAYOGR8dDAYaQDk2LBoFCQkIEQkKCAkECggHBggGBg0kQ09ZV1QiI0haPj9cXFxcXFxcXFxHLwgJDg0KCA0HBQ0CCxITChY+QSwtIwYRLi4rFBULCAg3RhcIECY3DgcRLDIgITAlLioqLiwdDwMJBAcGCAYIBwcFCAUJAwwLDQ0JAQUIBQcDAggFBgcFAw9IXFxcXFBMQS4KJSkECyRcRjhcXFlcWlxcVlNJCwUcP0tOU09DS0RNUklBOzgjCDVZXFxcUDczGw0zLzM7OTo9Qjo4FwYAAA=="],"会えなくなってから、ふと会いたくなるときってあるよね。今、思い浮かんだ場面があったら聞かせて。":["line-bfe768277db716f9.mp3","AAACADpMUFNcU1VSHwxBSE1PTR0ICCA2BQoZNjlCU1tYTj4rIAgFBQgCBwUAAQIGEAcGU1cvBQYwP0lOIAtIQwcQS0pRT0hDRAkZOhYKDCcnCgoIBTE0LzY8N0I8MCYpOUJDSUVBNigQCQcECQkGBAAICQAAAAAAAAAAAAADXFxcXEwxCgAAAAAAAAAAAAAAAAAAABRcXFxcXFxcXFxcVRMAGUpcXFxcNFkeCkpKTlxbVFFLIjg7NQAAADcyKi8jABQOABMzKA8LMiIAADJPSzQQAAA="],"うん、聞くよ。今日はどんなことがあった？　話したいところからでいいよ。":["line-39cb4d231c88aaa0.mp3","CAhGXFxQJQcJBAkJAAMHCAQEAQgIAAUCAwUWFgQMAhpcXFxcWlxLGgYGBAMEAgUFAAkDCwIJCQQHAwMFAQMDBAUGBAQCAwMFFRlLXFxcWlxXR0M9HwQQXFxcXFRTS0QgCBYwEgUxSDMGMzMxNzwTAwMAASo/OTMZBAQFAQUFBAUDBAcAAggEBgADBQUMOFtcXFxPJR8FBkZcWlMOGj4QASlDRlBIDQYjOTQ1NCsDKEc+MhY9SFVST0NDQz9KTCADBAYA"],"そっか。もう少し聞いててもいい？　いちばん心に残ってるところ、聞かせて。":["line-a1097ed55ad11eb2.mp3","AAAJEhwVEQAAAAQCAgMFAgAuKB0DAAIAAAAABgQAAgUEBgUDAgACL1xcXEseIQkJGlw9NTEgBhEXTFwqDlw5DFBcXFxZT1NbXFxcWlJUW1c2AwUCBwUHAAIDAAAAAgYGAgYDAC5YHA4pViA6XFxKQBozTgsOUFxNXFRaVVlTS0A2CRJAWioGBx9QPzZCHQUhNBIIFkJHUFxcShoIBQAEBgoUDQYrSjAZFEI9DAcbUkccBAcHCAcGBgA="],"うん、話してくれてありがと。もう少し話したくなったら、続きも聞かせてね。":["line-bd24dd98cfaaeb29.mp3","BQYUOVxcUkEsEA0XN1xcXFZBJikXChQ3DQMfTjNPTB0MBw9USCoICAhPUCFOMxA3MAoILTsiCQQHCQkHCAMFBggFCAYHLVxcXFxcGh0PCR5FXEsgIydJOSI/WVxcXFpBIhwKFUIcBxVGVVlUTjQOCwswNjhMW1lUQjIgDwgKCwYGBwgHBwcFBQgHCAsJCwsICgcKBAMGBxMmJB4fXEEKGT9cXFxWLxUdGQkcNEEqFy0xCAo2QlJYV1dEEwkDBw=="],"うん、また話したくなったときでいいよ。今日はここで、いっしょにひと息つこっか。":["line-dd27519a4d3674c3.mp3","AAAVSVxcXFk9IgoEBggIBQAAADJXPgkrXFxZEg8IAAAkU1xcViYQCVweEVBcXEcONzQIQB8EPSAxPTo+Qz49Pzs+RFI2AwAAAAAAAAAAAAAAAAA6XFxcUFRcUU42FAMxNg8ERj4XTU5JIAEAAAAAAAAAL0wsFxQbIlNcWFhXVC4PAABKVVpRBwMrLQgLGwwOPlIoBgAAJlUvAgAAAA=="],"卒業おめでとう！　今日までおつかれさま。いちばん思い出に残ってることって、なんだろう？":["line-43791ebfd7b697e6.mp3","BgkOExpTUhIGChMoUFxXEStcXFxcXFxcWRoEI0g3NEhMPxZcXB4NJVxcRAoICAgFBgIICAYKHDpcXFtMUlBPMxU9ODcjChAXCQ88PENGIBIuO0JKXFpBDQcJAwEFBwYKBAYGCg1BGAodLk8gTlxcXFpMHgcHJDs/QklEQydLWEpJT0tGRDINFVdBCQgGSFI+VTQQPDoOFUZDHQkFB1NVT0EiBQYGBwUFBggHBwhDVldUP1hOQkpITlBHGgYHBw=="],"来てくれてありがとう。今日はどんな話しよっか？":["line-b5a873f54ad0518b.mp3","CgoSEAgIXFxODwobQFxHXFxBCgsTXFcRCE5ONUc/Fj1YKgoNUk5STU0eCAgFCAYKCgoPDw8MCwkKFEtcXFxbUlNTRSQGRlBPV1paVDkkM1BMUE9GJiQiTFVaXFAfDAcKLDAnOUo9EQgLCQ=="]};
function stopReonaAudio(slot) {
  const active = slot.current;
  if (!active) return;
  active.cleanup?.();
  active.cleanup = null;
  active.player.pause();
  active.player.removeAttribute("src");
  active.player.load();
}

function startReonaAudio(slot, clip, clock, stillCurrent, finished, fallback) {
  const pair = slot.current || (slot.current = {player: new Audio(), cleanup: null});
  const player = pair.player;
  let live = true;
  let timeout = 0;
  const clean = () => {
    live = false;
    clearTimeout(timeout);
    player.onended = player.onerror = player.onplaying = null;
    player.onwaiting = player.onstalled = player.onpause = null;
    document.removeEventListener("visibilitychange", resume);
    if (clock.media === player) clock.media = null;
  };
  const done = () => {
    if (!live || !stillCurrent()) return;
    clean();
    finished();
  };
  const fail = () => {
    if (!live || !stillCurrent()) return;
    clean();
    player.pause();
    fallback();
  };
  const guard = () => {
    clearTimeout(timeout);
    const position = player.currentTime;
    timeout = setTimeout(() => { if (player.currentTime <= position + .04) fail(); }, 7000);
  };
  const resume = () => {
    if (document.hidden || !live || !stillCurrent() || player.ended || !player.paused) return;
    player.play()?.catch(fail);
  };
  pair.cleanup = clean;
  clock.media = player;
  clock.amplitudes = Uint8Array.from(atob(clip[1]), char => char.charCodeAt(0));
  player.preload = "auto";
  player.onplaying = () => {
    if (!live) return;
    clearTimeout(timeout);
    clock.setPlaying(true);
  };
  player.onpause = () => clock.setPlaying(false);
  player.onwaiting = () => { clock.setPlaying(false); guard(); };
  player.onstalled = guard;
  player.onended = done;
  player.onerror = fail;
  document.addEventListener("visibilitychange", resume);
  player.src = new URL("voice/" + clip[0], document.baseURI).href;
  guard();
  try { player.play()?.catch(fail); } catch { fail(); }
}


const ReonaMeetSession = (() => {
  /* ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
  const paths = {"Clock3":[["circle",{"cx":"12","cy":"12","r":"10","key":"1mglay"}],["path",{"d":"M12 6v6h4","key":"135r8i"}]],"Mic":[["path",{"d":"M12 19v3","key":"npa21l"}],["path",{"d":"M19 10v2a7 7 0 0 1-14 0v-2","key":"1vc78b"}],["rect",{"x":"9","y":"2","width":"6","height":"13","rx":"3","key":"s6n7sd"}]],"Send":[["path",{"d":"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z","key":"1ffxy3"}],["path",{"d":"m21.854 2.147-10.94 10.939","key":"12cjpa"}]],"Square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2","key":"afitv7"}]],"Ticket":[["path",{"d":"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z","key":"qn84l0"}],["path",{"d":"M13 5v2","key":"dyzc3o"}],["path",{"d":"M13 17v2","key":"1ont0d"}],["path",{"d":"M13 11v2","key":"1wjjxi"}]],"X":[["path",{"d":"M18 6 6 18","key":"1bl5f8"}],["path",{"d":"m6 6 12 12","key":"d8bk6v"}]]};
  const icons = Object.fromEntries(Object.entries(paths).map(([name, shapes]) =>
    [name, ({size = 18, ...props}) => r.jsx("svg", {width:size, height:size, viewBox:"0 0 24 24",
      fill:"none", stroke:"currentColor", strokeWidth:1.75, strokeLinecap:"round", strokeLinejoin:"round",
      focusable:false, "aria-hidden":true, ...props,
      children:shapes.map(([tag, {key, ...attrs}]) => r.jsx(tag, attrs, key))})]));
  const speech = (() => { const exports = {}; "use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useMeetSpeech = useMeetSpeech;
const react_1 = n;
function getConstructor() {
    if (typeof window === "undefined" || window.isSecureContext === false)
        return undefined;
    const browser = window;
    return browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
}
const subscribe = () => () => { };
const supportedInBrowser = () => Boolean(getConstructor());
const unavailableOnServer = () => false;
const noSpeech = "声を聞き取れませんでした。もう一度マイクを押すか、文字で入力できます。";
const errorHints = {
    "not-allowed": "マイクが許可されていません。文字で話すか、ブラウザの設定でマイクを許可してください。",
    "service-not-allowed": "このブラウザでは音声認識を利用できません。文字で入力できます。",
    "language-not-supported": "日本語の音声認識を利用できません。文字で入力できます。",
    "audio-capture": "マイクを使用できません。接続を確認するか、文字で入力してください。",
    "network": "音声認識に接続できませんでした。もう一度試すか、文字で入力してください。",
    "no-speech": noSpeech,
    "aborted": "音声入力を中断しました。もう一度マイクを押すか、文字で入力できます。",
};
function useMeetSpeech(options) {
    const supported = (0, react_1.useSyncExternalStore)(subscribe, supportedInBrowser, unavailableOnServer);
    const [listening, setListening] = (0, react_1.useState)(false);
    const [interim, setInterim] = (0, react_1.useState)("");
    const [hint, setHint] = (0, react_1.useState)("");
    const active = (0, react_1.useRef)(null);
    const latest = (0, react_1.useRef)(options);
    // Ignore even a previously queued callback from an aborted or replaced attempt.
    const release = (0, react_1.useCallback)(() => {
        const recognition = active.current;
        active.current = null;
        if (!recognition)
            return;
        recognition.onresult = recognition.onerror = recognition.onend = null;
        try {
            recognition.abort();
        }
        catch { /* Service already disconnected. */ }
    }, []);
    const cancel = (0, react_1.useCallback)(() => {
        release();
        setListening(false);
        setInterim("");
        setHint("");
    }, [release]);
    (0, react_1.useLayoutEffect)(() => { latest.current = options; });
    (0, react_1.useLayoutEffect)(() => {
        if (!options.enabled)
            cancel();
        return release;
    }, [options.enabled, cancel, release]);
    function start() {
        const Recognition = getConstructor();
        if (!Recognition || !latest.current.enabled || active.current)
            return;
        const fail = (code) => {
            cancel();
            setHint(errorHints[code] ?? "音声入力を開始できませんでした。文字で入力できます。");
        };
        try {
            latest.current.beforeStart?.();
            const recognition = new Recognition();
            recognition.lang = "ja-JP";
            recognition.continuous = false;
            recognition.interimResults = true;
            active.current = recognition;
            let finalText = "";
            const current = () => active.current === recognition && latest.current.enabled;
            const sendFinal = () => {
                if (!current())
                    return;
                cancel();
                latest.current.onTranscript(finalText);
            };
            recognition.onresult = event => {
                if (!current())
                    return;
                // Each event contains the full result list, including previous hypotheses.
                const results = Array.from(event.results);
                const text = (result) => result[0]?.transcript ?? "";
                finalText = results.filter(result => result.isFinal).map(text).join("").trim();
                if (finalText && results.every(result => result.isFinal))
                    sendFinal();
                else
                    setInterim(results.map(text).join("").trim());
            };
            recognition.onerror = event => { if (current())
                fail(event.error); };
            recognition.onend = () => {
                if (!current())
                    return;
                if (finalText)
                    sendFinal();
                else
                    fail("no-speech");
            };
            setListening(true);
            setInterim("");
            setHint("");
            recognition.start();
        }
        catch (error) {
            const name = error instanceof Error ? error.name : "";
            fail(name === "NotAllowedError" || name === "SecurityError" ? "not-allowed" : "");
        }
    }
    function stop() {
        try {
            active.current?.stop();
        }
        catch {
            cancel();
        }
    }
    return { supported, listening, interim, hint, start, stop, cancel };
}
 return exports; })();
  const exports = {};
  "use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = MeetSession;
const jsx_runtime_1 = r;
const react_1 = n;
const lucide_react_1 = icons;
const use_meet_speech_1 = speech;
function MeetSession({ idolName, onStart, onMessage, onFinish, onMicStart, onActiveChange, disabled, voiceNote }) {
    const id = (0, react_1.useId)();
    const [phase, setPhase] = (0, react_1.useState)("closed");
    const [duration, setDuration] = (0, react_1.useState)(10);
    const [aloud, setAloud] = (0, react_1.useState)(true);
    const [greeting, setGreeting] = (0, react_1.useState)("");
    const [remaining, setRemaining] = (0, react_1.useState)(10);
    const [expired, setExpired] = (0, react_1.useState)(false);
    const [input, setInput] = (0, react_1.useState)("");
    const [exchanges, setExchanges] = (0, react_1.useState)([]);
    const [sample, setSample] = (0, react_1.useState)("");
    const [sendError, setSendError] = (0, react_1.useState)("");
    const modal = (0, react_1.useRef)(null);
    const trigger = (0, react_1.useRef)(null);
    const heading = (0, react_1.useRef)(null);
    const field = (0, react_1.useRef)(null);
    const transcript = (0, react_1.useRef)(null);
    const returnScroll = (0, react_1.useRef)(null);
    const currentPhase = (0, react_1.useRef)("closed");
    const deadline = (0, react_1.useRef)({ clock: 0, wall: 0 });
    const speech = (0, use_meet_speech_1.useMeetSpeech)({
        enabled: phase === "setup" || phase === "live",
        beforeStart: onMicStart,
        onTranscript(text) {
            if (currentPhase.current === "setup")
                setSample(text);
            if (currentPhase.current === "live")
                send(text);
        },
    });
    function move(next) {
        currentPhase.current = next;
        setPhase(next);
    }
    function timeLeft() {
        // Some mobile browsers pause their performance clock while the device sleeps.
        if (!deadline.current) return Infinity;
        return Math.min(deadline.current.clock - performance.now(), deadline.current.wall - Date.now());
    }
    function resetRound() {
        setInput("");
        setExchanges([]);
        setSample("");
        setSendError("");
        setGreeting("");
    }
    function open() {
        if (disabled || currentPhase.current !== "closed")
            return;
        resetRound();
        setAloud(true);
        move("setup");
        onActiveChange?.(true);
        const room = trigger.current?.closest(".room");
        if (room && !room.classList.contains("room-focus") && window.matchMedia("(max-width: 740px)").matches) {
            returnScroll.current = window.scrollY;
            room.querySelector(".stage")?.scrollIntoView({ block: "start", behavior: "instant" });
        }
        modal.current?.showModal();
    }
    function start() {
        if (currentPhase.current !== "setup")
            return;
        speech.cancel();
        resetRound();
        deadline.current = { clock: performance.now() + duration * 1000, wall: Date.now() + duration * 1000 };
        setRemaining(duration);
        setExpired(false);
        move("live");
        setGreeting(onStart(aloud));
    }
    function finish(timedOut) {
        if (currentPhase.current !== "live")
            return;
        move("finished");
        speech.cancel();
        onFinish();
        setExpired(timedOut);
        if (timedOut)
            setRemaining(0);
    }
    function close() {
        if (currentPhase.current === "closed")
            return;
        const wasLive = currentPhase.current === "live";
        move("closed");
        speech.cancel();
        if (wasLive)
            onFinish();
        modal.current?.close();
        onActiveChange?.(false);
        trigger.current?.focus({ preventScroll: true });
        if (returnScroll.current !== null) {
            window.scrollTo({ top: returnScroll.current, behavior: "instant" });
            returnScroll.current = null;
        }
    }
    function send(raw) {
        if (currentPhase.current !== "live")
            return;
        if (timeLeft() <= 0) {
            finish(true);
            return;
        }
        const message = raw.trim().slice(0, 600);
        if (!message)
            return;
        speech.cancel();
        const reply = onMessage(message, aloud);
        if (!reply) {
            setSendError("送信できませんでした。もう一度試してください。");
            setInput(message);
            return;
        }
        if (reply.support) { deadline.current=null; setRemaining(null); }
        setExchanges(prior => [...prior, { message, reply:reply.text, quote:reply.quote }]);
        setInput("");
        setSendError("");
    }
    (0, react_1.useEffect)(() => {
        if (phase !== "live")
            return;
        // A suspended background tab may skip ticks. Every display and send uses
        // the original deadline, including on return from the microphone prompt.
        let timer = 0;
        const tick = () => {
            window.clearTimeout(timer);
            if (currentPhase.current !== "live")
                return;
            const ms = timeLeft();
            if (!Number.isFinite(ms)) return;
            if (ms <= 0)
                return finish(true);
            const seconds = Math.ceil(ms / 1000);
            setRemaining(seconds);
            timer = window.setTimeout(tick, Math.max(1, ms - (seconds - 1) * 1000));
        };
        tick();
        document.addEventListener("visibilitychange", tick);
        window.addEventListener("pageshow", tick);
        return () => {
            window.clearTimeout(timer);
            document.removeEventListener("visibilitychange", tick);
            window.removeEventListener("pageshow", tick);
        };
    }, [phase, onFinish, speech.cancel]);
    (0, react_1.useEffect)(() => {
        if (phase === "closed")
            return;
        const target = phase === "live" && window.matchMedia("(pointer: fine)").matches ? field : heading;
        target.current?.focus({ preventScroll: true });
    }, [phase]);
    (0, react_1.useEffect)(() => {
        if (exchanges.length && transcript.current)
            transcript.current.scrollTop = transcript.current.scrollHeight;
    }, [exchanges]);
    (0, react_1.useEffect)(() => {
        const viewport = window.visualViewport;
        const panel = modal.current;
        if (phase !== "live" || !viewport || !panel)
            return;
        const clear = () => {
            panel.style.removeProperty("--meet-keyboard-inset");
            panel.style.removeProperty("--meet-visible-height");
        };
        const resize = () => {
            if (!window.matchMedia("(max-width: 740px) and (orientation: portrait)").matches ||
                viewport.scale > 1.05 || window.innerHeight - viewport.height < 60) {
                clear();
                return;
            }
            // iOS can pan the visual viewport as well as shorten it on keyboard open.
            const covered = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
            panel.style.setProperty("--meet-keyboard-inset", covered + "px");
            panel.style.setProperty("--meet-visible-height", viewport.height + "px");
            const input = field.current;
            if (input && document.activeElement === input) {
                const overflow = input.getBoundingClientRect().bottom - panel.getBoundingClientRect().bottom + 6;
                if (overflow > 0)
                    panel.scrollTop += overflow;
            }
        };
        resize();
        viewport.addEventListener("resize", resize);
        viewport.addEventListener("scroll", resize);
        return () => {
            viewport.removeEventListener("resize", resize);
            viewport.removeEventListener("scroll", resize);
            clear();
        };
    }, [phase]);
    const micButton = (testing) => (0, jsx_runtime_1.jsxs)("button", { className: "meet-mic", type: "button", "aria-pressed": speech.listening, onClick: () => {
            if (!testing && timeLeft() <= 0)
                return finish(true);
            if (speech.listening)
                speech.stop();
            else {
                setSample("");
                speech.start();
            }
        }, children: [speech.listening ? (0, jsx_runtime_1.jsx)(lucide_react_1.Square, { size: 15, "aria-hidden": "true" }) : (0, jsx_runtime_1.jsx)(lucide_react_1.Mic, { size: 17, "aria-hidden": "true" }), speech.listening ? "聞き取りを終える" : testing ? "マイクを試す" : "音声入力"] });
    const feedback = speech.hint || (speech.listening ? speech.interim || "聞いています…" : phase === "setup" && sample ? `「${sample}」と聞き取りました。` : "");
    const showGreeting = Boolean(phase === "live" && !exchanges.length && greeting);
    return (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("button", { ref: trigger, className: "meet-trigger", type: "button", "aria-label": "特典会モード", title: "特典会モード", "aria-haspopup": "dialog", disabled: disabled, onClick: open, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Ticket, { size: 19, "aria-hidden": "true" }), "\u7279\u5178\u4F1A\u30E2\u30FC\u30C9"] }), (0, jsx_runtime_1.jsx)("dialog", { ref: modal, className: "meet-dialog", "aria-labelledby": id + "-title", onCancel: event => { event.preventDefault(); close(); }, onClose: event => { if (!event.currentTarget.open)
                    close(); }, children: (0, jsx_runtime_1.jsxs)("div", { className: "meet-panel", children: [(0, jsx_runtime_1.jsxs)("header", { className: "meet-header", children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("span", { className: "meet-idol", children: idolName }), (0, jsx_runtime_1.jsx)("h2", { id: id + "-title", tabIndex: -1, ref: heading, "aria-describedby": showGreeting ? id + "-greeting" : undefined, children: phase === "finished" ? (expired ? "お時間です" : "特典会を終了しました") : "特典会モード" })] }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "meet-close", "aria-label": "\u7279\u5178\u4F1A\u30E2\u30FC\u30C9\u3092\u9589\u3058\u308B", onClick: close, children: (0, jsx_runtime_1.jsx)(lucide_react_1.X, { size: 19 }) })] }), phase === "setup" && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("fieldset", { className: "meet-durations", children: [(0, jsx_runtime_1.jsx)("legend", { children: "\u304A\u8A71\u3057\u3059\u308B\u6642\u9593" }), [10, 30].map(value => (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("input", { type: "radio", name: id + "-seconds", value: value, checked: duration === value, onChange: () => setDuration(value) }), (0, jsx_runtime_1.jsxs)("span", { children: [value, (0, jsx_runtime_1.jsx)("small", { children: "\u79D2" })] })] }, value))] }), (0, jsx_runtime_1.jsx)("p", { className: "meet-note", children: "\u958B\u59CB\u3092\u62BC\u3059\u3068\u30AB\u30A6\u30F3\u30C8\u30C0\u30A6\u30F3\u304C\u59CB\u307E\u308A\u307E\u3059\u3002" }), (0, jsx_runtime_1.jsxs)("label", { className: "meet-voice-option", children: [(0, jsx_runtime_1.jsx)("input", { type: "checkbox", checked: aloud, onChange: event => setAloud(event.target.checked) }), idolName, "\u306E\u58F0\u3092\u518D\u751F"] }), speech.supported ? (0, jsx_runtime_1.jsxs)("div", { className: "meet-test", children: [micButton(true), (0, jsx_runtime_1.jsx)("small", { children: "\u958B\u59CB\u5F8C\u306F\u3001\u8A71\u3057\u7D42\u3048\u308B\u3068\u81EA\u52D5\u3067\u9001\u4FE1\u3057\u307E\u3059\u3002" })] }) : (0, jsx_runtime_1.jsx)("p", { className: "meet-note", children: "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u6587\u5B57\u5165\u529B\u3067\u8A71\u305B\u307E\u3059\u3002" }), (0, jsx_runtime_1.jsx)("p", { className: "meet-feedback", role: "status", children: feedback }), (0, jsx_runtime_1.jsxs)("button", { type: "button", className: "meet-primary", onClick: start, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Clock3, { size: 17, "aria-hidden": "true" }), duration, "\u79D2\u3067\u958B\u59CB"] })] }), phase === "live" && remaining === null && (0, jsx_runtime_1.jsxs)("p",{className:"meet-note",children:["時間を気にせず話せます。 ",(0, jsx_runtime_1.jsx)("a",{href:"https://www.mhlw.go.jp/mamorouyokokoro/",target:"_blank",rel:"noopener noreferrer",children:"相談先を探す（厚生労働省）"})]}),phase === "live" && remaining !== null && (0, jsx_runtime_1.jsxs)("div", { className: "meet-countdown" + (remaining <= 3 ? " meet-last-seconds" : ""), children: [(0, jsx_runtime_1.jsxs)("div", { role: "timer", "aria-live": "off", children: [(0, jsx_runtime_1.jsx)("span", { children: "\u6B8B\u308A\u6642\u9593" }), (0, jsx_runtime_1.jsxs)("strong", { children: [remaining, (0, jsx_runtime_1.jsx)("small", { children: "\u79D2" })] })] }), (0, jsx_runtime_1.jsx)("progress", { "aria-label": "\u6B8B\u308A\u6642\u9593", max: duration, value: remaining })] }), showGreeting && (0, jsx_runtime_1.jsx)("p", { id: id + "-greeting", className: "meet-greeting", "aria-live": "polite", children: greeting }), (phase === "live" || phase === "finished") && exchanges.length > 0 && (0, jsx_runtime_1.jsx)("div", { ref: transcript, className: "meet-transcript", role: "log", "aria-label": "\u7279\u5178\u4F1A\u306E\u4F1A\u8A71", "aria-live": "polite", "aria-relevant": "additions", children: exchanges.map(({ message, reply, quote }, index) => (0, jsx_runtime_1.jsxs)("div", { className: "meet-exchange", children: [(0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)("b", { children: "\u3042\u306A\u305F" }), (0, jsx_runtime_1.jsx)("span", { children: message })] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)("b", { children: quote ? quoteCaption(quote) : idolName + " · 創作" }), (0, jsx_runtime_1.jsx)("span", { children: reply })] })] }, index)) }), phase === "live" && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("form", { className: "meet-form", onSubmit: event => { event.preventDefault(); send(input); }, children: [(0, jsx_runtime_1.jsx)("input", { ref: field, "aria-label": "\u7279\u5178\u4F1A\u306E\u30E1\u30C3\u30BB\u30FC\u30B8", "aria-describedby": showGreeting ? id + "-greeting" : undefined, placeholder: "\u4F1D\u3048\u305F\u3044\u3053\u3068\u3092\u5165\u529B\u2026", value: input, maxLength: 600, autoComplete: "off", onChange: event => { speech.cancel(); setInput(event.target.value); }, onKeyDown: event => { if (event.key === "Enter" && (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229))
                                                event.preventDefault(); } }), (0, jsx_runtime_1.jsx)("button", { type: "submit", className: "meet-send", disabled: !input.trim(), "aria-label": "\u7279\u5178\u4F1A\u306E\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B", children: (0, jsx_runtime_1.jsx)(lucide_react_1.Send, { size: 18 }) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "meet-actions", children: [speech.supported ? micButton(false) : (0, jsx_runtime_1.jsx)("small", { children: "\u6587\u5B57\u5165\u529B\u3067\u4F1A\u8A71\u3067\u304D\u307E\u3059\u3002" }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "meet-end", onClick: () => finish(timeLeft() <= 0), children: "\u3053\u3053\u3067\u7D42\u4E86" })] }), (0, jsx_runtime_1.jsx)("p", { className: "meet-feedback", role: "status", children: [sendError || feedback, aloud && voiceNote].filter(Boolean).join(" ") })] }), phase === "finished" && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("p", { className: "meet-note", children: exchanges.length ? `今回の会話は${exchanges.length}往復でした。` : "今回はメッセージの送信がありませんでした。" }), (0, jsx_runtime_1.jsxs)("div", { className: "meet-result-actions", children: [(0, jsx_runtime_1.jsx)("button", { type: "button", className: "meet-primary", onClick: () => { resetRound(); move("setup"); }, children: "\u3082\u3046\u4E00\u5EA6\u8A71\u3059" }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "meet-secondary", onClick: close, children: "\u30EB\u30FC\u30E0\u306B\u623B\u308B" })] })] })] }) })] });
}

  return exports.default;
})();

const meetLines = {"welcome":"来てくれてありがとう！　今日は何を話そっか？","first":"はじめまして！　れおなだよ。会えてうれしいな。","photo":"じゃあ、一緒にハート作ろっか。せーの！","again":"おかえり！　また会えたね。今日はどんな一日だった？","listen":"うんうん。もう少し聞かせて？"};
function meetTopicReply(message) {
  const text = message.normalize("NFKC").replace(/\s+/gu, "");
  if (/チェキ|ちぇき|ツーショ|写真撮|写真を撮|一緒に写真|いっしょに写真|どんなポーズ|ハート作|ハートを作/u.test(text)
      && !/苦手|撮れな|撮らな|撮りたくな|撮りそこね|いらない/u.test(text)) {
    return {emotion:"happy", text:meetLines.photo};
  }
  if (/はじめまして|初めまして|初めて来|初めて会|はじめて来|初参戦|初参加|初特典会/u.test(text)) {
    return {emotion:"wave", text:meetLines.first};
  }
  if (/また来た|またきた|また会えた|戻ってきた|戻って来た|ただいま|[二2]回目/u.test(text)) {
    return {emotion:"wave", text:meetLines.again};
  }
  return null;
}

function et(){let[e,t]=(0,n.useState)("neutral"),[a,i]=(0,n.useState)(ee),[s,l]=(0,n.useState)(ee),[o,c]=(0,n.useState)(!1),[d,h]=(0,n.useState)(!1),[u,E]=(0,n.useState)(!1),[y,j]=(0,n.useState)(""),[R,A]=(0,n.useState)(!1),[N,M]=(0,n.useState)(!1),[L,k]=(0,n.useState)(""),[C,P]=(0,n.useState)(null),[U,O]=(0,n.useState)([]),[D,F]=(0,n.useState)(0),z=(0,n.useRef)(0),B=(0,n.useRef)(null),X=(0,n.useRef)(null),H=(0,n.useRef)({}),speechClock=(0,n.useRef)(null),voiceMedia=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e="uniform";try{const saved=localStorage.getItem(Y);if(Object.hasOwn(V,saved))e=saved}catch{}P(e)},[]);const [activeQuote,setActiveQuote]=(0,n.useState)(null);
const personalCaption=(0,n.useRef)(false);
const autoStageSmile = (0,n.useRef)(false);
const roomNode = (0,n.useRef)(null);
const [messagePlaying, setMessagePlaying] = (0,n.useState)(false);
const [meetOpen, setMeetOpen] = (0,n.useState)(false);
const [readyOutfit, setReadyOutfit] = (0,n.useState)(null);
const screenBusy = (0,n.useRef)(false);
const previousNativeScreen = (0,n.useRef)(false);
const [nativeScreen, setNativeScreen] = (0,n.useState)(false);
const [screenMessage, setScreenMessage] = (0,n.useState)("");
const [railVisible, setRailVisible] = (0,n.useState)(true);
const [railOpen, setRailOpen] = (0,n.useState)(false);
const [typing, setTyping] = (0,n.useState)(false);
const railNode = (0,n.useRef)(null);
(0,n.useEffect)(() => {
  if (!railOpen) return;
  const close = event => { railNode.current?.contains(event.target) || setRailOpen(false); };
  document.addEventListener("pointerdown", close);
  return () => document.removeEventListener("pointerdown", close);
}, [railOpen]);
const [visualOnly, setVisualOnly] = (0,n.useState)(false);
const [displayMenu, setDisplayMenu] = (0,n.useState)(false);

const [fullBody, setFullBody] = (0,n.useState)(false);
(0,n.useLayoutEffect)(() => {
  if (fullBody) return fitFullBodyWindow(roomNode.current.querySelector(".stage"));
}, [fullBody, N, visualOnly]);
const [roomScene, setRoomScene] = (0,n.useState)("default");

const [towerLight, setTowerLight] = (0,n.useState)("blue");
(0,n.useLayoutEffect)(() => {
  if (roomScene === "budokan") return frameBudokan(roomNode.current.querySelector(".stage"));
  if (roomScene === "christmas-live") return frameChristmasLive(roomNode.current.querySelector(".stage"));
}, [roomScene, N, visualOnly, C]);

function chooseRoomScene(id) {
  setRoomScene(id);
}

function focusRoomControl(selector) {
  requestAnimationFrame(() => roomNode.current?.querySelector(selector)?.focus({preventScroll:true}));
}

function closeMenu() {
  setDisplayMenu(false);
  focusRoomControl(".room-display-trigger");
}

function enterVisualOnly() {
  setDisplayMenu(false);
  setScreenMessage("");
  setVisualOnly(true);
  focusRoomControl(".room-visual-return");
}

function exitVisualOnly() {
  setVisualOnly(false);
  focusRoomControl(".room-display-trigger");
}

function fullscreenNode() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function returnToRoom() {
  setScreenMessage("");
  setDisplayMenu(false);
  M(false);
  focusRoomControl(".stage-expand");
}

async function changeNativeScreen(leaveExpanded = false) {
  if (screenBusy.current) return;
  const room = roomNode.current;
  if (!room) return;
  const leaving = fullscreenNode() === room;
  if (leaveExpanded && !leaving) {
    returnToRoom();
    return;
  }
  const owner = leaving ? document : room;
  const method = leaving
    ? document.exitFullscreen || document.webkitExitFullscreen
    : room.requestFullscreen || room.webkitRequestFullscreen;
  if (typeof method !== "function") {
    setScreenMessage("このブラウザでは全画面表示を利用できません。");
    return;
  }
  screenBusy.current = true;
  setScreenMessage("");
  try {
    if (!leaving && method === room.requestFullscreen) {
      await method.call(room, {navigationUI:"hide"});
    } else {
      await method.call(owner);
    }
    if (leaveExpanded) returnToRoom();
  } catch {
    setScreenMessage(leaving ? "全画面表示を終了できませんでした。" : "この環境では全画面表示を開始できませんでした。");
  } finally {
    screenBusy.current = false;
  }
}

(0,n.useEffect)(() => {
  const sync = () => {
    const active = roomNode.current !== null && fullscreenNode() === roomNode.current;
    setNativeScreen(active);
    if (active) M(true);
    if (!active && previousNativeScreen.current && roomNode.current?.classList.contains("room-visual-only")) {
      exitVisualOnly();
    }
    previousNativeScreen.current = active;
    setScreenMessage("");
  };
  const fail = () => setScreenMessage("この環境では全画面表示を切り替えられませんでした。");
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("webkitfullscreenchange", sync);
  document.addEventListener("fullscreenerror", fail);
  document.addEventListener("webkitfullscreenerror", fail);
  return () => {
    document.removeEventListener("fullscreenchange", sync);
    document.removeEventListener("webkitfullscreenchange", sync);
    document.removeEventListener("fullscreenerror", fail);
    document.removeEventListener("webkitfullscreenerror", fail);
  };
}, []);

(0,n.useEffect)(() => {
  if (!displayMenu) return;
  const outside = event => {
    if (!roomNode.current?.querySelector(".room-display-menu")?.contains(event.target)) setDisplayMenu(false);
  };
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("focusin", outside, true);
  return () => {
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("focusin", outside, true);
  };
}, [displayMenu]);

(0,n.useEffect)(() => {
  if (!N && !visualOnly && !displayMenu) return;
  const room = roomNode.current;
  const viewport = window.visualViewport;
  const updateSize = () => {
    if (viewport) {
      room.style.setProperty("--room-visible-top", viewport.offsetTop + "px");
      room.style.setProperty("--room-visible-height", viewport.height + "px");
    }
  };
  const onEscape = event => {
    if (event.key !== "Escape" || event.repeat || event.isComposing || event.defaultPrevented || room.querySelector(".meet-dialog[open]")) return;
    event.preventDefault();
    if (visualOnly) exitVisualOnly();
    else if (displayMenu) closeMenu();
    else if (fullscreenNode() === room) changeNativeScreen();
    else returnToRoom();
  };
  updateSize();
  viewport?.addEventListener("resize", updateSize);
  viewport?.addEventListener("scroll", updateSize);
  window.addEventListener("keydown", onEscape);
  return () => {
    viewport?.removeEventListener("resize", updateSize);
    viewport?.removeEventListener("scroll", updateSize);
    window.removeEventListener("keydown", onEscape);
    room.style.removeProperty("--room-visible-top");
    room.style.removeProperty("--room-visible-height");
  };
}, [N, visualOnly, displayMenu]);
let G=(0,n.useCallback)(e=>{setReadyOutfit(e);try{localStorage.setItem(Y,e)}catch{}},[]);(0,n.useEffect)(()=>{let e=()=>E(typeof Audio==="function"||"speechSynthesis"in window&&window.speechSynthesis.getVoices().some(e=>e.lang.startsWith("ja")));return e(),window.speechSynthesis?.addEventListener("voiceschanged",e),()=>{window.speechSynthesis?.removeEventListener("voiceschanged",e),stopReonaAudio(voiceMedia),window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current)}},[]);let $=(0,n.useCallback)((e,t=d)=>{let a=++z.current;
const now=performance.now(),clock={timing:makeSpeechBeats(e),at:now,started:now,offset:0,speed:1,native:false};
clock.setPlaying = value => {
  if (z.current === a) setMessagePlaying(value);
};
clock.setPlaying(false);
speechClock.current=clock;stopReonaAudio(voiceMedia);
window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current),c(!0);let r=()=>{clock.setPlaying(false);z.current===a&&c(!1)};const captionTimer=()=>{if(B.current)clearTimeout(B.current);B.current=setTimeout(r,Math.min(1e4,Math.max(1600,95*e.length)))};
if(!t){captionTimer();return}
const systemVoice=()=>{
if(z.current!==a)return;
clock.setPlaying(false);
clock.at=clock.started=performance.now();clock.offset=0;clock.native=false;
captionTimer();
if(!window.speechSynthesis){j("音声を再生できませんでした。字幕でお楽しみください。");return}
let n=window.speechSynthesis.getVoices().filter(e=>e.lang.startsWith("ja") && (!personalCaption.current || e.localService));if(!n.length)return void j(personalCaption.current ? "この端末では、思い出を含む返事は字幕で表示します。" : "日本語音声が見つからないため、字幕でお楽しみください。");let i=new SpeechSynthesisUtterance(chekiLines.find(line => line.text === e)?.reading ?? e);i.lang="ja-JP",i.voice=n.find(e=>/Kyoko|O-Ren|Nanami|Haruka|Google 日本語/i.test(e.name))||n[0],i.rate=.94,i.pitch=1.05,i.onboundary=event=>{if(z.current===a)followSpeechBoundary(clock,event)},i.onstart=()=>{
  if(z.current!==a)return;
  clock.setPlaying(true);clock.native=true;clock.started=clock.at=performance.now();clock.offset=0;
  if(B.current)clearTimeout(B.current);
  B.current=setTimeout(r,18e3)
},i.onpause=()=>clock.setPlaying(false),i.onresume=()=>clock.setPlaying(true),i.onend=r,i.onerror=e=>{r(),z.current===a&&"interrupted"!==e.error&&"canceled"!==e.error&&j("音声を再生できませんでした。字幕はそのまま楽しめます。")},j("端末の日本語音声で再生しています。");window.speechSynthesis.speak(i)};
j("");
const clip=recordedReonaLines[e];
if(clip&&typeof Audio==="function"){try{startReonaAudio(voiceMedia,clip,clock,()=>z.current===a,r,systemVoice)}catch{systemVoice()}}
else systemVoice()},[d]),q=(0,n.useCallback)((e,a,r=!1,aloud,quote=null,personal=false)=>{personalCaption.current=personal;setActiveQuote(quote);autoStageSmile.current=r&&e==="stageSmile";if (!a) { H.current.support=null; H.current.listening=false; }
  const linesFor = e === "happyTeeth" ? "happy" : expressionChoiceId(e);
  let s=a||chooseCareLine(H.current,"expression-"+linesFor,expressionReplies[linesFor]);t(e),F(e=>e+1),i(s),$(s,aloud),r&&O(e=>[...e.slice(-15),{role:"assistant",content:s,quote}])},[$]);(0,n.useEffect)(()=>{
  if(autoStageSmile.current && e==="stageSmile" && (!o || C!=="stage")){
    autoStageSmile.current=false;
    t("neutral");
  }
},[e,o,C,D]);
const selectExpression=(0,n.useCallback)(id=>{
  A(false);
  q(id === "stageSmile" && e === "stageSmile" ? "stageSmileClosed" : id);
},[e,q]);
function W(e=L,meetVoice,historyLabel){let t;if(!(e=e.trim().slice(0,600)))return;A(!1);if(meetVoice===undefined&&historyLabel===undefined)k("");historyLabel===false||O(t=>[...t.slice(-14),{role:"user",content:historyLabel??e}]);const live=stageAudienceReply(e,C);const care=supportReply(e,H.current,meetVoice!==undefined)||careReply(e,H.current,live?.emotion==="stageSmile");let a=care||live||extraRoomReply(e,H.current,meetVoice!==undefined)||(t=e.replace(/\s/g,""),/泣いて|泣く顔|涙見せ|うるうる/.test(t)?{emotion:"cry",text:_.cry[0]}:/悲し|つらい|辛い|寂し|さみし|落ち込|泣きたい/.test(t)?{emotion:"neutral",text:"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。"}:/怒って|むくれ|ぷく|からか/.test(t)?{emotion:"angry",text:_.angry[0]}:/可愛|かわい|好き|綺麗|きれい|照れ/.test(t)?{emotion:"shy",text:_.shy[0]}:/手を振|手振|ばいばい|バイバイ|またね|さようなら|じゃあね/.test(t)?{emotion:"wave",text:/手を振|手振/.test(t)?_.wave[0]:_.wave[2]}:/ただいま/.test(t)?{emotion:"wave",text:_.wave[1]}:/こんにちは|おはよう|こんばんは|やっほ/.test(t)?{emotion:"wave",text:_.wave[0]}:/おやすみ|寝る|眠い/.test(t)?{emotion:"neutral",text:"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。"}:/疲れ|つかれ|休憩|ひと休み/.test(t)?{emotion:"neutral",text:"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。"}:/応援|励ま|頑張|がんば|できるかな/.test(t)?{emotion:"happy",text:"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。"}:/歌|うたって|音楽|ミュージック|曲|ライブ/.test(t)?{emotion:"happy",text:"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。"}:/勉強|試験|テスト|宿題/.test(t)?{emotion:"neutral",text:"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。"}:/お茶|紅茶|コーヒー|珈琲|お菓子|おかし|おやつ|飴/.test(t)?{emotion:"happy",text:"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。"}:/笑|楽しい|面白|おもしろ/.test(t)?{emotion:"happy",text:_.happy[0]}:/ありがと|感謝/.test(t)?{emotion:"happy",text:"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。"}:/名前|誰|だれ|玲緒菜|れおな|reona/i.test(t)?{emotion:"neutral",text:"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。"}:{emotion:"neutral",text:H.current.listening?chooseCareLine(H.current,"listen-more",listeningLines):meetVoice!==undefined?chooseCareLine(H.current,"meet-chat",[meetLines.listen,listeningLines[2]]):"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。"});if(!care)H.current.listening=false;q(a.emotion,a.text,!0,meetVoice,a.quote,a.personal);return {text:a.text,quote:a.quote,support:!!H.current.support}}(0,n.useEffect)(()=>{if(H.current.support||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(a);l("");let e=0,t=setInterval(()=>{e++,l(a.slice(0,e)),e>=a.length&&clearInterval(t)},42);return()=>clearInterval(t)},[a,D]),(0,n.useEffect)(()=>{if(!R)return;let e=["wave","shy","happy","stageSmile","angry","happyTeeth","cry","neutral"],t=0;q(e[t++]);let nextAt=performance.now()+5500;
let a=setInterval(()=>{
  if(performance.now()<nextAt)return;
  if(speechClock.current?.media || (d && window.speechSynthesis?.speaking))return;
  q(e[t%e.length]);t++;nextAt=performance.now()+5500
},250);return()=>clearInterval(a)},[R,q]),(0,n.useEffect)(()=>{let e=e=>{if(roomNode.current?.querySelector(".meet-dialog[open]")||roomNode.current?.classList.contains("room-visual-only")||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.matches("input:not([type=radio]),textarea,[contenteditable]"))return;const id=["neutral","shy","happy","angry","wave","cry","stageSmile","happyTeeth"][Number(e.key)-1];if(id)selectExpression(id)};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[selectExpression]),(0,n.useEffect)(()=>{if (!N && !visualOnly && !meetOpen && X.current) {
      const history = X.current.parentElement;
      if (window.matchMedia(mobileChatScreen).matches) history.scrollTop = history.scrollHeight;
      else X.current.scrollIntoView({block:"nearest",behavior:"smooth"});
    }},[U]),(0,n.useEffect)(()=>{let e=document.modelContext;if(!e?.registerTool)return;let t=new AbortController;return Promise.resolve(e.registerTool({name:"set_character_emotion",title:"REONA ROOMの表情を変える",description:"2Dキャラクターの感情、動作、セリフを切り替える。",inputSchema:{type:"object",properties:{emotion:{type:"string",enum:I.map(e=>e.id)}},required:["emotion"],additionalProperties:!1},annotations:{readOnlyHint:!1,untrustedContentHint:!1},execute:async e=>{let t=e?.emotion;if(!I.some(e=>e.id===t))throw Error("Unknown emotion");return A(!1),q(t),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),{emotion:t,mode:"expression_demo"}}},{signal:t.signal})).catch(()=>{}),()=>t.abort()},[q]);const stopRoomSpeech = (0,n.useCallback)(() => {
  setMessagePlaying(false);
  z.current++;
  stopReonaAudio(voiceMedia);
  window.speechSynthesis?.cancel();
  clearTimeout(B.current);
  B.current = null;
  c(false);
}, []);
function finishPersonalConversation() {
  stopRoomSpeech();
  speechClock.current=null;
  personalCaption.current=false;
  autoStageSmile.current=false;
  H.current={};
  A(false);
  setActiveQuote(null);
  setEntryStarted(false);
  O([]);
  k("");
  j("");
  t("neutral");
  i(ee);
  l(ee);
  F(prior => prior + 1);
  requestAnimationFrame(() => {
    const room = roomNode.current;
    if (!room) return;
    if (room.classList.contains("room-focus")) {
      room.querySelector(".stage-expand")?.focus({preventScroll:true});
    } else {
      room.scrollIntoView({block:"start", behavior:"instant"});
      room.querySelector(".conversation-start")?.focus({preventScroll:true});
    }
  });
}
function changeMeetOpen(open) {
  setMeetOpen(open);
  if (open) {
    if (!N) roomNode.current?.querySelector(".stage")?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    A(false);
    setDisplayMenu(false);
    stopRoomSpeech();
    j("");
  }
}
function startMeet(aloud) {
  q("wave", meetLines.welcome, false, aloud);
  return meetLines.welcome;
}
function renderMeet() {
  return (0,r.jsx)(ReonaMeetSession, {
    idolName:"れおな", disabled:readyOutfit!==C, onStart:startMeet, onMessage:W, onFinish:stopRoomSpeech,
    onMicStart:stopRoomSpeech, onActiveChange:changeMeetOpen, voiceNote:y
  });
}

const changeVoice=e=>{h(e),j(""),e?$(a,!0):stopRoomSpeech()};
(0,n.useEffect)(() => {
      if (!N && !visualOnly && !meetOpen) return mountMobileChat(roomNode.current);
    }, [N, visualOnly, meetOpen]);
    const [entryStarted,setEntryStarted]=(0,n.useState)(false);
    const conversationActive = entryStarted || U.length > 0 || L.length > 0;
    function startPersonalConversation() {
      roomNode.current?.querySelector(".conversation-section .chat-form input")?.focus();
    }
    const [memoryOpen,setMemoryOpen]=(0,n.useState)(false);
const memoryNode=(0,n.useRef)(null);
(0,n.useEffect)(()=>{
  if(!memoryOpen)return;
  const close=event=>{memoryNode.current?.contains(event.target)||setMemoryOpen(false);};
  document.addEventListener("pointerdown",close);
  return()=>document.removeEventListener("pointerdown",close);
},[memoryOpen]);
(0,n.useEffect)(()=>{N||setMemoryOpen(false);},[N]);
function renderFocusMemories(){
  const choose=(text,label)=>{setMemoryOpen(false);W(text,undefined,label);};
  return (0,r.jsxs)("div",{className:"focus-memories",ref:memoryNode,onKeyDown:event=>{if(event.key==="Escape"&&memoryOpen){event.stopPropagation();setMemoryOpen(false);memoryNode.current?.querySelector(".focus-memory-toggle")?.focus();}},children:[(0,r.jsxs)("button",{type:"button",className:"focus-memory-toggle","aria-label":"特典会でもらった言葉",title:"特典会でもらった言葉","aria-expanded":memoryOpen,"aria-controls":"focus-memory-list",onClick:()=>{setMemoryOpen(open=>!open);setRailOpen(false);},children:[(0,r.jsx)("i",{className:"memory-icon video","aria-hidden":true}),(0,r.jsx)("span",{children:"もらった言葉"})]}),memoryOpen&&(0,r.jsxs)("div",{id:"focus-memory-list",className:"focus-memory-list",role:"group","aria-label":"特典会でもらった言葉",children:[[["video","動画メッセージ"],["cheki","チェキメッセージ"]].map(([icon,label])=>(0,r.jsxs)("button",{type:"button",onClick:()=>choose(label,false),children:[(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon)),(0,r.jsxs)("label",{className:"cheki-picker",children:[(0,r.jsx)("span",{children:"チェキを日付で選ぶ"}),(0,r.jsxs)("select",{"aria-label":"チェキを日付で選ぶ",value:"",onChange:event=>{const choice=event.currentTarget.selectedOptions[0];choice.value&&choose("チェキ "+choice.value,"チェキ · "+choice.label);},children:[(0,r.jsx)("option",{value:"",children:"選んでください"}),...chekiByDate.map(card=>(0,r.jsx)("option",{value:card.source,children:card.dateLabel+"　"+card.scene},card.source))]})]})]})]});
}
const renderChatForm=expanded=>(0,r.jsxs)("form",{className:expanded?"chat-form focus-chat-form":"chat-form",onFocus:expanded?()=>{setTyping(!0),setRailOpen(!1)}:undefined,onBlur:expanded?event=>{event.currentTarget.contains(event.relatedTarget)||setTyping(!1)}:undefined,onSubmit:e=>{e.preventDefault(),W();expanded&&matchMedia("(pointer: coarse)").matches&&e.currentTarget.querySelector("input")?.blur()},children:[(0,r.jsx)("input",{value:L,onFocus:()=>setEntryStarted(true),onChange:e=>k(e.target.value),maxLength:600,placeholder:"「こんにちは」「応援して」など…","aria-label":"キャラクターへのメッセージ"}),(0,r.jsx)(T,{type:"submit",size:"icon",className:"send-button","aria-label":"メッセージを送る",onMouseDown:expanded?event=>event.preventDefault():undefined,disabled:!L.trim(),children:(0,r.jsx)(v.A,{size:19})})]});let et=I.find(t=>t.id===expressionChoiceId(e));return(0,r.jsxs)("main",{ref:roomNode,className:"room "+(N||visualOnly?"room-focus":"")+(N&&typing?" room-typing":"")+(visualOnly?" room-visual-only":"")+(meetOpen?" room-meeting":""),children:[(0,r.jsxs)("header",{className:"room-header",children:[(0,r.jsxs)("div",{className:"wordmark",children:[(0,r.jsxs)("span",{className:"logo-mark","aria-hidden":"true",children:["R",(0,r.jsx)("span",{children:"✦"})]}),(0,r.jsxs)("span",{children:["REONA ",(0,r.jsx)("b",{children:"ROOM"})]})]}),(0,r.jsxs)("div",{className:"room-audio",children:[(0,r.jsxs)("div",{className:"voice-row",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)(b.A,{size:17}),(0,r.jsx)("label",{htmlFor:"voice-toggle",children:"キャラクター音声"}),(0,r.jsx)("small",{children:"合成音声"})]}),(0,r.jsx)(S,{id:"voice-toggle",checked:d,disabled:!u,onCheckedChange:changeVoice})]}),y&&(0,r.jsx)("p",{className:"voice-note",role:"status",children:y})]})]}),(0,r.jsxs)("div",{className:"room-layout",children:[(0,r.jsxs)("section",{className:"stage","data-full-body":fullBody||undefined,"data-lighting":roomScene==="tower-records"?towerLight:undefined,"data-room-scene":roomScene==="default"?undefined:roomScene,"aria-label":"れおなをイメージした2Dファンアート",children:[(0,r.jsx)("div",{className:"ambient-orbit orbit-one","aria-hidden":"true"}),(0,r.jsx)("div",{className:"ambient-orbit orbit-two","aria-hidden":"true"}),(0,r.jsxs)("div",{className:"stage-top",children:[(0,r.jsxs)("fieldset",{className:"outfit-switch",children:[(0,r.jsx)("legend",{className:"sr-only",children:"れおなの衣装"}),(0,r.jsx)("select",{"aria-label":"れおなの衣装",value:C??"uniform",onChange:event=>P(event.target.value),children:Object.keys(V).map(key=>(0,r.jsx)("option",{value:key,children:V[key].label},key))}),Object.keys(V).map(e=>(0,r.jsxs)("label",{children:[(0,r.jsx)("input",{type:"radio",name:"reona-outfit",value:e,checked:(C??"uniform")===e,onChange:()=>P(e)}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:`fabric-${e}`,"aria-hidden":"true"}),V[e].label]})]},e))]}),C&&(0,r.jsxs)("div",{className:"room-display-menu",children:[
          (0,r.jsx)("button",{type:"button",className:"room-display-trigger","aria-expanded":displayMenu,
            "aria-controls":"room-display-options",onClick:()=>setDisplayMenu(open=>!open),children:"背景選択"}),
          displayMenu&&(0,r.jsxs)("div",{className:"room-display-popup",id:"room-display-options",children:[
(0,r.jsxs)("label",{children:[
  (0,r.jsx)("input",{type:"checkbox",checked:fullBody,onChange:event=>{
    setFullBody(event.target.checked);closeMenu();
  }}),"全身を表示"]}),
(0,r.jsxs)("fieldset", {className:"room-scene-picker", children:[
  (0,r.jsx)("legend", {children:"背景"}),
  (0,r.jsx)("div", {className:"room-scene-grid", children:
    roomBackgroundOptions.map(([id,label]) => (0,r.jsxs)("label", {className:"room-scene-option", children:[
      (0,r.jsx)("input", {type:"radio", name:"room-background", value:id, checked:roomScene===id,
        onChange:() => chooseRoomScene(id)}),
      (0,r.jsx)("span", {className:"room-scene-swatch", "data-sample":id,"data-lighting":id==="tower-records"?towerLight:undefined, "aria-hidden":true}),
      (0,r.jsx)("span", {className:"room-scene-label", children:label})
    ]}, id))
  })
]})
,
            roomScene === "tower-records" && (0,r.jsxs)("fieldset", {
      className: "tower-lighting",
      children: [
        (0,r.jsx)("legend", {children: "タワレコの照明"}),
        ...[["blue", "青照明"], ["warm", "暖色照明"]].map(([id, label]) =>
          (0,r.jsxs)("label", {children: [
            (0,r.jsx)("input", {type: "radio", name: "tower-light", value: id,
              checked: towerLight === id, onChange: () => setTowerLight(id)}),
            label
          ]}, id))
      ]
    }),
    (0,r.jsxs)("label",{children:[(0,r.jsx)("input",{type:"checkbox",checked:railVisible,
              onChange:event=>setRailVisible(event.target.checked)}),"拡大時の表情ボタンを表示"]}),
            (0,r.jsx)("button",{type:"button",onClick:enterVisualOnly,"aria-describedby":"room-visual-hint",
              children:"キャラクターのみ表示"}),
            (0,r.jsx)("small",{id:"room-visual-hint",children:"画面をタップするか、Esc で戻れます。"})
          ]})
        ]}),N&&(0,r.jsxs)("button",{
  type:"button",className:"stage-screen stage-voice",disabled:!u,"aria-pressed":d,
  "aria-label":d?"音声をオフにする":"音声をオンにする",
  title:d?"音声をオフにする":"音声をオンにする",onClick:()=>changeVoice(!d),children:[
    (0,r.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:[
        (0,r.jsx)("path",{d:"M11 5 6 9H3v6h3l5 4z"}),
        (0,r.jsx)("path",{d:d?"M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14":"m16 9 5 6m0-6-5 6"})
      ]}),
    (0,r.jsx)("span",{className:"voice-label",children:d?"音声オン":"音声オフ"})
  ]}),N&&(0,r.jsxs)("button",{
          type:"button",className:"stage-screen","aria-pressed":nativeScreen,
          "aria-label":nativeScreen?"全画面表示を終了":"全画面表示にする",
          onClick:()=>changeNativeScreen(),children:[
            nativeScreen?(0,r.jsx)(m.A,{"aria-hidden":true}):(0,r.jsx)(g.A,{"aria-hidden":true}),
            (0,r.jsx)("span",{className:"screen-label",children:nativeScreen?"全画面を終了":"全画面"})
          ]
        }),N&&screenMessage&&(0,r.jsx)("span",{className:"screen-status",role:"status",children:screenMessage}),(0,r.jsx)(T,{variant:"ghost",size:"icon",className:"stage-expand","aria-label":N?"通常表示に戻す":"キャラクターを大きく表示",onClick:()=>{if(N)changeNativeScreen(true);else M(true)},children:N?(0,r.jsx)(m.A,{}):(0,r.jsx)(g.A,{})})]}),(0,r.jsxs)("div",{className:"stage-caption","aria-hidden":"true",children:[(0,r.jsx)("span",{children:"Reona"}),(0,r.jsx)("span",{children:"A LITTLE MOMENT"})]}),(0,r.jsx)(K,{outfit:C,emotion:e,speaking:o,reactionId:D,photoLean:activeQuote?.lean??0,fullBody,speechClock,onReady:G,onTouch:()=>{A(!1),q("shy")}}),(0,r.jsxs)("div",{className:"dialogue-bubble "+(o?"is-speaking":""),"aria-live":"polite",children:[(0,r.jsxs)("div",{className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"れおな"}),H.current.support&&(0,r.jsx)("a",{href:"https://www.mhlw.go.jp/mamorouyokokoro/",target:"_blank",rel:"noopener noreferrer",children:"相談先を探す（厚生労働省）"}),activeQuote&&(0,r.jsx)("small",{className:"quote-source",children:quoteCaption(activeQuote)}),messagePlaying&&(0,r.jsxs)("span",{className:"waveform","aria-hidden":"true",children:[(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{})]})]}),(0,r.jsx)("p",{"aria-label":a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[s,(0,r.jsx)("span",{className:o?"text-caret":"text-caret hidden-caret"})]})}),!N&&!visualOnly&&!meetOpen&&!conversationActive&&(0,r.jsx)("button",{type:"button",className:"conversation-start",onClick:startPersonalConversation,children:"れおなに話しかける"})]}),(0,r.jsxs)("div",{className:"stage-bottom",children:[(0,r.jsx)("span",{children:"キャラクターをタッチしてみて"}),(0,r.jsx)("span",{className:"emotion-tag",children:et.label})]})]}),(0,r.jsxs)("aside",{className:"control-panel",children:[(0,r.jsxs)("section",{className:"conversation-section","aria-labelledby":"conversation-heading","data-starters-open":entryStarted&&!U.length&&!L?"true":undefined,children:[(0,r.jsxs)("div",{className:"conversation-heading",children:[(0,r.jsx)("h1",{id:"conversation-heading",children:"ひとこと会話"}),conversationActive&&(0,r.jsx)("button",{type:"button",className:"conversation-finish",onClick:finishPersonalConversation,children:"会話を終える"})]}),H.current.momentText&&(0,r.jsx)("p",{className:"conversation-memory-note",children:"思い出と履歴は「会話を終える」で消えます。"}),(0,r.jsx)("div",{className:"suggestions",children:["思い出をひとつ話したい","会えなくてさみしい","今日はちょっと聞いて"].map(choice=>(0,r.jsx)("button",{type:"button",onClick:()=>W(choice),children:choice},choice))}),U.length>0&&(0,r.jsxs)("div",{className:"chat-history","aria-label":"会話履歴",children:[U.map((e,t)=>(0,r.jsxs)("div",{className:"chat-message "+e.role,children:[(0,r.jsx)("small",{children:"user"===e.role?"あなた":e.quote?quoteCaption(e.quote):"れおな · 創作"}),(0,r.jsx)("p",{children:e.content})]},t)),(0,r.jsx)("div",{ref:X})]}),!N&&renderChatForm(false),(0,r.jsxs)("details",{className:"chat-more",children:[(0,r.jsx)("summary",{children:"気分に合わせて、ひとこと"}),(0,r.jsx)("div",{className:"suggestions",children:["話を聞いて","ちょっと不安","手を振って","お腹すいた","チェキ撮ろう"].map(choice=>(0,r.jsx)("button",{type:"button",onClick:()=>W(choice),children:choice},choice))}),(0,r.jsx)("div",{className:"quote-buttons",children:J.map((e,t)=>{let a=Z[t];return(0,r.jsxs)("button",{onClick:()=>{A(!1);
const topic = e.id === "encourage" ? "cheer" : e.id === "tea" ? "rest" : null;
const line = topic && careTopics.find(item=>item.id===topic);
q(e.emotion,line ? chooseCareLine(H.current,"button-"+topic,[e.text,...line.lines]) : e.text)},children:[(0,r.jsx)(a,{size:14}),e.title]},e.id)})})]})]}),(0,r.jsxs)("section",{className:"memory-section","aria-labelledby":"memory-heading",children:[(0,r.jsx)("h2",{id:"memory-heading",children:"特典会でもらった言葉"}),(0,r.jsx)("p",{className:"memory-guide",children:"動画かチェキを選ぶと、メッセージが表示されます。音声がオンのときは、れおなが読み上げます。"}),(0,r.jsx)("div",{className:"memory-choices",children:[["video","動画メッセージ"],["cheki","チェキメッセージ"]].map(([icon,label])=>(0,r.jsxs)("button",{type:"button",onClick:()=>W(label,undefined,false),children:[(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon))}),activeQuote&&(0,r.jsxs)("div",{className:"memory-reading",children:[(0,r.jsx)("small",{children:quoteCaption(activeQuote)}),(0,r.jsx)("p",{children:activeQuote.text}),activeQuote.kind==="cheki"&&(0,r.jsxs)("label",{className:"cheki-picker",children:[(0,r.jsx)("span",{children:"チェキを選ぶ"}),(0,r.jsx)("select",{"aria-label":"チェキを選ぶ",value:activeQuote.source,onChange:event=>{const choice=event.currentTarget.selectedOptions[0];W("チェキ "+choice.value,undefined,"チェキ · "+choice.label)},children:chekiByDate.map(card=>(0,r.jsx)("option",{value:card.source,children:card.dateLabel+"　"+card.scene},card.source))})]})]})]}),(0,r.jsxs)("details",{className:"emotion-section",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("h2",{id:"emotion-heading",children:"表情を選択"})}),(0,r.jsx)("div",{className:"emotion-grid",children:I.map((t,a)=>{let n=Q[a];return(0,r.jsxs)(T,{variant:"ghost",className:"emotion-button "+(t.id==="stageSmile"?"stage-smile-button ":"")+(et===t?"selected":""),"aria-pressed":et===t,title:t.id==="stageSmile"?"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,onClick:()=>selectExpression(t.id),children:[(0,r.jsx)(n,{size:22}),(0,r.jsx)("span",{children:t.label}),(0,r.jsx)("small",{children:t.id==="stageSmile"&&et===t?stageEyeHint(e):t.english})]},t.id)})}),(0,r.jsxs)(T,{variant:"outline",className:"auto-button","aria-pressed":R,onClick:()=>A(e=>!e),children:[R?(0,r.jsx)(x.A,{size:16}):(0,r.jsx)(f.A,{size:16}),R?"おまかせ再生を止める":"すべての表情をみる"]})]}),(0,r.jsx)("ul",{className:"connection-note",children:["「動画メッセージ」は制作者が特典会で受け取った動画の書き起こしです。","「チェキメッセージ」はチェキに書かれた言葉を読みやすく整えたものです。","ひとこと会話や表情のセリフは、SNSや特典会での言葉を参考に創作したものです。","読み上げには本人の声をベースに作った合成音声を使用しています。"].map(note=>(0,r.jsx)("li",{children:note},note))})]})]}),N&&railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-expressions",ref:railNode,children:[(0,r.jsx)("button",{type:"button",className:"focus-expression-toggle","aria-expanded":railOpen,"aria-controls":"focus-expression-list",onClick:()=>{setRailOpen(open=>!open);setMemoryOpen(false);},children:"表情 · "+(et?.label??"いつもの")}),railOpen&&(0,r.jsx)("div",{id:"focus-expression-list",className:"focus-controls",role:"group","aria-label":"表情の選択",children:I.map(t=>(0,r.jsx)("button",{type:"button","aria-pressed":et===t,title:t.id==="stageSmile"?"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,onClick:()=>{selectExpression(t.id);setRailOpen(false)},children:t.label},t.id))})]}),N&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-interactions",children:[renderFocusMemories(),renderChatForm(true),conversationActive&&!meetOpen&&(0,r.jsx)("button",{type:"button",className:"conversation-finish","aria-label":"会話を終える",title:"会話を終える",onClick:finishPersonalConversation,children:"終了"})]}),visualOnly&&(0,r.jsx)("button",{type:"button",className:"room-visual-return","aria-label":"キャラクターのみの表示を終了",onClick:exitVisualOnly})]})}}},e=>{e.O(0,[718,441,794,358],()=>e(e.s=1613)),_N_E=e.O()}]);