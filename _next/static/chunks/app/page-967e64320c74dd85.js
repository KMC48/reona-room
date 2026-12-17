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
function createShyPortrait(portrait,mouthTile,look){
  const region=D(L.width,L.height),ctx=region.context;
  ctx.drawImage(portrait,L.x,L.y,L.width,L.height,0,0,L.width,L.height);
  const painted=ctx.getImageData(0,0,L.width,L.height),original=painted.data.slice();
  for(const curve of shyEyeBounds){
    const left=curve[0][0],right=curve[curve.length-1][0];
    for(let x=left+1;x<right;x++){
      const u=(x-left)/(right-left), [upper,lower]=shyLidEdges(curve,x);
      const offset=7.1*look*H(.015,.22,u)*(1-H(.78,.99,u));
      const [sourceTop,sourceBottom]=shyLidEdges(curve,x+offset);
      for(let y=Math.ceil(upper);y<lower;y++){
        const blend=H(0,2.35,y-upper)*H(0,2.2,lower-y);
        const sx=x+offset;
        // Translate both iris discs rigidly. Close to the lid, sample the last
        // interior row; stretching the iris to fit would make the far eye lean.
        const sy=X(y+1.5*look,sourceTop+1.65,Math.max(sourceTop+1.65,sourceBottom-1.6));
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

// Per-frame hints from the local audio alignment. Native reading keeps the
// existing text/volume timing when there is no recording or playback stalls.
const vowelsForSpeech = {
  a: [1.06, 0], i: [.71, 2], u: [.69, -3],
  e: [.90, 1.5], o: [.96, -2], n: [.28, 0], "-": [1, 0]
};

function articulation(clock) {
  const track = clock?.vowels, player = clock?.media;
  if (!track || !player || player.paused || player.ended || player.readyState < 2) return vowelsForSpeech["-"];
  const frame = player.currentTime / .04;
  const start = Math.floor(frame);
  const from = vowelsForSpeech[track[start]] || vowelsForSpeech["-"];
  const to = vowelsForSpeech[track[start + 1]] || vowelsForSpeech["-"];
  const f = frame - start;
  return [from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f];
}

// Keep the border of each painted mouth patch fixed and preserve teeth,
// shadows and lip outlines. The original tiles are shared and never modified.
const mouthWidths = new WeakMap();
function articulateMouth(frame, step) {
  if (!step) return frame;
  let variants = mouthWidths.get(frame.tile);
  if (!variants) { variants = new Map(); mouthWidths.set(frame.tile, variants); }
  if (variants.has(step)) return variants.get(step);
  const {width, height} = frame.tile;
  const result = D(width, height);
  const ctx = result.context;
  ctx.drawImage(frame.tile, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height);
  const src = pixels.data.slice();
  const mid = 535 - L.x - frame.x;
  const size = width / 2;
  for (let x = 2; x < width - 2; x++) {
    const edge = 1 - H(.61, .97, Math.abs(x - mid) / size);
    const dx = (mid - x) * .026 * step * edge;
    if (!dx) continue;
    for (let y = 1; y < height - 1; y++) {
      const sx = x + dx * (1 - H(.45, .94, Math.abs(2 * y / height - 1)));
      const i = Math.floor(sx), off = 4 * (y * width + i);
      for (let c = 0; c < 4; c++) {
        pixels.data[4 * (y * width + x) + c] = src[off + c] + (src[off + c + 4] - src[off + c]) * (sx - i);
      }
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const variant = {...frame, tile:result.canvas};
  variants.set(step, variant);
  return variant;
}

function reactionLook(t) {
  return Math.round(5 * H(.03, .36, t) * (1 - H(.90, 1.59, t)));
}

// Short responses resolve back to the pointer pose. With long speech the
// head follows the phrase envelope instead of bobbing with each syllable.
function phraseGesture(pose, emotion, t, energy) {
  pose.lift = 0;
  if (pose.reduced) return;
  const beat = (start, apex, end) => H(start, apex, t) * (1 - H(apex, end, t));
  const down = beat(.04, .34, .84), answer = beat(.46, .7, 1.18);
  pose.nod += 1.9 * energy;
  if (emotion === "shy") {
    const glance = beat(0, .51, 1.67);
    pose.turn -= 5.2 * glance;
    pose.headRoll -= .022 * glance;
    pose.nod += 5 * glance - 1.6 * beat(1.18, 1.53, 1.92);
    pose.hair += 2 * beat(.29, .71, 1.90);
  } else if (emotion === "stageSmile" || emotion === "stageSmileClosed") {
    pose.lift = 6.5 * down + 4.5 * answer;
    pose.nod -= 3 * down + 1.4 * answer;
    pose.headRoll += .012 * beat(.02, .48, 1.12);
  } else if (emotion === "wave") {
    pose.headRoll += .021 * beat(.08, .42, 1.3);
    pose.angles[1] *= 1 + .22 * beat(.04, .54, 1.42);
  } else if (emotion === "cry") {
    pose.nod += 4 * beat(.03, .76, 1.85);
    pose.breath *= .72;
  } else if (emotion === "happy" || emotion === "happyTeeth") {
    pose.nod += 3.5 * down + 2 * answer;
    pose.headRoll += .018 * beat(.1, .48, 1.2);
  } else if (emotion === "angry") {
    pose.turn += 4.8 * down - 2 * answer;
    pose.headRoll -= .017 * down;
  } else {
    pose.nod += 3.8 * down;
  }
}

function sleeveLift(x, y) {
  const side = Math.abs(x - 527);
  return H(84, 186, side) * (1 - H(278, 392, side)) * H(275, 402, y) * (1 - H(565, 866, y));
}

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
  const drawer = stage.querySelector(".room-display-popup");
  function measure() {
    const bounds = stage.getBoundingClientRect();
    const originY = bounds.top + stage.clientTop;
    const controls = toolbar.getBoundingClientRect();
    const reply = bubble.getBoundingClientRect();
    const roomWidth = stage.clientWidth, roomHeight = stage.clientHeight;
    const start = controls.height ? Math.max(0, controls.bottom - originY) : 0;
    const replyX = reply.left - bounds.left - stage.clientLeft;
    const besideReply = reply.width && replyX > roomWidth * .30 && reply.top - originY < roomHeight * .5;
    let bottom = reply.height && !besideReply ? Math.max(0, roomHeight - (reply.top - originY)) : 0;
    if (drawer) {
      const menu = drawer.getBoundingClientRect();
      const center = bounds.left + roomWidth / 2;
      if (menu.left < center && menu.right > center && Math.abs(menu.left + menu.width/2 - center) < 20) {
        bottom = Math.max(0, roomHeight - (menu.top - originY));
      }
    }
    stage.style.setProperty("--body-top", start + "px");
    stage.style.setProperty("--body-bottom", bottom + "px");
    stage.style.setProperty("--body-width", (besideReply ? replyX : roomWidth) + "px");
  }
  measure();
  const observer = new ResizeObserver(measure);
  for (const el of [stage, toolbar, bubble]) observer.observe(el);
  if (drawer) observer.observe(drawer);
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
let u=0;for(let e=0;e<=82;e++)for(let t=0;t<=64;t++){let a=t/64,sourceY=e<=80?1536*e/80:e===81?1550:portraitHeight,r=sourceY/portraitHeight,[s,l]=function(e,t,a){if(a.reduced)return[e,t];let r=1-H(1080,1550,t),n=1-H(505,990,t);let i=e-530,s=t-610,l=(1-H(25,88,Math.min(Math.abs(e-347),Math.abs(e-723))))*(a.hairStyle==="short" ? .5*H(330,475,t)*(1-H(490,555,t)) : a.hairStyle==="twintails" ? 1.45*H(310,890,t)*(1-H(995,1100,t)) : H(505,930,t)*(1-H(1010,1135,t)));
if(a.arm){
  const shoulder=H(635,738,e)*H(465,572,t);
  n*=1-Math.max(H(754,830,e)*H(385,455,t),shoulder);
  l*=1-shoulder*H(714,768,e);
}return[e-(t-1190)*a.bodyRoll*r+(-s*a.headRoll+a.turn)*n+l*a.hair,t+(e-520)*a.bodyRoll*r+(i*a.headRoll+a.nod)*n-a.breath*r-(a.lift?sleeveLift(e,t)*a.lift:0)]}(1024*a,sourceY,i);m[u++]=(n.x+s*n.scale)/n.width*2-1,m[u++]=1-(n.y+l*n.scale)/n.height*2,m[u++]=a,m[u++]=r}return r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferSubData(r.ARRAY_BUFFER,0,m),r.drawElements(r.TRIANGLES,g.length,r.UNSIGNED_SHORT,0),e},dispose:c}}catch(e){return c(),console.warn("Portrait mesh unavailable; using the Canvas renderer.",e),null}}const outfitRig=Object.fromEntries(Object.entries({"uniform":{"base":"uniform"},"stage":{"base":"stage"},"stage2":{"base":"stage","wrist":[881,695],"edge":[[513,799],[527,811],[540,814],[563,819],[575,820],[587,823],[599,824],[623,825],[635,828],[647,832],[659,837],[671,843],[683,850],[695,851],[707,850],[719,849],[731,846],[747,842]],"registration":[0,0]},"stage3":{"base":"stage","wrist":[880,695],"edge":[[513,799],[527,810],[540,813],[563,819],[575,820],[587,823],[600,824],[630,825],[645,829],[650,831],[660,834],[675,842],[685,848],[695,850],[710,848],[725,845],[747,839]],"registration":[0,0]},"stage4":{"base":"stage","wrist":[878,695],"edge":[[513,799],[527,811],[536,813],[552,817],[568,819],[584,819],[600,820],[616,820],[632,824],[648,830],[664,838],[680,846],[696,845],[712,843],[728,841],[747,837]],"registration":[0,0]},"sailor":{"base":"uniform","edge":[[562,799],[579,812],[592,818],[600,819.5],[610,820.5],[620,820.7],[632,822.8],[642,825],[653,828.6],[662,833],[674,838],[688,844],[700,848],[716,848],[729,860],[747,879]],"registration":[1.12,16.9]},"maid":{"base":"uniform","wrist":[882,703],"edge":[[518,804],[529,808],[539,812],[551,814],[562,816],[575,817],[589,821],[600,822],[620,822],[630,823],[640,825],[650,829],[660,834],[670,837],[680,843],[690,846],[700,847],[710,846],[720,845],[730,843],[747,840]],"ruffleTransform":[0.8,0,-0.26,1.075,38.66,-28.575]},"tshirt":{"base":"uniform","wrist":[881,694],"edge":[[512,799],[520,805],[544,812],[565,815],[600,821],[620,822],[644,828],[664,838],[688,847],[709,845],[732,840],[747,838]],"registration":[0,0]}}).map(([key,{base,...overrides}])=>[key,Object.keys(overrides).length?{...F[base],...overrides}:F[base]]));let V={"uniform":{"label":"ブレザー","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/uniform.webp?v=4c62cfb370","wave":"/reona-room/wardrobe/short/uniform-wave.webp?v=709acb8ff1","shy":"/reona-room/wardrobe/short/uniform-shy.webp?v=acd3c860e2","stageSmile":"/reona-room/wardrobe/short/uniform-stage-smile.webp?v=f9845b2eeb"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/uniform.webp?v=d48d2da91d","wave":"/reona-room/wardrobe/twintails/uniform-wave.webp?v=d1b2816800","shy":"/reona-room/wardrobe/twintails/uniform-shy.webp?v=a2e709745c","stageSmile":"/reona-room/wardrobe/twintails/uniform-stage-smile.webp?v=ae5899e50a"}},"portrait":"/reona-room/wardrobe/uniform.webp?v=6eb46dd093","wave":"/reona-room/wardrobe/uniform-wave.webp?v=db527665cf","shy":"/reona-room/wardrobe/uniform-shy.webp?v=c09da0ce11","stageSmile":"/reona-room/wardrobe/uniform-stage-smile.webp?v=d0f8a52d32"},"stage":{"label":"ステージ衣装","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/stage.webp?v=5e67939648","wave":"/reona-room/wardrobe/short/stage-wave.webp?v=40c90ce7dc","shy":"/reona-room/wardrobe/short/stage-shy.webp?v=6600e7d478","stageSmile":"/reona-room/wardrobe/short/stage-stage-smile.webp?v=eb89925319"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/stage.webp?v=1e82908eca","wave":"/reona-room/wardrobe/twintails/stage-wave.webp?v=fd457d9640","shy":"/reona-room/wardrobe/twintails/stage-shy.webp?v=a72a32df62","stageSmile":"/reona-room/wardrobe/twintails/stage-stage-smile.webp?v=7f7fe8c084"}},"stage":true,"portrait":"/reona-room/wardrobe/stage.webp?v=7196ed27d1","wave":"/reona-room/wardrobe/stage-wave.webp?v=5fb5b29a6e","shy":"/reona-room/wardrobe/stage-shy.webp?v=f9687ad9e2","stageSmile":"/reona-room/wardrobe/stage-stage-smile.webp?v=05cfc0b8f6"},"stage2":{"label":"ステージ衣装②","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/stage2.webp?v=3d801bb815","wave":"/reona-room/wardrobe/short/stage2-wave.webp?v=ac2180017c","shy":"/reona-room/wardrobe/short/stage2-shy.webp?v=1c47a52f9b","stageSmile":"/reona-room/wardrobe/short/stage2-stage-smile.webp?v=8718211578"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/stage2.webp?v=babd3fd097","wave":"/reona-room/wardrobe/twintails/stage2-wave.webp?v=d6028f1795","shy":"/reona-room/wardrobe/twintails/stage2-shy.webp?v=20923c8845","stageSmile":"/reona-room/wardrobe/twintails/stage2-stage-smile.webp?v=1858c551fd"}},"stage":true,"portrait":"/reona-room/wardrobe/stage2.webp?v=c261b4dd2c","wave":"/reona-room/wardrobe/stage2-wave.webp?v=4513a9d903","shy":"/reona-room/wardrobe/stage2-shy.webp?v=b6c06c987f","stageSmile":"/reona-room/wardrobe/stage2-stage-smile.webp?v=ed134bfabb"},"stage3":{"label":"ステージ衣装③","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/stage3.webp?v=fa4b37df25","wave":"/reona-room/wardrobe/short/stage3-wave.webp?v=b441dec22e","shy":"/reona-room/wardrobe/short/stage3-shy.webp?v=7f93cbc990","stageSmile":"/reona-room/wardrobe/short/stage3-stage-smile.webp?v=eca0542237"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/stage3.webp?v=396238f9e1","wave":"/reona-room/wardrobe/twintails/stage3-wave.webp?v=2633dafe12","shy":"/reona-room/wardrobe/twintails/stage3-shy.webp?v=8cf833fe17","stageSmile":"/reona-room/wardrobe/twintails/stage3-stage-smile.webp?v=8ff30934c3"}},"stage":true,"portrait":"/reona-room/wardrobe/stage3.webp?v=73b385fd45","wave":"/reona-room/wardrobe/stage3-wave.webp?v=9ac331b2dc","shy":"/reona-room/wardrobe/stage3-shy.webp?v=54613a6250","stageSmile":"/reona-room/wardrobe/stage3-stage-smile.webp?v=43ac09c6cb"},"stage4":{"label":"ステージ衣装④","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/stage4.webp?v=93ba7ea47c","wave":"/reona-room/wardrobe/short/stage4-wave.webp?v=3aed9d3b13","shy":"/reona-room/wardrobe/short/stage4-shy.webp?v=bd46295715","stageSmile":"/reona-room/wardrobe/short/stage4-stage-smile.webp?v=9b3bfab600"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/stage4.webp?v=60bd9f5bfc","wave":"/reona-room/wardrobe/twintails/stage4-wave.webp?v=c162ace693","shy":"/reona-room/wardrobe/twintails/stage4-shy.webp?v=2a8a72e10f","stageSmile":"/reona-room/wardrobe/twintails/stage4-stage-smile.webp?v=440b633337"}},"stage":true,"portrait":"/reona-room/wardrobe/stage4.webp?v=b6122ce456","wave":"/reona-room/wardrobe/stage4-wave.webp?v=6e842b309c","shy":"/reona-room/wardrobe/stage4-shy.webp?v=75ff86124a","stageSmile":"/reona-room/wardrobe/stage4-stage-smile.webp?v=2f16a7f5ee"},"sailor":{"label":"セーラー服","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/sailor.webp?v=8927e8ee2c","wave":"/reona-room/wardrobe/short/sailor-wave.webp?v=0eb3fcc827","shy":"/reona-room/wardrobe/short/sailor-shy.webp?v=f71d508cf8","stageSmile":"/reona-room/wardrobe/short/sailor-stage-smile.webp?v=c99a090f12"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/sailor.webp?v=c9bd8f6a0a","wave":"/reona-room/wardrobe/twintails/sailor-wave.webp?v=b7243e6b3c","shy":"/reona-room/wardrobe/twintails/sailor-shy.webp?v=c3fa7ff542","stageSmile":"/reona-room/wardrobe/twintails/sailor-stage-smile.webp?v=df1900b999"}},"portrait":"/reona-room/wardrobe/sailor.webp?v=5f50501c7c","wave":"/reona-room/wardrobe/sailor-wave.webp?v=13329d71c5","shy":"/reona-room/wardrobe/sailor-shy.webp?v=eb716da29d","stageSmile":"/reona-room/wardrobe/sailor-stage-smile.webp?v=8997246a52"},"maid":{"label":"メイド服","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/maid.webp?v=effc23631d","wave":"/reona-room/wardrobe/short/maid-wave.webp?v=88d93c8d13","shy":"/reona-room/wardrobe/short/maid-shy.webp?v=73e977a8e6","stageSmile":"/reona-room/wardrobe/short/maid-stage-smile.webp?v=22d243d4e7"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/maid.webp?v=9d009cfd3e","wave":"/reona-room/wardrobe/twintails/maid-wave.webp?v=eaa9f5434f","shy":"/reona-room/wardrobe/twintails/maid-shy.webp?v=49f0473f07","stageSmile":"/reona-room/wardrobe/twintails/maid-stage-smile.webp?v=e25040a7ed"}},"portrait":"/reona-room/wardrobe/maid.webp?v=cfa6aa0aec","wave":"/reona-room/wardrobe/maid-wave.webp?v=654b81091c","shy":"/reona-room/wardrobe/maid-shy.webp?v=71039d1e61","stageSmile":"/reona-room/wardrobe/maid-stage-smile.webp?v=27ee5040f0"},"tshirt":{"label":"Tシャツ","hair":{"short":{"left":205,"top":288,"portrait":"/reona-room/wardrobe/short/tshirt.webp?v=204d1d2177","wave":"/reona-room/wardrobe/short/tshirt-wave.webp?v=91c75e5e3d","shy":"/reona-room/wardrobe/short/tshirt-shy.webp?v=0855a8d1be","stageSmile":"/reona-room/wardrobe/short/tshirt-stage-smile.webp?v=a8f9b670d7"},"twintails":{"left":205,"top":144,"portrait":"/reona-room/wardrobe/twintails/tshirt.webp?v=6c87e053b3","wave":"/reona-room/wardrobe/twintails/tshirt-wave.webp?v=943c8f1c4b","shy":"/reona-room/wardrobe/twintails/tshirt-shy.webp?v=24c47d7239","stageSmile":"/reona-room/wardrobe/twintails/tshirt-stage-smile.webp?v=65f11b8757"}},"portrait":"/reona-room/wardrobe/tshirt.webp?v=40dac369a3","wave":"/reona-room/wardrobe/tshirt-wave.webp?v=4a8f76a2be","shy":"/reona-room/wardrobe/tshirt-shy.webp?v=65062f1849","stageSmile":"/reona-room/wardrobe/tshirt-stage-smile.webp?v=3487c73b43"}},Y="reona-room.outfit",$=new Map;function q(e){let t=$.get(e);if(t)return t;let a=new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(`画像を読み込めませんでした (${e})`)),r.src=e}).catch(t=>{throw $.delete(e),t});return $.set(e,a),a}async function loadBody(outfit, pose, hairStyle) {
  const variant = outfit.hair[hairStyle];
  if (!variant) return q(outfit[pose]);
  const [body, crop] = await Promise.all([q(outfit[pose]), q(variant[pose])]);
  // Poses share the registered full-length painting below the hair and shoulders.
  const {canvas, context} = D(body.width, body.height);
  context.drawImage(body, 0, 0);
  const {left, top} = variant;
  context.clearRect(left, top, crop.width, crop.height);
  context.drawImage(crop, left, top);
  return canvas;
}

async function W(key, hairStyle) {
  const outfit = V[key];
  const [portrait, wave, faces] = await Promise.all([
    loadBody(outfit, "portrait", hairStyle), loadBody(outfit, "wave", hairStyle), q("/reona-room/wardrobe/faces.webp?v=17f5f4a409")
  ]);
  // A live cheer only lasts as long as the line, so warm its image cache.
  if (outfit.stage) {
    q(outfit.stageSmile).catch(() => {});
    const variant = outfit.hair[hairStyle];
    if (variant) q(variant.stageSmile).catch(() => {});
  }
  return {outfit: key, hairStyle, portrait, wave, faces, retryAfter: {}};
}

// Match the same phone layouts as the chat dock, including landscape on touch devices.
function useMobileStage() {
  const [mobile, setMobile] = (0,n.useState)(false);
  (0,n.useLayoutEffect)(() => {
    const query = window.matchMedia(mobileChatScreen);
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return mobile;
}

// Let each phrase wrap as a unit without changing its spoken or accessible text.
function phoneText(text) {
  const starts = {
    "思い出をひとつ話したい": "思い出を",
    "会えなくてさみしい": "会えなくて",
    "今日はちょっと聞いて": "今日はちょっと",
    "来てくれてありがとう。今日はどんな話しよっか？": "来てくれてありがとう。"
  };
  if (!Object.hasOwn(starts, text)) return text;
  return [starts[text], text.slice(starts[text].length)].map((phrase, i) =>
    (0,r.jsx)("span", {className: "phone-phrase", children: phrase}, i));
}

function allowsFullscreen(room) {
  if (room?.requestFullscreen) return document.fullscreenEnabled !== false;
  return !!room?.webkitRequestFullscreen && document.webkitFullscreenEnabled !== false;
}

function panelClose(label, onClick, className = "panel-close") {
  return (0,r.jsx)("button", {
    type: "button", className, "aria-label": label, title: label, onClick,
    children: (0,r.jsx)("svg", {
      viewBox: "0 0 24 24", width: 20, height: 20, fill: "none", stroke: "currentColor",
      strokeWidth: 1.8, strokeLinecap: "round", "aria-hidden": true,
      children: (0,r.jsx)("path", {d: "M6 6l12 12M18 6 6 18"})
    })
  });
}

function panelHeading(title, close) {
  return (0,r.jsxs)("div", {className: "panel-heading", children: [
    panelClose(title + "を閉じる", close),
    (0,r.jsx)("span", {children: title})
  ]});
}

function restoreCaption(onClick) {
  return (0,r.jsx)("button", {
    type: "button", className: "caption-restore", "aria-label": "メッセージを表示",
    title: "メッセージを表示", onClick,
    children: (0,r.jsx)("svg", {
      viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor",
      strokeWidth: 1.7, strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": true,
      children: (0,r.jsx)("path", {d: "M4 17a3 3 0 0 1-1-2.3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-6 4v-4zM8 9h8m-8 4h5"})
    })
  });
}

// Scroll just the thumbnail strip, not the portrait or page behind it.
function watchSceneSelection(stage) {
  const strip = stage.querySelector(".room-scene-grid");
  const selected = strip?.querySelector("input:checked")?.parentElement;
  if (!selected) return;
  function reveal() {
    const box = selected.getBoundingClientRect(), bounds = strip.getBoundingClientRect();
    if (box.left < bounds.left || box.right > bounds.right) {
      strip.scrollLeft += box.left - bounds.left + (box.width - bounds.width) / 2;
    }
  }
  reveal();
  // Rotation can change from three columns to two after the window resize event.
  const observer = new ResizeObserver(reveal);
  observer.observe(selected);
  return () => observer.disconnect();
}

function sceneStep(direction, selected, choose) {
  const label = direction < 0 ? "前の背景" : "次の背景";
  const step = () => {
    const index = roomBackgroundOptions.findIndex(([id]) => id === selected);
    const count = roomBackgroundOptions.length;
    choose(roomBackgroundOptions[(index + count + direction) % count][0]);
  };
  return (0,r.jsx)("button", {
    type:"button", className:"scene-step", "aria-label":label, title:label, onClick:step,
    children:(0,r.jsx)("svg", {
      viewBox:"0 0 24 24", width:20, height:20, fill:"none", stroke:"currentColor",
      strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true,
      children:(0,r.jsx)("path", {d:direction < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"})
    })
  });
}

function ScreenHelp({dialogRef}) {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const steps = ios ? [
    "このページをSafariで開きます。",
    "共有メニューで「ホーム画面に追加」を選びます。",
    "「Webアプリとして開く」があればオンにし、「追加」をタップします。"
  ] : [
    "このページをChromeなどのブラウザで直接開きます。",
    "メニューに「ホーム画面に追加」や「アプリをインストール」があれば選びます。"
  ];
  return (0,r.jsxs)("dialog", {
    ref: dialogRef, className: "screen-help", "aria-labelledby": "screen-help-title",
    children: [
      (0,r.jsx)("h2", {id: "screen-help-title", children: "もっと広い画面で見るには"}),
      (0,r.jsx)("p", {children: "このままでも拡大表示で楽しめます。ブラウザのバーを隠したいときは、ホーム画面からの起動をお試しください。"}),
      (0,r.jsx)("ol", {children: [...steps, "ホーム画面の「REONA ROOM」から開きます。"].map(step =>
        (0,r.jsx)("li", {children: step}, step))}),
      (0,r.jsx)("button", {type: "button", onClick: () => dialogRef.current.close(), children: "閉じる"})
    ]
  });
}

// This viewer is independent of the live portrait and its saved wardrobe.
// It mounts only when opened. Both the thumbnail and the stage use the same file.
function mountTurntable(view, sources, scenes, scene, light, outfit = "tshirt", hair = "long") {
  const angles = ["正面", "右斜め前", "右向き", "右斜め後ろ", "後ろ姿", "左斜め後ろ", "左向き", "左斜め前"];
  const icons = {
    close: "M6 6l12 12M18 6 6 18",
    plus: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0Zm-2 4.6L21 21M7.5 10.5h6m-3-3v6",
    minus: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0Zm-2 4.6L21 21M7.5 10.5h6",
    previous: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7",
    swipe: "M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5",
    reset: "M4 10a8 8 0 1 1 2 8M4 4v6h6",
    photo: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 12 4-4 4 4 5-6 5 6M9 8.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0"
  };
  const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`;
  view.innerHTML = `
    <header class="turn-head">
      <span class="turn-mark" aria-hidden="true">R</span>
      <div class="turn-heading"><h2 id="turn-title">360°回転</h2><p>※ Tシャツとブレザーのみ</p></div>
      <button type="button" class="turn-zoom">${icon("plus")}アップ</button>
      <button type="button" class="turn-close" aria-label="360°回転を閉じる" autofocus>${icon("close")}</button>
      <div class="turn-looks">
        <div class="turn-outfit" role="group" aria-label="衣装">
          <button type="button" value="tshirt">Tシャツ</button>
          <button type="button" value="uniform">ブレザー</button>
        </div>
        <label class="turn-hair"><span>髪型</span>
          <select aria-label="髪型">
            <option value="long">ロング</option>
            <option value="short">ショート</option>
            <option value="twintails">ツインテール</option>
          </select>
        </label>
      </div>
    </header>
    <div class="turn-stage">
      <div class="turn-backdrop room-scene-swatch" aria-hidden="true"></div>
      <div class="turn-arch" aria-hidden="true"></div>
      <div class="turn-ground" aria-hidden="true"></div>
      <div class="turn-painting"></div>
      <button type="button" class="turn-arrow turn-left" aria-label="左に45度回す">${icon("previous")}</button>
      <button type="button" class="turn-arrow turn-right" aria-label="右に45度回す">${icon("next")}</button>
      <p class="turn-message" role="status">読み込み中…</p>
    </div>
    <div class="turn-controls">
      <div class="turn-status">
        <output aria-live="polite" aria-atomic="true"></output>
        <span>${icon("swipe")}<span class="turn-gesture">左右にスワイプ</span><span class="turn-mouse">左右にドラッグ</span></span>
      </div>
      <div class="turn-strip" role="group" aria-label="向きを選ぶ"></div>
      <div class="turn-actions">
        <label class="turn-scene">${icon("photo")}<select aria-label="背景を選ぶ"></select></label>
        <button type="button" class="turn-reset">${icon("reset")}正面に戻す</button>
      </div>
    </div>`;
  const find = selector => view.querySelector(selector);
  const stage = find(".turn-stage"), painting = find(".turn-painting");
  const strip = find(".turn-strip"), status = find("output"), notice = find(".turn-message");
  const select = find(".turn-scene select"), backdrop = find(".turn-backdrop");
  const hairstyle = find(".turn-hair select"), outfits = find(".turn-outfit").children;
  const close = find(".turn-close"), zoom = find(".turn-zoom");
  if (view instanceof HTMLDialogElement) close.onclick = () => view.close();
  else close.remove();

  const roomOnly = new Set(["rui", "kanon", "iroha", "rena"]);
  for (const [id, title] of scenes) {
    if (!roomOnly.has(id)) select.add(new Option("背景　" + title, id));
  }
  select.value = roomOnly.has(scene) ? "default" : scene;
  backdrop.dataset.lighting = light;
  backdrop.dataset.sample = select.value;
  select.onchange = () => { backdrop.dataset.sample = select.value; };

  let index = 0, drag = null;
  const pictures = angles.map((angle, i) => {
    const picture = new Image();
    picture.draggable = false;
    picture.hidden = i !== 0;
    picture.onload = () => {
      if (index === i) notice.hidden = true;
    };
    picture.onerror = () => {
      if (index === i) notice.textContent = "画像を読み込めませんでした";
    };
    painting.append(picture);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", angle + " " + i*45 + "度");
    button.setAttribute("aria-pressed", "false");
    const thumb = new Image();
    thumb.alt = "";
    thumb.draggable = false;
    button.append(thumb);
    button.onclick = () => face(i);
    strip.append(button);
    return picture;
  });

  function face(value) {
    pictures[index].hidden = true;
    strip.children[index].setAttribute("aria-pressed", "false");
    index = (value % angles.length + angles.length) % angles.length;
    const picture = pictures[index];
    picture.hidden = false;
    strip.children[index].setAttribute("aria-pressed", "true");
    notice.hidden = picture.complete && picture.naturalWidth > 0;
    notice.textContent = picture.complete ? "画像を読み込めませんでした" : "読み込み中…";
    status.textContent = angles[index] + "　" + index*45 + "°";
    view.dataset.angle = index*45;
  }

  // Fetch just the eight images for this pairing and keep the selected angle and zoom.
  function dress(key) {
    outfit = key;
    const current = sources[key][hairstyle.value];
    for (const button of outfits) button.setAttribute("aria-pressed", String(button.value === key));
    const description = find(".turn-outfit [aria-pressed=true]").textContent + "・" + hairstyle.selectedOptions[0].text;
    pictures.forEach((picture, i) => {
      picture.alt = description + "のれおな　" + angles[i];
      picture.src = current[i];
      strip.children[i].firstChild.src = current[i];
    });
    face(index);
  }
  hairstyle.value = hair;
  hairstyle.onchange = () => dress(outfit);
  for (const button of outfits) button.onclick = () => dress(button.value);
  dress(outfit);
  find(".turn-left").onclick = () => face(index - 1);
  find(".turn-right").onclick = () => face(index + 1);
  find(".turn-reset").onclick = () => face(0);
  zoom.onclick = () => {
    const closer = view.toggleAttribute("data-closeup");
    zoom.innerHTML = closer ? icon("minus") + "全身" : icon("plus") + "アップ";
  };
  view.onkeydown = event => {
    if (event.target.matches("select") || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") face(index - 1);
    else if (event.key === "ArrowRight") face(index + 1);
    else if (event.key === "Home") face(0);
    else return;
    event.preventDefault();
    if (strip.contains(event.target)) strip.children[index].focus({preventScroll:true});
  };

  // Keep pointer capture off the arrows. Each detent advances one view and stays put on release.
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
    stage.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, x:event.clientX, step:Math.max(34, Math.min(76, stage.clientWidth/9))};
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const steps = Math.trunc((event.clientX - drag.x) / drag.step);
    if (steps) {
      face(index + steps);
      drag.x += steps * drag.step;
    }
  };
  stage.onlostpointercapture = stage.onpointercancel = () => { drag = null; };
}

const turntableFiles={"tshirt":{"long":["/reona-room/wardrobe/tshirt.webp?v=40dac369a3","/reona-room/wardrobe/turn/tshirt-45.webp?v=5aea8aca75","/reona-room/wardrobe/turn/tshirt-90.webp?v=aeb4551fc3","/reona-room/wardrobe/turn/tshirt-135.webp?v=44ec5fc60e","/reona-room/wardrobe/turn/tshirt-180.webp?v=5742b34a7b","/reona-room/wardrobe/turn/tshirt-225.webp?v=66fa325641","/reona-room/wardrobe/turn/tshirt-270.webp?v=3c1f4a1c54","/reona-room/wardrobe/turn/tshirt-315.webp?v=71ded061e1"],"short":["/reona-room/wardrobe/turn/tshirt-short-0.webp?v=28e3da416e","/reona-room/wardrobe/turn/tshirt-short-45.webp?v=5e40dc1e98","/reona-room/wardrobe/turn/tshirt-short-90.webp?v=9aa974e3b9","/reona-room/wardrobe/turn/tshirt-short-135.webp?v=12a3dd51b0","/reona-room/wardrobe/turn/tshirt-short-180.webp?v=2c695f6d60","/reona-room/wardrobe/turn/tshirt-short-225.webp?v=2a29e0832b","/reona-room/wardrobe/turn/tshirt-short-270.webp?v=5d23e83999","/reona-room/wardrobe/turn/tshirt-short-315.webp?v=f5806c7870"],"twintails":["/reona-room/wardrobe/turn/tshirt-twintails-0.webp?v=cc18ecc297","/reona-room/wardrobe/turn/tshirt-twintails-45.webp?v=69f382edac","/reona-room/wardrobe/turn/tshirt-twintails-90.webp?v=fb644443a0","/reona-room/wardrobe/turn/tshirt-twintails-135.webp?v=f626ebdaea","/reona-room/wardrobe/turn/tshirt-twintails-180.webp?v=f54471b189","/reona-room/wardrobe/turn/tshirt-twintails-225.webp?v=2dbad23ecf","/reona-room/wardrobe/turn/tshirt-twintails-270.webp?v=a1f373291d","/reona-room/wardrobe/turn/tshirt-twintails-315.webp?v=e5f7571526"]},"uniform":{"long":["/reona-room/wardrobe/uniform.webp?v=6eb46dd093","/reona-room/wardrobe/turn/uniform-45.webp?v=198843006a","/reona-room/wardrobe/turn/uniform-90.webp?v=cc4511687e","/reona-room/wardrobe/turn/uniform-135.webp?v=bdb24998c5","/reona-room/wardrobe/turn/uniform-180.webp?v=5b51abd80a","/reona-room/wardrobe/turn/uniform-225.webp?v=6b79200e64","/reona-room/wardrobe/turn/uniform-270.webp?v=868dd2aacb","/reona-room/wardrobe/turn/uniform-315.webp?v=c0d951dfd8"],"short":["/reona-room/wardrobe/turn/uniform-short-0.webp?v=b5b4c0917d","/reona-room/wardrobe/turn/uniform-short-45.webp?v=8a5d9e0208","/reona-room/wardrobe/turn/uniform-short-90.webp?v=1d0baf6da0","/reona-room/wardrobe/turn/uniform-short-135.webp?v=52895d0579","/reona-room/wardrobe/turn/uniform-short-180.webp?v=cfbef0489b","/reona-room/wardrobe/turn/uniform-short-225.webp?v=acb690db28","/reona-room/wardrobe/turn/uniform-short-270.webp?v=7268717632","/reona-room/wardrobe/turn/uniform-short-315.webp?v=5bde5ed930"],"twintails":["/reona-room/wardrobe/turn/uniform-twintails-0.webp?v=b07001c352","/reona-room/wardrobe/turn/uniform-twintails-45.webp?v=fd38e83a39","/reona-room/wardrobe/turn/uniform-twintails-90.webp?v=bf6c560b39","/reona-room/wardrobe/turn/uniform-twintails-135.webp?v=b17bbcad91","/reona-room/wardrobe/turn/uniform-twintails-180.webp?v=5e0d8b4404","/reona-room/wardrobe/turn/uniform-twintails-225.webp?v=48cc8d09d5","/reona-room/wardrobe/turn/uniform-twintails-270.webp?v=f9bc2033a2","/reona-room/wardrobe/turn/uniform-twintails-315.webp?v=42b90b3b3d"]}};
function TurntableDialog({scene, light, outfit, hair, dismiss}) {
  const dialog = (0,n.useRef)(null);
  (0,n.useLayoutEffect)(() => {
    const view = dialog.current;
    mountTurntable(view, turntableFiles, roomBackgroundOptions, scene, light, outfit, hair);
    view.showModal();
    return () => view.replaceChildren();
  }, []);
  return (0,r.jsx)("dialog", {ref:dialog, className:"turn-view", "aria-labelledby":"turn-title", onClose:dismiss});
}
function AppearancePicker({kind, caption, value, onSelect, choices}) {
  const captionId = kind + "-caption";
  return (0,r.jsxs)("label", {
    className: "appearance-picker " + kind + "-picker",
    children: [
      (0,r.jsx)("span", {id: captionId, children: caption}),
      (0,r.jsx)("select", {
        "aria-labelledby": captionId,
        value,
        onChange: event => onSelect(event.target.value),
        children: Object.entries(choices).map(([key, text]) =>
          (0,r.jsx)("option", {value: key, children: text}, key))
      })
    ]
  });
}

const hairLabels={"long":"ロング","short":"ショート","twintails":"ツインテール"};
const outfitLabels={"uniform":"ブレザー","stage":"ステージ衣装","stage2":"ステージ衣装②","stage3":"ステージ衣装③","stage4":"ステージ衣装④","sailor":"セーラー服","maid":"メイド服","tshirt":"Tシャツ"};
function bodyForEmotion(paintings, emotion) {
  if (emotion === "stageSmileClosed") emotion = "stageSmile";
  if (emotion === "wave") return paintings.wave;
  if (emotion !== "shy" && emotion !== "stageSmile") return paintings.portrait;
  if (paintings[emotion]) return paintings[emotion];
  // Load only the selected pose. A late response belongs to its original outfit.
  if (performance.now() >= (paintings.retryAfter[emotion] ?? 0)) {
    paintings.retryAfter[emotion] = Infinity;
    loadBody(V[paintings.outfit], emotion, paintings.hairStyle).then(image => {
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

function frameYakatabune(stage) {
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    // Keep the boat at the left edge. On near-square stages move the
    // observation sphere (x = 65%) clear of the portrait on the right.
    const width = Math.max(.75 * h, w > 1.15 * h ? w : 1.18 * w);
    stage.style.setProperty("--yakatabune-width", width + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.style.removeProperty("--yakatabune-width");
  };
}

// Use the same 4:3 monitor slide in both views, clear of the character's face.
function frameKyoka(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const screen = stage.querySelector(":scope > .kyoka-monitor");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const tall = w < 1.15 * h;
    stage.toggleAttribute("data-kyoka-portrait", tall);
    // On tall phones retain the sign and all five chairs, then fade the floor.
    const width = tall ? Math.min(1.24 * w, Math.max(w * 1.19, h * .75))
                       : Math.max(w * 1.19, h * 1.5);
    const height = width / (tall ? .75 : 1.5);
    const x = (w - width) * .5;
    const y = Math.min(0, (h - height) * (tall ? .19 : .36));
    stage.toggleAttribute("data-kyoka-floor", height < h);
    stage.style.setProperty("--kyoka-width", width + "px");
    stage.style.setProperty("--kyoka-y", y + "px");

    const body = portrait.getBoundingClientRect();
    // In the short mobile layout the whole right column is reserved for chat.
    const split = body.width < w * .65;
    const limit = w / 2 - Math.min(body.width, body.height * .84) * .21;
    const size = split ? Math.min(h * .47, w * .114) : Math.min(h * .47, limit - w * .025, w * .36);
    const top = y + height * (tall ? .257 : .224);
    const left = split ? .014 * w : Math.max(.025 * w, Math.min(limit - size, x + width * .23 - size / 2));
    screen.style.left = left + "px";
    screen.style.top = (split ? h * .25 : Math.max(top, Math.min(108, h * .32))) + "px";
    screen.style.transform = "scale(" + size / 640 + ")";
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-kyoka-portrait");
    stage.removeAttribute("data-kyoka-floor");
    stage.style.removeProperty("--kyoka-width");
    stage.style.removeProperty("--kyoka-y");
  };
}

// In the original 4:3 photograph the five performers span x=40–54%, y=59–73%.
// Frame only the photograph. The portrait keeps the same position as in other scenes.
function frameTdc(stage) {
  const portrait = stage.querySelector(".portrait-window");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const split = portrait.clientWidth < w * .65;
    // In short landscape view the reply occupies the right 58% of the stage.
    const zoom = split ? 1.28 : Math.max(1.22, Math.min(1.60, 1.84 - .35 * w / h));
    const height = zoom * w * .75;
    const top = split ? .51 * h - .66 * height :
      Math.min((h - height) * .31, h * (h < 450 ? .58 : .70) - height * .73);
    stage.style.setProperty("--tdc-width", zoom * w + "px");
    stage.style.setProperty("--tdc-y", top + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    for (const key of ["width", "y"]) stage.style.removeProperty("--tdc-" + key);
  };
}

// Frame the gold balloons behind the live portrait as the stage expands or rotates.
function frameLastBirthday(stage) {
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const tall = w < h;
    const width = tall ? Math.max(1.32 * w, .93 * h) : 1.51 * w;
    stage.toggleAttribute("data-birthday-portrait", tall);
    stage.style.setProperty("--birthday-width", width + "px");
    // The top row of lettering starts 29.5% down the portrait photograph.
    stage.style.setProperty("--birthday-y", (.19 * h - .295 * width * 4 / 3) + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-birthday-portrait");
    stage.style.removeProperty("--birthday-width");
    stage.style.removeProperty("--birthday-y");
  };
}

// The room can be narrower than the viewport, especially beside the chat.
function frameMusicClub(stage) {
  const update = () => stage.toggleAttribute("data-club-portrait", stage.clientWidth < 1.1 * stage.clientHeight);
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-club-portrait");
  };
}

const roomBackgroundOptions = [["default", "標準"], ["tower-records", "タワレコ"], ["tif", "TIF"], ["budokan", "武道館"], ["christmas-live", "クリスマスライブ"], ["yakatabune", "屋形船"], ["kyoka", "強化計画"], ["tdc-hall", "TDCホール"], ["last-birthday-2022", "ラスト生誕祭2022"], ["birthday-live-2025", "バースデーライブ2025"], ["music-club", "けいおんの部室風"], ["rui", "月夜の部屋"], ["kanon", "ピンクのドレッサー"], ["iroha", "夕暮れの部屋"], ["rena", "ライブハウスの舞台裏"]];
function K({outfit:e,hairStyle,emotion:t,speaking:a,reactionId:i,photoLean=0,fullBody,speechClock:clock,onReady:s,onTouch:l}){let o=(0,n.useRef)(null),c=(0,n.useRef)({emotion:t,speaking:a,reactionId:i});c.current={emotion:t,speaking:a,reactionId:i,photoLean,clock,fullBody};let d=(0,n.useRef)(null),[h,u]=(0,n.useState)(null),[m,g]=(0,n.useState)(!1),[p,x]=(0,n.useState)(0);(0,n.useEffect)(()=>()=>{d.current?.dispose(),d.current=null},[]),(0,n.useEffect)(()=>{if(!e)return;let t=!0;return g(!1),W(e,hairStyle).then(a=>{t&&o.current&&(d.current?d.current.setOutfit(a):d.current=function(e,t,a){let r=e.getContext("2d",{alpha:!0});if(!r)throw Error("キャラクターを表示できませんでした。");let n=t,i=function(e,t){let{canvas:a,context:r}=D(1024,portraitHeight),n=D(L.width,L.height),i=t.naturalWidth/4,s=t.naturalHeight/2;function l(e,a){let{rx:n,ry:o}=a,c=a.x-n,d=a.y-o,{canvas:h,context:u}=D(2*n,2*o),[m,g,p,x,f,v]=U[e],b=m*x-g*p;u.save(),u.translate(530-c,325-d),u.transform(x/b,-p/b,-g/b,m/b,0,0),u.translate(-f-e%4*i,-v-Math.floor(e/4)*s),u.drawImage(t,0,0),u.restore();let w=u.getImageData(0,0,h.width,h.height);for(let e=3;e<w.data.length;e+=4)w.data[e]>240&&(w.data[e]=255);u.putImageData(w,0,0);u.globalCompositeOperation="destination-in",u.translate(n,o),u.scale(n,o);let E=u.createRadialGradient(0,0,0,0,0,1);return E.addColorStop(.8,"#fff"),E.addColorStop(1,"#fff0"),u.fillStyle=E,u.fillRect(-1,-1,2,2),{tile:h,x:c-L.x,y:d-L.y}}let o=e=>k.map(t=>l(e,t)),c={blink:o(1),happy:o(3),angry:o(4),cry:o(7)},d=C.map(e=>l(2,e)),h=U.map((e,t)=>l(t,P)),cryPortraits=new WeakMap,cryMouth=softenCryMouth(h[7]),stageEyes=c.happy.map(liftStageSmileEye),smilingEyes=new WeakMap,shyPortraits=new WeakMap,speakingPoses=new WeakMap,m=e=>n.context.drawImage(e.tile,e.x,e.y),g=null,p="",previousEmotion=null,transitionStart=null,transitionFace=null,motionPreference=matchMedia("(prefers-reduced-motion: reduce)");return{canvas:a,face:n.canvas,paint(t,i,s,l=i,o=e,widthStep=0,look=5,dx=0,dy=0){
  if(t!=="neutral" && t!=="wave") dx=dy=0;
let x=o!==g,f=[Math.round(i*12),Math.round(l*12)],v=Math.round(14*Math.min(1,Math.max(0,s))),b=`${t}/${f[0]}/${f[1]}/${v}/${widthStep}/${look}/${dx}/${dy}`;const now=performance.now();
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
  let views=shyPortraits.get(o);
  if(!views){views=[];shyPortraits.set(o,views);}
  shyPortrait=views[look]??=createShyPortrait(o,h[2],look/5);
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
glanceEyes(n.context,o,dx,dy);
for(let e=0;e<2;e++)closedSmile?m(stageEyes[e]):"happy"===t?m(c.happy[e]):("angry"===t?m(c.angry[e]):"cry"===t&&m(cryEyes[e]),lowerLid(n.context,c.blink[e],e,f[e]));if(t==="cry")drawCrySheen(n.context);if(shyPortrait)n.context.drawImage(shyPortrait.warmth,0,0);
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
  m(articulateMouth(frames(t==="cry" ? 3+Math.round(v*11/14) : v),v ? widthStep : 0));
}
if(leavingAlpha>0){
  n.context.save();n.context.globalCompositeOperation="destination-in";n.context.globalAlpha=1-leavingAlpha;
  n.context.fillStyle="#fff";n.context.fillRect(0,0,L.width,L.height);
  n.context.globalCompositeOperation="lighter";n.context.globalAlpha=leavingAlpha;
  n.context.drawImage(transitionFace.canvas,0,0);n.context.restore();
}
return r.clearRect(w,E,y,j),r.drawImage(n.canvas,w,E),x?"body":"face"}}}(n.portrait,n.faces),s=document.createElement("canvas"),l=document.createElement("canvas"),o=matchMedia("(prefers-reduced-motion: reduce)"),c=G(s,i.canvas,i.face),waveLayer=null,m=null,g=-1,p=0,x=!1,f=0,v=-1/0,b=0,w=0,E=-1/0,y=2.7,j=-1/0,R=0,N=0,T=0,M=0,V=!0,photoRoll=0;function Y(t){motion.point(b,t.pointerType);let a=e.getBoundingClientRect();a.width&&a.height&&(T=X((t.clientX-a.left)/a.width*2-1,-1,1),M=X((t.clientY-a.top)/a.height*2-1,-1,1))}let $=e=>{if(e.type==="pointercancel"||e.pointerType==="mouse"){T=0;M=0}},W=()=>{V=!0,E=-1/0},K=e=>{e.preventDefault(),c?.dispose(),c=null,u=null,V=!0},J=()=>{c=G(s,i.canvas,i.face),V=!0};let previousFullBody;const motion=portraitMotion();let lipSpread=0,phraseLevel=0;function Q(t){var s,k,C,P,U,D,X;let G,Y,$,q,W;if(f=requestAnimationFrame(Q),document.hidden||t-v<(c?1e3/30-1:1e3/22-1))return;let K=Number.isFinite(v)?Math.min(.1,(t-v)/1e3):1/30;v=t,b+=K;let J=e.clientWidth,Z=e.clientHeight;if(J<1||Z<=40)return;let ee=a(),et=o.matches,ea="wave"===ee.emotion;
const targetRoll=et?0:ee.photoLean*.044;
photoRoll+=(targetRoll-photoRoll)*(1-Math.exp(-5*K));
g!==ee.reactionId&&(g=ee.reactionId,w=b),ea&&!x&&(p=b),x=ea;const [S,I,dx,dy]=motion.aim(b,K,T,M,ee.speaking,et);!et&&b>=y&&(j=b,R++,y=b+(R%7==0?.39:3.4+(1+Math.sin(1.71*R))*.88));const en=delay=>et?0:eyelid(b-j-delay);const [opening,spread]=ee.speaking&&!et ? articulation(ee.clock.current) : [1,0];
let ei=ee.speaking?speechAperture(ee.clock.current,t)*opening:0;
lipSpread+=(spread-lipSpread)*(1-Math.exp(-24*K));
phraseLevel+=(ei-phraseLevel)*(1-Math.exp(-5*K));
const gaze=ee.emotion==="shy"&&!et ? reactionLook(b-w) : 5;
N+=(ei-N)*(1-Math.exp(-K*(ei>N?29:23)));let es=bodyForEmotion(n,ee.emotion),el=i.paint(ee.emotion,en(0),N,en(.008),es,et?0:Math.round(lipSpread),gaze,dx,dy),eo=Math.min(window.devicePixelRatio||1,2),ec=Math.round(J*eo),ed=Math.round(Z*eo),eh=e.width!==ec||e.height!==ed;if(previousFullBody!==ee.fullBody){V=true;previousFullBody=ee.fullBody;}if(et&&!V&&!eh&&"none"===el&&!(ea&&waveLayer&&waveLayer.angle!==0))return;V=!1,!m||es===m||eh||et||(l.width=e.width,l.height=e.height,l.getContext("2d")?.drawImage(e,0,0),E=b),m=es,eh&&(e.width=ec,e.height=ed,E=-1/0);let eu=et?1:H(0,.19,b-E),em=(G=Math.max(0,Math.min(J/1100,ee.fullBody?(Z-12)/portraitHeight:(Z-40)/(n.outfit==="tshirt" && Z>=340 ? 1600 : 1120))),{width:J,height:Z,scale:G,x:J/2-512*G,y:ee.fullBody?6:24}),eg=(s=b,k=b-w,C=ee.emotion,P=S,U=I,D=ea?outfitRig[n.outfit]:null,X=b-p,Y=H(0,.35,k),$="shy"===C?Y:0,q="happy"===C?Math.sin(9*k)*Math.exp(-(2.2*k)):0,W="angry"===C?Math.sin(12*k)*Math.exp(-(3*k)):0,{reduced:et,arm:D,angles:function(e,t=!1){if(t)return[0,0];let a=z(0,.75,e),r=2.8*e;return[.012*Math.sin(r)*a,.036*Math.sin(r-.38)*a]}(X,et),headRoll:.009*Math.sin(.59*s)+.022*P-.014*$+photoRoll,bodyRoll:.0023*Math.sin(.46*s)+.002*P,turn:5*P+2*W,nod:4*U+4*$-3*q,breath:3.2*Math.sin(1.4*s),hairStyle:n.hairStyle,hair:1.9*Math.sin(.96*s-.7)}),ep=null,handFrame=null;
phraseGesture(eg,ee.emotion,b-w,phraseLevel);
motion.follow(eg,b,K,b-w,ee.emotion,phraseLevel);
if(ea){
  if(!waveLayer||waveLayer.pose!==es)waveLayer=makeWaveLayer(es,n.portrait,eg.arm);
  handFrame=waveLayer.paint(eg.angles[1]+2.25*eg.angles[0],i.canvas);
}else if(waveLayer){
  waveLayer=null;
}
try{ep=c?.draw(em,eg,el,handFrame)??null}catch{c?.dispose(),c=null}r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,ec,ed),r.globalAlpha=eu,ep?r.drawImage(ep,0,0):function(e,t,a,n,s){let l=i.canvas;r.save(),r.scale(s,s),r.translate(e.x,e.y),r.scale(e.scale,e.scale),t.reduced||(t.arm
  ? (r.translate(520,1190-t.breath),r.rotate(t.bodyRoll),r.translate(-520,-1190))
  : (r.translate(530+.65*t.turn,610+.65*t.nod-t.breath),r.rotate(.55*t.headRoll+t.bodyRoll),r.translate(-530,-610))),r.drawImage(l,0,0),r.restore()}(em,eg,es,el,eo),eu<1&&(r.globalCompositeOperation="lighter",r.globalAlpha=1-eu,r.drawImage(l,0,0),r.globalCompositeOperation="source-over"),r.globalAlpha=1}let Z=()=>{cancelAnimationFrame(f),v=-1/0,document.hidden||(V=!0,f=requestAnimationFrame(Q))};return e.addEventListener("pointerdown",Y),e.addEventListener("pointermove",Y),e.addEventListener("pointerleave",$),e.addEventListener("pointercancel",$),s.addEventListener("webglcontextlost",K),s.addEventListener("webglcontextrestored",J),o.addEventListener("change",W),document.addEventListener("visibilitychange",Z),document.hidden||Q(performance.now()),{setOutfit(e){n=e,V=!0},dispose(){cancelAnimationFrame(f),e.removeEventListener("pointerdown",Y),e.removeEventListener("pointermove",Y),e.removeEventListener("pointerleave",$),e.removeEventListener("pointercancel",$),o.removeEventListener("change",W),document.removeEventListener("visibilitychange",Z),s.removeEventListener("webglcontextlost",K),s.removeEventListener("webglcontextrestored",J),c?.dispose()}}}(o.current,a,()=>c.current),u({outfit:e,hairStyle}),s(e,hairStyle))}).catch(()=>{t&&g(!0)}),()=>{t=!1}},[e,hairStyle,p,s]);let f=!m&&(!h||h.outfit!==e||h.hairStyle!==hairStyle),v=h?`${hairLabels[h.hairStyle]}${h.hairStyle==="twintails"?"":"ヘア"}、${V[h.outfit].label}のれおな・${expressionFaceLabel(t)}`:"れおな";return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("div",{className:"portrait-window","aria-busy":f,children:(0,r.jsx)("canvas",{ref:o,className:"character-canvas",role:"img","aria-label":v,onClick:l})}),(m||f)&&(0,r.jsxs)("div",{className:h?"wardrobe-status":"character-loading",role:"status",children:[!h&&!m&&(0,r.jsx)("span",{className:"loading-ring"}),m?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{children:"衣装を読み込めませんでした。"}),(0,r.jsx)("button",{type:"button",onClick:()=>x(e=>e+1),children:"もう一度読み込む"})]}):(0,r.jsx)("span",{children:h?"着替え中…":"れおなに会う準備をしています…"})]})]})}let J=[{id:"encourage",title:"応援して",text:"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。",emotion:"happy"},{id:"tea",title:"ひと休み",text:"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。",emotion:"neutral"},{id:"meet",title:"またね",text:"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。",emotion:"wave"}],Q=[i.A,s.A,l.A,o.A,c.A,d.A,p.A],Z=[h.A,u.A,c.A],ee="来てくれてありがとう。今日はどんな話しよっか？";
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
function stageAudienceReply(input, outfit) {
  if (!V[outfit]?.stage) return null;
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
const originalTopics = [{"id":"hello","emotion":"wave","pattern":"^(?:れおな(?:ちゃん)?[、!！]*)?(?:こんにちは|こんばんは|やっほ[ー〜っ]*|会いに[来き]た)[よ!！。〜ー]*$","lines":["あ、来た！　ねえ、今日はどんな話持ってきてくれたの？","やっほー。ねえねえ、今日なにしてたの？","来てくれたんだ。ふふ、ちょっとおしゃべりしよ。"]},{"id":"morning","emotion":"wave","pattern":"おはよう|おはよ[ー〜っ]|早起きした","lines":["おはよー。まだちょっと、ねむたみ。そっちはもう起きてる？","おはよー。もう朝ごはん食べた？","おはよう！　朝から会えると、なんかいいね。"]},{"id":"return","emotion":"happy","pattern":"ただいま|また来た|またきた|戻ってきた|また会えた","lines":["おかえりー。ね、今日おもしろかったこと、一個ずつ言わん？","おかえり！　ね、今日のおみやげ話ある？","あ、また会えた。おかえりー！"]},{"id":"meal","emotion":"happy","pattern":"朝ご[は飯]ん|朝ご飯|朝食|お昼ご[は飯]ん|昼ご[は飯]ん|ランチ|おなかすいた|お腹すいた|お腹空いた|何食べ|なに食べ","lines":["おなかすいたね。今なら、北極何杯いけるかな？","パンとごはん、今の気分はどっち？"]},{"id":"bread","emotion":"happy","pattern":"^(?:今日は|わたしは|私は)?(?:パン|ぱん)(?:だよ|かな|派|にする|がいい|食べた|を食べた)?[!！。〜]*$","lines":["パンいいねえ。ちぎったときの、ふわってする感じ、好き。","パンかあ。焼きたてだったら、ひと口ちょうだい。"]},{"id":"rice","emotion":"happy","pattern":"^(?:今日は|わたしは|私は)?(?:ごはん|ご飯|お米|おにぎり)(?:だよ|かな|派|にする|がいい|食べた|を食べた)?[!！。〜]*$","lines":["ごはんかあ。おにぎりにするなら、具はなににする？","いいね！　炊きたてだと、おかわりしたくなるよね。"]},{"id":"out","emotion":"wave","pattern":"行ってきます|いってきます|出かけてくる|出掛けてくる","lines":["いってらっしゃい。終わったらまたおいで。あとで続き聞きたい！","いってらっしゃい！　あっ、忘れもの大丈夫？","気をつけてね。帰ったら、どんな日だったか聞かせて。"]},{"id":"photo","emotion":"happy","pattern":"^(?:一緒に|いっしょに)?(?:チェキ撮ろ|チェキを撮ろ|写真撮ろ|写真を撮ろ|どんなポーズ|ポーズ決めて)","lines":["今日はふたりでグーしよ。なんのガッツポーズかは、撮ってから決めよ！","小さいハートにしよっか。指、こうやって。せーのっ！","じゃあピース！　あ、そっちの手？　ふふ、一緒になった。"]},{"id":"praise","emotion":"shy","pattern":"^(?:今日も|きょうも|れおな(?:ちゃん)?[は、]?)?(?:可愛[いす]|かわい[いす]|かわええ|すごくかわいい|すっごくかわいい)","lines":["え、ほんと？　どこがかわいいのか、ちょっと詳しく聞きたいんだけど。","えー、ほんと？　もう一回言って。ふふ。","ちょっと待って、今のは照れるって。ありがと。"]},{"id":"rain","emotion":"neutral","pattern":"雨が降|雨降|雨の日|雨だよ|傘持|傘を持","lines":["雨なんだ。傘に当たる音って、ちょっと聞いちゃわない？","そっちは雨？　帰ったら、あったかいの飲も。"]},{"id":"birthday","emotion":"happy","pattern":"今日(?:は|が)?(?:私の|僕の|わたしの|自分の)?誕生日|誕生日(?:だよ|なんだ|を祝って|祝って)|お誕生日(?:です|なの)","lines":["おめでとー！　今日、直接お祝いできてうれしい。ケーキはもう食べた？","お誕生日おめでとう！　ね、ケーキの最初のひと口はどこにする？","今日は主役だね。せーの、おめでとー！"]},{"id":"clothes","emotion":"shy","pattern":"衣装(?:似合|かわい|可愛)|(?:セーラー服|メイド服|ブレザー|ステージ衣装[1-4]?|[Tt]シャツ)(?:、|が|も)?(?:似合|かわい|可愛)|(?:今日の|その)(?:衣装|[Tt]シャツ)どう","lines":["気づいてくれたの？　えへへ、どこが好き？","ありがと。そう言われると、くるって回りたくなるね。"]},{"id":"letter","emotion":"happy","pattern":"ファンレター|お手紙|手紙(?:を|書|かい|届)|交換日記","lines":["お手紙って、紙のすみっこに書いてあるひとことまで読んじゃう。交換日記みたいで好き。","ね、今日のこと一行ずつ書いてみよっか。そっちのページ、何から始まる？"]},{"id":"noodles","emotion":"happy","pattern":"ラーメン|らーめん|つけ麺|つけめん|辛いもの|辛い物|激辛|北極(?:ラーメン|食べ|たべ|好き|行)","lines":["北極も食べたいし、つけ麺も捨てがたい。ねえ、今日どっちにする？","辛いの好き？　わたし、ラーメンだといけるのに、カレーだと急に弱いんだよね。"]},{"id":"berry","emotion":"happy","pattern":"いちご|イチゴ|苺|好きな(?:くだもの|果物|フルーツ)","lines":["いちご！　あまいのに当たったとき、もう一個だけってなっちゃう。","いちごのショートケーキって、上のいちごいつ食べる？　それ、ちょっと聞きたい。"]},{"id":"hair","emotion":"shy","pattern":"髪[型形]|髪(?:を|の毛を)?(?:切|きっ)|ストレートヘア|三つ編み|みつあみ","lines":["わたしはストレートが好き。たまに三つ編みすると、なんかそわそわする。","髪って、切ると長かったときが恋しくなるんだよね。そういうのない？"]},{"id":"passed","emotion":"happy","pattern":"合格した|合格できた|受かった|受かりました","lines":["え、受かったの？　やったー！　今日それを言いに来てくれたの、うれしい。","おめでとー！　いちばん最初に何した？　合格ってわかったときの話、聞きたい。"]},{"id":"study","emotion":"happy","pattern":"テスト|受験|勉強(?:して|した|中|する)|試験","lines":["勉強してるとこ、ちょっと想像しちゃった。まじめな顔してそう。えらいねえ。","どの科目がいちばん得意？　わたしにも一問、かんたんなの出して！"]},{"id":"bedtime","emotion":"neutral","pattern":"おやすみ|お休みなさい|もう寝る|もうねる|寝るね","lines":["おやすみー。言いに来てくれたのうれしい。わたしもおふとん入ろ。","もうねむたい？　じゃあ、おしゃべりの続きはまた今度ね。おやすみ。"]},{"id":"lightstick","emotion":"happy","pattern":"ペンライト|サイリウム|さいりうむ","lines":["サイリウム、ちょっと高くしてみて。あ、そこ！　振ってくれたの見えたよ。","ね、せーので一緒に振ってみよ！　せーのっ。ふふ、今のそろったね。"]},{"id":"funny","emotion":"happy","pattern":"笑わせて|笑っちゃった|笑っちゃう|ツボに入|つぼに入|変なポーズ","lines":["ちょっと、こっちまで笑っちゃったやん。もう一回その顔して！","笑うのがまんしようとすると、余計だめ。ね、今の顔、写真に残したかった。"]},{"id":"goodbye","emotion":"wave","pattern":"またね|また来るね|またくるね|バイバイ|ばいばい|じゃあね","lines":["今日の話、途中で笑っちゃったね。また続き聞かせてよ。ばいばーい！","会いに来てくれてありがと。次はそっちから手振ってね。わたしが見つける！"]}].map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const expressionReplies = Object.fromEntries(Object.entries({"neutral":["ね、今日のことひとつ教えて。こうやって交代で話すの、ちょっと交換日記っぽい。"],"shy":["えー、そんな顔で見られたら照れるやん。……でも、うれしい。"],"happy":["待って、わたし今めっちゃ楽しそうな顔してたよね。自分でもわかった！"],"angry":["むーん。今の顔、写真に撮ったでしょ。もう一回するから、今度はかわいく撮って？"],"wave":["あ、目が合った！　そうそう、そっちに振ってるよ。やっほー！"],"cry":["なんか、うれしいのに泣けてきた。ちょっとだけ待って。ちゃんと、ありがとって言いたい。"],"stageSmile":["後ろまで見えてるよー！　ね、もう一回いこ。せーのっ！"]})
  .map(([emotion, additions]) => [emotion, [...additions, ..._[emotion]]]));
function memoryLine(line, kind) {
  if (!line.date) return {...line, kind, dateLabel: ""};
  const [year, month, day] = line.date.split("-").map(Number);
  return {...line, kind, dateLabel: `${year}年${month}月${day}日`};
}
function byRecordingDate(a, b) {
  if (!a.date || !b.date) return Number(!a.date) - Number(!b.date);
  return a.date.localeCompare(b.date) || a.source.localeCompare(b.source) || a.start - b.start;
}
const videoLines = [{"id":"memory-v04","text":"ちゃんと推してくれるところとか、褒めてくれるところとか、そういうところがすごい好き。普通に好き。いつもありがとう。","source":"V04","start":35.55,"end":45.7,"scene":"どんなところが好きかを伝えるとき","emotion":"happy","topics":["好き","感謝","褒める","応援"],"cue":"推してるよ|推してくれて|(?:いつも|ずっと)応援して(?:る|います)|どんなところが好き","date":"2019-03-01"},{"id":"memory-v06-b","text":"頑張って、頑張って！ 頑張ったら私のとこに会いに来てね。じゃあね、頑張ってね。","source":"V06","start":20.62,"end":28.79,"scene":"応援の最後に、また会う約束をして","emotion":"wave","topics":["応援","仕事","勉強","また会う"],"cue":"頑張ったら会いに|試験に行ってくる|頑張ったあとに","date":"2019-03-22"},{"id":"memory-v11","text":"超長く来てくれるし、たまに関係者席にいたりもするし、なんかずっと変わらない愛をくれるので、すごい嬉しいです。いつもありがとう。","source":"V11","start":24.53,"end":34.75,"topics":["関係者席","思い出","感謝","長く応援"],"scene":"関係者席の思い出","emotion":"happy","cue":"関係者席の思い出|関係者席で会|(?:ずっと|いつも)応援して(?:る|います)|これからも応援する|^IMG_0352[.]MOV$","date":"2022-03-15"},{"id":"memory-v10","text":"今日は来てくれてありがとう。今日ね、なんかライブとかチェキ会とかね、なかなか、あの、来てくれないから、今日、今日会えたっていう日で、今日会えたっていう感じでね、すごく嬉しいです。ありがとう。またね、チェキ遊びにおいでね。","source":"V10","start":4.8,"end":25.13,"scene":"なかなかライブやチェキ会で会えなかったあとに","emotion":"happy","topics":["会う","喜び","再会","感謝"],"cue":"久しぶりのチェキ会|チェキ会でまた会|久しぶりに会いに[来き]た|チェキ会の思い出","date":"2020-11-28"},{"id":"memory-v03","text":"たまに好きかどうか心配になるけど、でもたくさん会えるから好きなのかなって思った。でも好き、好きだよ。","source":"V03","start":24.1,"end":38.42,"scene":"たくさん会えたことを思い返して","emotion":"shy","topics":["好き","会う","本音","気持ち"],"cue":"どれくらい好き|好きな気持ち伝わってる|何度も会えて","date":"2019-02-22"},{"id":"memory-v05","text":"いろいろ解決しなくてはいけないことはたくさんあるけど、まず花粉をどうにかした方がいいと思う。","source":"V05","start":25.8,"end":34.3,"scene":"最近怒っていることを聞かれて","emotion":"neutral","topics":["花粉","春","雑談"],"cue":"花粉の話|花粉がすごい|最近怒ってること","date":"2019-03-21"},{"id":"memory-v07","text":"これはね、これは重大なことですよ。あなたは今、なんでこんなに追い詰められてると思いますか？","source":"V07","start":6.02,"end":15.82,"scene":"取調べごっこが始まって","emotion":"neutral","topics":["冗談","遊び","質問"],"cue":"取(?:り)?調べごっこ|取り調べて","date":"2018-04-17"},{"id":"memory-v09","text":"すごい真面目で、すごいなって思います。これからも、この健気さ、いい感じなところを大事にしてね。","source":"V09","start":30.5,"end":44.18,"scene":"何度も会いに来る姿を見て","emotion":"happy","topics":["褒める","真面目","応援","また会う"],"cue":"真面目って言われた|健気って|健気さ","date":"2019-10-25"},{"id":"memory-v01","text":"いいの？ 嫌だったらずっと好きでいて。分かった？","source":"V01","start":19.43,"end":24.06,"scene":"ほかのアイドルに会いに行く話になって","emotion":"angry","topics":["好き","やきもち","約束"],"cue":"やきもち(?:を)?焼いて|ほかのアイドルに会いに|他のアイドルに会いに","date":"2019-01-30"},{"id":"memory-v06","text":"勉強とか、お仕事とか、なんかいろいろ大変なこととかあると思うけど、見て！ このニキビみたいなのが両方左右対称にできた私を見て！ 元気出して！ 頑張るの！","source":"V06","start":2.5,"end":18.31,"scene":"勉強や仕事を頑張る人に、顔を見せてひと言","emotion":"happy","topics":["勉強","仕事","応援","疲れた","元気"],"cue":"元気づけて|勉強頑張るから応援して|仕事頑張るから応援して","date":"2019-03-22"},{"id":"memory-v08","text":"めっちゃびっくりしたけど、でも、なんか私のことを好きでいてくれるから、お金払って来てくれたりとかするんじゃない？ そういうのとか、すごいって思う。","source":"V08","start":27.19,"end":44.12,"scene":"思いがけないところで顔を見つけて","emotion":"neutral","topics":["会う","再会","びっくり","好き","感謝"],"cue":"思いがけないところで|見つけてくれた日の話","date":"2018-04-19"}].map(line => memoryLine(line, "video"));
const videoLabel = "動画メッセージ";
const chekiLines = [{"id":"cheki-34","source":"C34","date":"2019-03-09","text":"早くバーチャルれおなつくって！","scene":"バーチャルれおなへのリクエスト","emotion":"neutral"},{"id":"cheki-22","source":"C22","date":"2018-07-16","text":"ずーっと私だけ（グループ内）みててくれてありがとね!!","scene":"ずっと見てくれたお礼","emotion":"happy"},{"id":"cheki-30","source":"C30","date":"2019-01-20","text":"いっつも変なことして笑わしてくれて、ありがと♥","scene":"いつも笑わせてくれる人へ","emotion":"happy"},{"id":"cheki-01","source":"C01","date":"2017-05-09","text":"ちゃんとかってきてくれたやん。えらい♡","scene":"約束の品に、えらいのひと言","emotion":"happy"},{"id":"cheki-02","source":"C02","date":"2017-03-04","text":"なんか忙しそうで、スケジュール合わんねぇ…（><）","scene":"なかなか時間が合わない日","emotion":"neutral"},{"id":"cheki-03","source":"C03","date":"2017-07-08","text":"あつくてへばってしまうね〜","scene":"暑さにへばった夏の日","emotion":"neutral"},{"id":"cheki-04","source":"C04","date":"2017-05-13","text":"っしゃー!! 私の方がぶす〜!!!","scene":"ツアーファイナルの変顔対決","emotion":"happy"},{"id":"cheki-05","source":"C05","date":"2017-08-19","text":"なんか男らしくなったね!!","scene":"雰囲気が変わったね","emotion":"shy"},{"id":"cheki-06","source":"C06","date":"2017-07-17","text":"最近パスつけて物販来んねー（笑）","scene":"物販のパスの話","emotion":"neutral","lean":1},{"id":"cheki-07","source":"C07","date":"2017-08-27","text":"おめでと♡ 誕生日おいわいできてよかったよ〜♡","scene":"誕生日をお祝いできた日","emotion":"happy"},{"id":"cheki-08","source":"C08","date":"2017-08-26","text":"ドスコイ!!とか言ったけど…会社名か!?","scene":"「ドスコイ」のひと言から","emotion":"neutral"},{"id":"cheki-09","source":"C09","date":"2017-09-02","text":"めっちゃいつか会えそうじゃん!!!","scene":"またどこかで会えそうな予感","emotion":"happy"},{"id":"cheki-10","source":"C10","date":"2017-09-02","text":"ワンチャン今日もパスで入れそうwww","reading":"ワンチャン今日もパスではいれそう","scene":"今日もパスで入れそう？","emotion":"happy"},{"id":"cheki-11","source":"C11","date":"2017-10-03","text":"このポーズ、ユリヤンレトリーバー!!（笑）","scene":"おそろいのポーズ","emotion":"neutral"},{"id":"cheki-12","source":"C12","date":"2017-09-18","text":"いろいろとおえらい方なんだね…!!!","scene":"意外な一面を知って","emotion":"neutral"},{"id":"cheki-13","source":"C13","date":"2017-10-29","text":"本当にだれか分からんクオリティw","scene":"仮装の完成度にびっくり","emotion":"neutral"},{"id":"cheki-14","source":"C14","date":"2017-10-21","text":"私の論文、たのしみすぎる!!","scene":"れおなについての論文","emotion":"happy"},{"id":"cheki-15","source":"C15","date":"2018-01-21","text":"名古屋までうれしすぎるのに、この表情…","scene":"名古屋まで会いに来てくれた日","emotion":"neutral"},{"id":"cheki-17","source":"C17","date":"2018-06-06","text":"CD買いながらも、もらってたんやw","scene":"CDを買った話のつづき","emotion":"neutral"},{"id":"cheki-18","source":"C18","date":"2018-03-18","text":"いつもナゾの立ち位置だよねw 話しやすいけどさ!!","scene":"いつもの立ち位置","emotion":"happy"},{"id":"cheki-19","source":"C19","date":"2018-06-30","text":"アップルウォッチ？ めちゃうらやましい…","scene":"腕時計に目が留まって","emotion":"shy"},{"id":"cheki-20","source":"C20","date":"2018-06-11","text":"なんのガッツポーズなの（笑）おもろい","scene":"二人のガッツポーズ","emotion":"happy"},{"id":"cheki-21","source":"C21","date":"2018-08-05","text":"（笑）私、いつもたのしそうすぎるw","scene":"楽しそうに写った夏の一枚","emotion":"happy"},{"id":"cheki-23","source":"C23","date":"2018-08-26","text":"オールスターズ めちゃきんちょーした…","scene":"オールスターズの緊張","emotion":"neutral"},{"id":"cheki-24","source":"C24","date":"2018-08-11","text":"このTシャツ、しゃべるな！って意味？","scene":"Tシャツに書かれた言葉","emotion":"neutral"},{"id":"cheki-25","source":"C25","date":"2018-09-15","text":"いつもおもしろい動画作ってくれてありがとよ!!","scene":"面白い動画を作ってくれる人へ","emotion":"happy"},{"id":"cheki-26","source":"C26","date":"2018-09-02","text":"本当仕事できそうな感じ、ズルいw","scene":"仕事ができそうな雰囲気","emotion":"shy"},{"id":"cheki-27","source":"C27","date":"2018-12-02","text":"早くおしごとで一緒になりたいなあ…","scene":"いつか仕事で一緒に","emotion":"neutral"},{"id":"cheki-28","source":"C28","date":"2018-10-08","text":"動画つくるのうますぎて見習いたいw","scene":"動画づくりのお手本","emotion":"happy"},{"id":"cheki-31","source":"C31","date":"2019-02-11","text":"チョコたべてね♡","scene":"名古屋でチョコのひと言","emotion":"neutral","lean":1},{"id":"cheki-32","source":"C32","date":"2019-01-26","text":"そのまがおぐあい！！（笑）","scene":"チェキに写った真顔","emotion":"neutral"},{"id":"cheki-35","source":"C35","date":"2019-06-22","text":"めっちゃ上手だったー!!","scene":"オフ会での「上手だった」","emotion":"happy"},{"id":"cheki-36","source":"C36","date":"2019-06-02","text":"私の可愛さ分析した？w","scene":"可愛さの分析、できた？","emotion":"shy"},{"id":"cheki-38","source":"C38","date":"2019-08-02","text":"わたしめっちゃ悪いかおｗ","scene":"「悪いかお」で写った一枚","emotion":"happy"},{"id":"cheki-39","source":"C39","date":"2019-07-15","text":"私の前説どうだった？","scene":"前説の感想を聞いて","emotion":"neutral"},{"id":"cheki-40","source":"C40","date":"2019-07-20","text":"今年は私の夏になったー？","scene":"今年の夏を振り返って","emotion":"happy"},{"id":"cheki-41","source":"C41","date":"2019-08-18","text":"怖い話はすごくキライ！","scene":"怖い話は苦手","emotion":"neutral"},{"id":"cheki-42","source":"C42","date":"2019-08-24","text":"お金はらって来たwww","scene":"チケットを買って会いに来た日","emotion":"happy"},{"id":"cheki-43","source":"C43","date":"2019-08-31","text":"一緒におしごとしたいな！","scene":"四周年に想像した、一緒のお仕事","emotion":"neutral"},{"id":"cheki-44","source":"C44","date":"2019-08-27","text":"HAPPY BIRTH DAY〜！ 当日にあえてうれちい♡","scene":"誕生日当日に会えて","emotion":"happy"},{"id":"cheki-45","source":"C45","date":"2019-10-06","text":"私のうで？ なんでスキなのwww","scene":"「うでが好き」って？","emotion":"shy"},{"id":"cheki-46","source":"C46","date":"2019-09-07","text":"あの人と話、合いそう（笑）","scene":"話が合いそうな人のこと","emotion":"happy"},{"id":"cheki-47","source":"C47","date":"2019-11-16","text":"体こわしすぎ！ 大事にしてっ！","scene":"体を大事にしてほしい日","emotion":"neutral"},{"id":"cheki-48","source":"C48","date":"2019-10-20","text":"頭がいい人の方がスキ！","scene":"好きなタイプの話","emotion":"shy"},{"id":"cheki-49","source":"C49","date":"2020-01-04","text":"お金はらって来てエライぞっ!!","scene":"会いに来てくれたごほうび","emotion":"happy"},{"id":"cheki-50","source":"C50","date":"2019-12-14","text":"肉離れまでして…よくがんばってくれたね!! 泣","scene":"けがをしても頑張った姿に","emotion":"neutral"},{"id":"cheki-51","source":"C51","date":"2020-01-19","text":"ぐれんげうたうのムズいけど、たのしかった♡","scene":"歌合戦で歌った曲","emotion":"happy"},{"id":"cheki-52","source":"C52","date":"2020-01-11","text":"このピッタマスク 私らも愛用!!","scene":"同じマスクを愛用","emotion":"neutral"},{"id":"cheki-53","source":"C53","date":"2020-01-26","text":"きいろはあんまりにあわない…","scene":"黄色の衣装にひと言","emotion":"neutral"},{"id":"cheki-54","source":"C54","date":"2020-01-25","text":"フードかぶり珍しいスタイル","scene":"めずらしいフード姿","emotion":"neutral"},{"id":"cheki-55","source":"C55","date":"2020-02-15","text":"まさか過去問もってくるとはw","scene":"持ってきた過去問にびっくり","emotion":"neutral"},{"id":"cheki-56","source":"C56","date":"2020-07-19","text":"アベノマスクつけても小顔!!","scene":"マスクをつけた顔の大きさ","emotion":"neutral"},{"id":"cheki-57","source":"C57","date":"2020-08-29","text":"メンバー生誕 全通めざそー！","scene":"メンバーの生誕祭を全部回ろう","emotion":"neutral","lean":1},{"id":"cheki-58","source":"C58","date":"2020-09-10","text":"今年なぜか日焼けしちゃった…","scene":"五周年、日焼けの話","emotion":"wave"},{"id":"cheki-59","source":"C59","date":"2020-09-20","text":"なんかこの写真、おめめぱっちし（笑）","scene":"写真の中のぱっちりした目","emotion":"neutral"},{"id":"cheki-60","source":"C60","date":"2021-01-31","text":"新年のライブは毎年きてね！","scene":"毎年会いたい、新年のライブ","emotion":"neutral","lean":-1},{"id":"cheki-61","source":"C61","date":"2021-04-03","text":"本当に1番か〜?! だとしたらうれしい♡","scene":"本当に一番？","emotion":"shy"},{"id":"cheki-62","source":"C62","date":"2021-07-23","text":"こまちもりあがりをしたよ!! うける!!","scene":"並んでダブルピース","emotion":"neutral","lean":1},{"id":"cheki-63","source":"C63","date":"2021-10-31","text":"生誕全通?! えらいね うれしいよ!!♡","scene":"生誕祭を全部回ったの？","emotion":"happy"},{"id":"cheki-64","source":"C64","date":"2021-09-04","text":"そんな顔してないw ふつうにびっくり顔！w","scene":"変顔のつもりがびっくり顔に","emotion":"neutral"},{"id":"cheki-65","source":"C65","date":"2022-03-19","text":"生誕は全員分ちゃんときてよ？♡","scene":"みんなの生誕祭で会う約束","emotion":"neutral"},{"id":"cheki-66","source":"C66","date":"2022-04-30","text":"けいおんはやっぱ神だよね〜♡","scene":"好きな作品の話","emotion":"neutral"},{"id":"cheki-67","source":"C67","date":"2022-05-06","text":"え！ 全部変だよ!!","scene":"変わったところの話","emotion":"neutral"},{"id":"cheki-68","source":"C68","date":"2022-05-14","text":"ゲームとかするのいがい!!","scene":"ゲームをするって意外！","emotion":"neutral"},{"id":"cheki-69","source":"C69","date":"2022-05-22","text":"卒業ってやっぱりさみしいよねー…","scene":"卒業の話をした日","emotion":"neutral","lean":1},{"id":"cheki-70","source":"C70","date":"2022-06-08","text":"変なとこ、よさでもあるよ！♡","scene":"変なところも、いいところ","emotion":"happy"},{"id":"cheki-71","source":"C71","date":"2022-07-24","text":"虫事件なつかしいw 今日はおらんかった","scene":"なつかしい虫事件","emotion":"neutral"},{"id":"cheki-72","source":"C72","date":"2022-08-06","text":"TIFには色んな思い出あるよね〜…","scene":"TIFでの思い出","emotion":"neutral"},{"id":"cheki-73","source":"C73","date":"2022-08-28","text":"（昨日）おたん生日おめでとー！ 幸せな1年にしてね♡","scene":"一日遅れの誕生日祝い","emotion":"happy","lean":-1},{"id":"cheki-74","source":"C74","date":"2022-10-10","text":"ちゃんとふつうに来ててえらいねぇ♡","scene":"いつも通り来てくれた日","emotion":"happy"},{"id":"cheki-75","source":"C75","date":"2022-12-07","text":"真実の愛、もっと伝えてください（笑）","scene":"愛をもっと伝えてほしい日","emotion":"shy"},{"id":"cheki-76","source":"C76","date":"2023-02-18","text":"昔からたーくさんかわいがってくれてありがとう！","scene":"昔からの応援にありがとう","emotion":"happy","lean":1},{"id":"cheki-77","source":"C77","date":"2023-01-14","text":"次の道進んでてえらい！","scene":"次の道へ進む姿に","emotion":"neutral"},{"id":"cheki-78","source":"C78","date":"2023-01-03","text":"勉強えらすぎ！合格？しますように！","scene":"勉強を頑張る人へ","emotion":"neutral"},{"id":"cheki-79","source":"C79","date":"2023-03-04","text":"卒業しても応援しててね!!","scene":"卒業後も応援の約束","emotion":"happy"},{"id":"cheki-80","source":"C80","date":"2023-02-27","text":"うーん…健気でがんばりやさんかな","scene":"どんな人かと考えて","emotion":"shy"},{"id":"cheki-81","source":"C81","date":"2023-02-19","text":"6年ってあっというま…ありがとうね、沢山！","scene":"六年分のありがとう","emotion":"neutral","lean":1},{"id":"cheki-82","source":"C82","date":"2023-03-18","text":"卒論たのしみにしてるけど…かんたん？","scene":"卒論を楽しみにして","emotion":"neutral"},{"id":"cheki-83","source":"C83","date":"2023-03-12","text":"もしもソロイベする時はぜったいきてね♡","scene":"いつかソロイベントで","emotion":"happy"}].map(line => memoryLine(line, "cheki"));
const videoByDate = [...videoLines].sort(byRecordingDate);
const chekiByDate = [...chekiLines].sort(byRecordingDate);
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
  const label = line.kind === "cheki" ? chekiLabel : videoLabel;
  return label + " · " + line.scene + (line.dateLabel ? "（" + line.dateLabel + "）" : "");
}

function MemoryPicker({kind, current, choose}) {
  const video = kind === "video";
  const title = video ? "動画" : "チェキ";
  const label = title + (current ? "を選ぶ" : "を日付で選ぶ");
  // One source video can have several separately selectable passages.
  const keyOf = line => video ? line.id : line.source;
  const options = (video ? videoByDate : chekiByDate).map(line =>
    (0,r.jsx)("option", {value: keyOf(line), children: [line.dateLabel, line.scene].filter(Boolean).join("　")}, keyOf(line)));
  if (!current) options.unshift((0,r.jsx)("option", {value: "", children: "選んでください"}, "empty"));
  return (0,r.jsxs)("label", {className: "memory-picker", children: [
    (0,r.jsx)("span", {children: label}),
    (0,r.jsx)("select", {"aria-label": label, value: current ? keyOf(current) : "", children: options,
      onChange: event => {
        const choice = event.currentTarget.selectedOptions[0];
        if (choice.value) choose(video ? videoLabel : "チェキ " + choice.value,
          title + " · " + choice.label, video ? choice.value : undefined);
      }})
  ]});
}

function extraRoomReply(message, memory, inMeet, videoId) {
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
    const index = videoId ? videoLines.findIndex(line => line.id === videoId) : (memory.nextVideoIndex ?? 0);
    if (index < 0) return null;
    memory.nextVideoIndex = (index + 1) % videoLines.length;
    return quoteReply(videoLines[index]);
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

// Only predefined replies are indexed here. Visitor text stays in the current room.
const continuedLines = {"oneBowl":["happyTeeth","一杯いけるんだ！　じゃあさ、最後のひとくち、ちょうだい。","一杯かあ。わたしもね、言うだけなら三杯いける。"],"manyBowls":["happy","え、そんなに？　ちょっと待って。わたし先にお水もらっとこ。"],"notSpicy":["neutral","そっか。じゃあ、辛くないの頼んで、ひとくち交換しよ。"],"noSharing":["angry","えーっ。今のひとくち、結構たのしみにしとったのに。"],"sharing":["happyTeeth","やったあ。あ、待って、ひとくち大きくてもいい？"],"boast":["shy","いや、わかんない。言ってみたかっただけ。"],"spice":["happy","辛いもの好き、一緒じゃん！　でもね、カレーだと急に弱いの。"],"noodles":["happy","つけ麺ね！　あのさ、最後のスープ割りまでが楽しみじゃない？"],"hairShort":["shy","あ、気づいた？　ここ、ちょっと内巻きなの。どう？","ね、短いとさ、ついこのへん触っちゃう。似合っとる？"],"hairLong":["shy","長いの、落ち着くんだよね。ねえ、毛先まで見える？","ロングにしたよ。今日はまっすぐ。どうかな？"],"hairChoice":["happyTeeth","ストレートが好きなんだけど、ショートもいいよね。ね、どっち派？"],"shortFan":["shy","ショート派なんだ！　じゃあ、しばらくこのままにしよっかな。"],"shortOther":["happy","ショート派かあ。じゃあさ、ちょっと短くしてみる？"],"longFan":["shy","やっぱロング？　なんか、そう言うと思った。"],"both":["happy","両方ってずるい。うれしいけど。普通にうれしい。"],"detail":["shy","そこ見てくれたの？　ちょっと、もう一回言って。"],"eyes":["shy","目？　え、そんな近くで見んで。笑っちゃう。"],"smile":["happyTeeth","笑った顔？　それ言われたら、また笑っちゃうじゃん。"],"flower":["happyTeeth","赤いお花、目立つよね。後ろの方からでも見つけられそう？"],"bow":["shy","リボンね。ちょっと曲がってない？　大丈夫？"],"berryFirst":["happy","最初に食べるんだ！　じゃあ最後、わたしのいちご狙わんでね。"],"berryLast":["happy","最後までとっとく派ね。わたし途中で我慢できんくなりそう。"],"riceFill":["happy","あ、それいいね。半分こにしよ。わたし、のり巻く係ね。"],"stillSleepy":["neutral","まだおふとんのなか？　わたしも。あと五分だけね。"],"today":["neutral","うんうん。で、そのあとどうなったの？","え、ちょっと待って。そこ、もうちょっと聞きたい。"],"worked":["neutral","そっか、今日もお仕事だったんだ。おつかれさま。もうおうち？"],"home":["happy","おかえり。じゃあさ、ちょっとだけ、わたしとしゃべってこ。"],"onWay":["wave","まだ帰り道かあ。気をつけてね。おうち着いたら、またね。"],"retry":["neutral","んー、そこ、ちょっとわかんなかった。もうちょっとだけ教えて？","うん、聞いてるよ。どんな感じだった？","あ、待って。今の、もうちょっと聞いてもいい？"],"quiet":["neutral","うん。今はここで、ちょっとゆっくりしよ。"],"cryTrain":["neutral","帰りの電車でかあ。楽しかったぶん、急にさみしくなっちゃうよね。"],"bittersweet":["neutral","うれしいのと、さみしいのと、両方あるよね。うん。"],"treasure":["happy","あー、いいなあ。思い出して、またちょっと笑っちゃうね。"],"sadAfter":["neutral","そっか。帰ってからも、ずっと大事な日だったんだね。"],"listening":["neutral","うん、聞いとるよ。急がなくていいからね。","そっかあ。続き、ゆっくりでいいよ。"],"nextStep":["happy","えらい。ほんとに。ちゃんと次に進んでるじゃん。"],"quiz":["happyTeeth","あ、これならいけそう。と思ったけど、答え聞いてもいい？"],"missed":["neutral","そっか、行きたかったよね。今日、どの曲いちばん聴きたかった？"],"song":["neutral","ああ、その曲かあ。どこがいちばん好き？"],"songPart":["happy","そこね！　次に聴いたとき、そこだけもう一回聴いちゃいそう。"],"noIdeas":["neutral","うん、無理に思い出さなくてもいいよ。今日はのんびりしよっか。"],"virtual":["happyTeeth","え、ほんとに作ったの？　ちょっと待って。これがわたし？"],"virtualTime":["shy","そんなに時間かけてくれたんだ。ねえ、どこがいちばん大変だった？"],"virtualYes":["shy","えー、なんか照れる。ね、ちゃんとわたしっぽい？"],"virtualCraft":["happyTeeth","そこまで見て作ってくれたんだ。すごい。ほんとに、ありがとね。"],"virtualPlan":["wave","じゃあ、できたら教えてね。たのしみにしとく！"],"virtualVoice":["shy","声かあ。自分の声ってさ、聞くとちょっと恥ずかしいんだよね。"],"pose":["angry","待って、わたしだけ変な顔してない？　そっちもちゃんとやってよ。"],"poseAgain":["happyTeeth","ふふっ、今の顔！　それはずるいって。もう一枚撮ろ。"],"gratitude":["shy","こっちが言いたかったのに。いつもありがとね。ほんとに。"],"longTime":["neutral","ね。数字で聞くと長いのに、思い出すと、あっという間だね。"],"study":["happyTeeth","えっ、やったじゃん！　ちゃんと報告しに来てくれたの、うれしい。"],"studyLater":["neutral","そっか、まだこれからかあ。じゃあ、わたしも一緒にどきどきしとく。"],"promise":["wave","よし、約束ね。あ、次はこっちから手振るから、見つけてね。"],"cheerBack":["happyTeeth","うん、頑張って、頑張って！　終わったら、どうだったか教えてね。"],"liveSeat":["happy","そんな後ろからも振ってくれてたんだ。何色だった？"],"fanLove":["shy","えー、そういうこと急に言うじゃん。……うれしい。"],"memoryPhoto":["neutral","その一枚、大事にしてくれてるんだね。どんな顔して写ってた？"],"reflect":["neutral","そっかあ。今、どのへんを思い出してた？","うん。今の話、もうちょっと聞いてもいい？"],"archiveLaugh":["happyTeeth","ちょっと、なんでそんなに笑うの。わたしまで笑っちゃう。"]};
const replyKeys = new Map();
for (const [key, [, ...lines]] of Object.entries(continuedLines)) {
  for (const line of lines) replyKeys.set(line, key);
}
for (const topic of originalTopics) {
  topic.lines.forEach((line, i) => replyKeys.set(line, topic.id + i));
}

function continuation(memory, key) {
  const [emotion, ...lines] = continuedLines[key];
  return {emotion, text: chooseCareLine(memory, "reply-" + key, lines)};
}

// The first choice is also a useful way to discover that a quote can be answered.
const followUpPrompts = {
  "cheki-34": ["作ったよ！", "今、作ってるよ"],
  "memory-v04": ["僕も好きだよ", "こちらこそありがとう"],
  "memory-v06-b": ["頑張るね", "終わったよ！"],
  "memory-v11": ["あっという間だったね", "こちらこそ"],
  "cheki-81": ["あっという間だったね", "ありがとう"],
  "cheki-78": ["合格したよ！", "まだ勉強中"],
  "cheki-20": ["何のポーズだろう？", "もう一回！"],
  virtual: ["そうだよ！", "時間かかったけどね"],
  virtualTime: ["声が一番大変だった", "表情かな"],
  virtualYes: ["うん、そっくり", "声を頑張ったよ"],
  meal0: ["一杯が限界かな", "二杯いけるよ", "辛いの苦手"],
  oneBowl: ["どうぞ！", "あげないよ", "そんなに食べられるの？"],
  noodles0: ["北極！", "つけ麺かな"],
  hairChoice: ["ショート派", "ロング派", "どっちも！"],
  hairShort: ["似合ってるよ", "毛先がかわいい"],
  hairLong: ["似合ってるよ", "前髪が好き"],
  praise0: ["笑った顔", "目が好き", "全部！"],
  berry1: ["最初に食べる", "最後にとっておく"],
  rice0: ["鮭がいい", "梅干し", "ツナマヨ"],
  worked: ["もう家だよ", "まだ帰り道"],
  pose: ["やったよ！", "もう一枚撮ろう"]
};

function conversationalReply(message, memory, hairStyle, outfit) {
  const input = message.normalize("NFKC").replace(/\s+/gu, "").replace(/[。!！?？…〜~笑w]+$/u, "");
  const last = memory.lastTurn;
  const say = key => continuation(memory, key);
  const is = (...keys) => keys.includes(last);
  if (!input || memory.support || /^(?:動画メッセージ|チェキメッセージ|特典会でもらった言葉|(?:チェキ)?C\d+|手を振って|笑って|照れて|うるうる|むくれて|話題を変えたい|おやすみ|アンコール)$/iu.test(input)) return null;

  // The scene on screen resolves otherwise ambiguous answers like 「できたよ」.
  const archive = followKeepsake(input, memory);
  if (archive) return archive;
  if (/辛いもの|辛い物/u.test(input) && !is("meal0", "noodles0", "noodles1")) return null;
  if (/悲し|泣きたい|つらい|寂し|さみし|落ち込|しんど|助けて|不安|こわい|怖い|もう無理|つかれ|疲れ|休みたい|話を聞いて/u.test(input)) return null;
  if (/^(?:れおな(?:ちゃん)?[、は]?)?(?:ロング(?:ヘア)?とショート(?:ヘア)?|ショート(?:ヘア)?とロング(?:ヘア)?|髪型)[、はだと]*(?:どっち|どちら)/u.test(input)) return say("hairChoice");
  if (hairStyle === "twintails" && /^(?:れおな(?:ちゃん)?[、は]?)?(?:今日の|その)?(?:ツインテール|ツインテ|ついんてーる)(?:[、もがは]|似合|かわい|可愛|好き|いい|にした|だね|どう|$)/u.test(input)) return say("detail");
  if (/^(?:れおな(?:ちゃん)?[、は]?)?(?:髪(?:の毛)?(?:を)?(?:切った|変えた)|ショート(?:ヘア)?にした|ロング(?:ヘア)?にした|今日の髪型|その髪型|髪短くなった)/u.test(input))
    return say(hairStyle === "twintails" ? "detail" : hairStyle === "short" ? "hairShort" : "hairLong");
  if (/^(?:やっぱり?|僕は|今は|私は|れおなは)?ショート(?:ヘア)?(?:派|がいい|の方|のほう|が好き|も好き|かな|好き|いいね|似合|かわい|可愛|だね|が似合|も似合|に一票|$)/u.test(input))
    return say(hairStyle === "short" ? "shortFan" : "shortOther");
  if (/^(?:やっぱり?|僕は|今は|私は|れおなは)?ロング(?:ヘア)?(?:派|がいい|の方|のほう|が好き|も好き|かな|好き|いいね|似合|かわい|可愛|だね|が似合|も似合|に一票|$)/u.test(input))
    return say("longFan");
  if (is("hairChoice","hairShort","hairLong","clothes0","praise0","shortFan","shortOther","longFan")) {
    if (/^(?:セーラー服|ブレザー|メイド服|ステージ衣装|(?:その|今日の)?[Tt]シャツ|その衣装|今日の衣装)/u.test(input)) return null;
    if (/どっちも|どちらも|両方|ぜんぶ|全部/u.test(input)) return say("both");
    if (/目元|瞳|^目|おめめ/u.test(input)) return say("eyes");
    if (/笑顔|笑った|口元|えがお/u.test(input)) return say("smile");
    if (outfit === "stage" && /花|はなかざり/u.test(input)) return say("flower");
    if (outfit === "tshirt" && /ピンク|イラスト|プリント|絵柄/u.test(input)) return say("detail");
    if (outfit !== "sailor" && outfit !== "tshirt" && /リボン|りぼん/u.test(input)) return say("bow");
    if (/髪|毛先|前髪|似合|レース|袖|スカート|フリル|襟|色が|かわいいよ|可愛いよ|見えるよ/u.test(input)) return say("detail");
  }
  if (is("meal0","oneBowl","manyBowls","noodles0","noodles1","spice","notSpicy","sharing")) {
    if (/そんなに|食べられる|食べれる|ほんとに|無理でしょ|いけるの|いけるん/u.test(input)) return say("boast");
    if (/苦手|無理|食べられない|食べれない|食べない|0杯|ゼロ|辛くない/u.test(input)) return say("notSpicy");
    if (/(?:一|1)杯|いっぱいが|半杯/u.test(input)) return say("oneBowl");
    if (/何杯|[2-9二三四五六七八九十]杯|[にさんよご]はい|いくらでも/u.test(input)) return say("manyBowls");
    if (/^つけ[麺め]|つけめん/u.test(input)) return say("noodles");
    if (/^(?:北極|ほっきょく|好きだよ|辛いの好き|大好き|うん、好き)/u.test(input)) return say("spice");
    if (/^(?:あげない|だめ|ダメ|いやだ|やだ|拒否)/u.test(input)) return say("noSharing");
    if (/^(?:どうぞ|いいよ|あげる|はい、|いいけど|うん|もちろん|一口|ひとくち|半分こ)/u.test(input)) return say("sharing");
  }
  if (is("berry1")) {
    if (/最初|はじめ|先に|一番に|真っ先/u.test(input)) return say("berryFirst");
    if (/最後|あとで|後で|とっとく|残す/u.test(input)) return say("berryLast");
  }
  if (is("rice0") && /しゃけ|鮭|さけ|こんぶ|昆布|梅|ツナ|たらこ|明太|おかか|塩|高菜/u.test(input)) return say("riceFill");
  if (is("morning0","morning1","morning2") && /眠い|ねむい|布団|ふとん|まだ起き/u.test(input)) return say("stillSleepy");
  if (/^(?:今日[はも]?|さっき|今)?(?:仕事|しごと|お仕事|バイト)(?:だった|でした|終わった|おわった|が終わった|してた|してきた)/u.test(input)) return say("worked");
  if (is("worked")) {
    if (/電車|帰り道|帰るとこ|まだ|帰宅中|いまから|今から/u.test(input)) return say("onWay");
    if (/うん|着いた|帰った|家|おうち|そうだよ/u.test(input)) return say("home");
  }
  if (is("study1") && /(?:答え|たす|ひく|かける|[+=×÷]|何でしょう)/u.test(input)) return say("quiz");
  if (/^(?:就職|転職|進学|復職|入学)(?:が決まった|できた|した)/u.test(input)) return say("nextStep");
  if (/(?:公演|ライブ|チケット|ツアー).*(?:外れた|落選|当たらなかった|行けなかった)/u.test(input)) return say("missed");
  if (is("missed") && input.length < 24 && !originalTopics.some(t => t.match.test(input))) return say("song");
  if (is("song") && /サビ|メロ|歌い出し|歌詞|落ちサビ|イントロ|最後/u.test(input)) return say("songPart");
  if (is("photo0","photo1","photo2","pose") && /変顔|おもしろい顔|変な顔|真顔/u.test(input)) return say("pose");
  if (is("pose","photo0","photo1","photo2") && /やったよ|もう一枚|もう1枚|もう一回|撮れた/u.test(input)) return say("poseAgain");
  if (is("hello0","hello1","return0","return1","home") && /したよ|行ってきた|買った|遊んだ|見つけた|あったよ/u.test(input)) return say("today");
  if (is("retry","today") && /^(?:特にない|なんでもない|何でもない|思いつかない|忘れた)/u.test(input)) return say("noIdeas");
  if (is("retry","today") && /^(?:うん|そう|そうなんだ|そうなの|まあね|それでね)$/u.test(input)) return say("listening");
  return null;
}

// Offer one real archive entry only on a match. Never pass off someone
// else's cheki as the visitor's own or interrupt a reply with autoplay.
const linkedMemories = [
  [/TIF|ティフ|東京アイドルフェスティバル/iu, "cheki-72"],
  [/バーチャルれおな|ばーちゃるれおな/u, "cheki-34"],
  [/ガッツポーズ/u, "cheki-20"],
  [/ダブルピース/u, "cheki-62"],
  [/変顔/u, "cheki-64"],
  [/名古屋/u, "cheki-15"],
  [/関係者席/u, "memory-v11"],
  [/卒業|引退/u, "cheki-69"],
  [/新年|年明け/u, "cheki-60"],
  [/生誕祭/u, "cheki-65"],
  [/誕生日/u, "cheki-07"],
  [/会えなかった|久しぶりに会/u, "memory-v10"],
  [/試験|勉強|受験/u, "memory-v06"],
  [/夏フェス|夏のライブ/u, "cheki-40"],
  [/ずっと応援|昔から|何年も通/u, "cheki-76"]
];
function suggestedKeepsake(memory) {
  if (!memory.momentText || memory.support || memory.momentPaused ||
      !["reflect", "continue"].includes(memory.momentPrompt)) return null;
  const setting = [memory.details?.place, memory.momentText].filter(Boolean).join("、");
  const link = linkedMemories.find(([pattern]) => pattern.test(setting));
  return link && (chekiLines.find(line => line.id === link[1]) || videoLines.find(line => line.id === link[1]));
}

// Follow an actual quote with a clearly credited, original line.
// A quote button, expression change or new conversation replaces the previous cue.
function followKeepsake(input, memory) {
  const last = memory.lastTurn;
  const say = key => continuation(memory, key);
  const is = (...ids) => ids.includes(last);
  const quoted = last?.startsWith("cheki-") || last?.startsWith("memory-");
  if (/(?:バーチャル|ばーちゃる)れおな.*(?:できた|作った|つくった|完成した)/u.test(input)) return say("virtual");
  if (is("cheki-34","virtualPlan")) {
    if (/まだ|これから|作ってる|つくってる|作るよ|つくるよ/u.test(input)) return say("virtualPlan");
    if (/作った|つくった|出来た|できた|完成|作れた|つくれた/u.test(input)) return say("virtual");
  }
  if (is("virtual","virtualTime","virtualYes","virtualCraft","virtualVoice")) {
    if (/声|音声|しゃべり|喋り|読み上げ/u.test(input)) return say("virtualVoice");
    if (/時間|かかった|かけた|大変|年か|か月|日間|苦労|頑張った/u.test(input) && !is("virtualTime")) return say("virtualTime");
    if (is("virtual") && /そう|うん|もちろん|わかった|だよ|れおなだ/u.test(input)) return say("virtualYes");
    if (/髪|表情|衣装|会話|顔|動き|口|ポーズ|プログラム|全部|ぜんぶ|そっくり|似てる|っぽい|頑張った|がんばった|うん/u.test(input)) return say("virtualCraft");
    if (/どういたしまして|ありがとう|ありがとね|よかった/u.test(input)) return say("gratitude");
  }
  if (!quoted) return null;
  if (is("cheki-78","cheki-82","cheki-14","memory-v06-b","memory-v06")) {
    if (/まだ|これから|勉強中|結果待ち|試験前/u.test(input)) return say("studyLater");
    if (/受かった|合格した|書けた|終わったよ|提出した/u.test(input)) return say("study");
    if (/やってみる|がんばる|頑張る/u.test(input)) return say("cheerBack");
  }
  if (is("cheki-20","cheki-04","cheki-11","cheki-32","cheki-38","cheki-64","cheki-30") &&
      /変顔|なんの|何の|ポーズ|真顔|顔して|もう一回|もう1回|撮ろ/u.test(input)) return say("pose");
  if (is("memory-v04","memory-v03","memory-v01","cheki-61","cheki-75","cheki-22") &&
      /^(?:わたし|私|僕|ぼく|俺|おれ|こっち|れおな(?:ちゃん)?)?(?:も|が|のこと|は|こそ)?(?:ずっと|ほんとに|本当に|普通に|一番|いちばん|もっと|大|超)*(?:好き|すき|推してる|推しだよ)/u.test(input)) return say("fanLove");
  if (is("memory-v11","memory-v10","cheki-76","cheki-81","cheki-69","cheki-72") &&
      /長かった|あっという間|あっというま|[0-9一二三四五六七八九十]年|早いね|懐かし|なつかし/u.test(input)) return say("longTime");
  if (is("cheki-60","cheki-83","cheki-65","memory-v06-b","memory-v10","cheki-79") &&
      /約束|行くよ|いくよ|行きたい|もちろん|会いに行く|応援するよ/u.test(input)) return say("promise");
  if (/^(?:いや|いえ|ううん|うん|こちらこそ|こっちこそ|こっちも|僕も|私も|ずっと|いつも|、)*(?:ありがと|有難う|感謝してる)/u.test(input) ||
      /^(?:こちらこそ|こっちこそ)$/u.test(input)) return say("gratitude");
  if (/^(?:あはは|ふふ|ははは|うける|おもしろい|面白い|笑った|笑っちゃった)/u.test(input)) return say("archiveLaugh");
  if (/^(?:そうだね|懐かしい|なつかしい|覚えてる|覚えてるよ|あの日のこと覚えてる)(?:ね|なあ|よ)?$/u.test(input)) return say("reflect");
  return null;
}

function momentDetails(text) {
  const seat = text.replace(/横浜アリーナ/gu, "").match(/(?:[一二三四五六七八九十0-9]+階(?:席)?|アリーナ|スタンド|上手(?!に|だ|く)|下手(?!に|だ|く)|最前(?:列)?|最後列|後方)(?:の|で|、)?(?:いちばん|一番)?(?:前(?:の方)?|後ろ(?:の方)?|後方|真ん中|右(?:側)?|左(?:側)?|[一二三四五六七八九十0-9]+列目)?/u);
  const place = text.match(/(?:日本)?武道館|横浜アリーナ|東京ドーム|中野サンプラザ|野音|豊洲PIT|TIF|名古屋|大阪|福岡|札幌|仙台|渋谷|新宿|赤坂|幕張メッセ/u);
  const item = text.match(keepsakeDetail);
  const detail = {};
  if (seat) detail.seat = seat[0].replace(/[での、]$/u, "");
  if (place) detail.place = place[0];
  if (item) detail.item = item[0];
  if (/帰り(?:の電車|道|に).*(?:泣|涙)/u.test(text)) detail.feeling = "帰りに涙が出た";
  else if (/さみし|寂し|泣いた|泣いちゃ|切な|せつな/u.test(text)) detail.feeling = "さみしかった";
  else if (/うれしかった|嬉しかった|楽しかった|たのしかった/u.test(text)) detail.feeling = "うれしかった";
  return detail;
}

function rememberMore(input, memory) {
  if (!memory.momentText || memory.momentPaused) return null;
  const details = memory.details || {};
  const question = /覚えて|おぼえて|なんだっけ|何だっけ|だっけ|話したっけ|教えて|[?？]/u.test(input);
  if (question) {
    const recall = /座って|何階|どの席|席は|どの辺|何列|どこから/u.test(input) ? details.seat :
      /どこ|会場|場所/u.test(input) ? details.place :
      /何色|振って|振った|持って|持ってた/u.test(input) ? details.item :
      /気持ち|どんな感じ|帰りは/u.test(input) ? details.feeling : null;
    return recall ? memoryResponse("detail", recall) : null;
  }
  if (!["reflect","continue"].includes(memory.momentPrompt)) return null;
  const extra = momentDetails(input);
  if (memory.lastTurn === "liveSeat" && /^(?:赤|青|白|緑|黄色|紫|オレンジ|ピンク|水色)(?:色)?(?:だった|だよ|だね|だっけ)?[!。]*$/u.test(input)) {
    extra.item = input.replace(/(?:だった|だよ|だね|だっけ)?[!。]*$/u, "") + "の光";
  }
  const say = key => continuation(memory, key);
  if (/訂正|じゃなくて|違って/u.test(input)) {
    Object.assign(extra, momentDetails(input.split(/じゃなくて|訂正|違って/u).pop()));
  }
  if (!Object.keys(extra).length) return null;
  memory.details = {...details, ...extra};
  memory.momentPrompt = "continue";
  if (extra.feeling) {
    if (/電車/u.test(input) && /泣|涙/u.test(input) && /嬉し|楽し|うれし|たのし/u.test(input)) return say("cryTrain");
    if (/嬉し|楽し|うれし|たのし/u.test(input) && /泣|寂し|涙|さみし/u.test(input)) return say("bittersweet");
    return say(extra.feeling === "うれしかった" ? "treasure" : "sadAfter");
  }
  if (extra.seat && /後ろ|後方|最後列/u.test(extra.seat) && !memory.details.item && /ペンライト|サイリウム/u.test(memory.momentText)) return say("liveSeat");
  const phrase = extra.seat || extra.place || extra.item;
  const scene = [memory.details.place, memory.details.seat, memory.details.item].filter(part =>
    part && part !== phrase && !phrase.includes(part)).join("、");
  return memoryResponse(scene ? "scene" : "lookingForward", scene ? scene + "、" + phrase : phrase);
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

const memoryLines = {"prompt":"うん、話してくれてありがとね。そのときのこと、今思い返すとどんな感じ？","photo":"その一枚を見返すと、どんな気持ちになる？","stay":"うん、さっき話してくれたね。今日は、もうちょっと一緒にいよっか。","again":"さっきの話、もう少し聞いてもいい？","together":"今はその続きを話したい？　今日は、ここで一緒にいるだけでもいいよ。","detail":"うん。さっき、教えてくれたよね。","scene":"そっかあ。なんか、景色が浮かんできた。","lookingForward":"その日、いちばん楽しみだったのって何？","gentle":"話してくれて、ありがとね。無理に思い出さなくていいからね。","opening":"来てくれてありがとう。今日はどんな話しよっか？","invite":"うん、聞きたい。ライブでも、ふとしたひとことでも。今、いちばんに浮かんだのはどんな場面？","loss":"会えなくなってから、ふと会いたくなるときってあるよね。今、思い浮かんだ場面があったら聞かせて。","listen":"うん、聞くよ。今日はどんなことがあった？　話したいところからでいいよ。","keepListening":"そっか。もう少し聞いててもいい？　いちばん心に残ってるところ、聞かせて。","acknowledge":"うん、話してくれてありがと。もう少し話したくなったら、続きも聞かせてね。","pass":"うん、また話したくなったときでいいよ。今日はここで、いっしょにひと息つこっか。","school":"卒業おめでとう！　今日までおつかれさま。いちばん思い出に残ってることって、なんだろう？"};

// Only the fixed response goes to the audio player. Even on replay, the
// visitor's words are a separate, display-only part of the message.
function memoryResponse(key, excerpt) {
  return {emotion: "neutral", text: memoryLines[key], excerpt};
}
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
  const lonely = /(?:寂し|淋し|さみし|さびし|恋し)(?!く(?:は)?ない)|会いたくな(?:る|った)|また会いたい/u.test(text);
  const invite = /^(?:(?:あの|自分の|私の|僕の|わたしの|ぼくの)?思い出(?:の話)?(?:を)?(?:ひとつ|一つ|1つ)?(?:だけ)?(?:話したい|話すね|話していい|聞いて(?:ほしい)?|きいて)|思い出をひとつ)$/u.test(plain);
  const recall = /(?:さっき|さきほど)(?:の|話した|伝えた)(?:話|思い出|こと)|(?:私|僕|わたし|ぼく)の思い出(?:を)?(?:覚えて|思い出して|聞かせて)|(?:思い出|あの話)(?:の)?(?:続き|つづき)|何(?:を)?(?:話した|覚えてる)/u.test(plain);
  if (/^(?:さっきの(?:話|思い出)|この(?:話|思い出)|(?:私の)?思い出)(?:は|を)?忘れて(?:ほしい)?$/u.test(plain)) {
    delete memory.momentText;
    delete memory.details;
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

  // Don't echo a frightening incident as an invitation to relive it.
  if (/(?:暴行|暴力)(?:を)?(?:受け|され|振るわれ|ふるわれ)|(?:襲われ|殴られ|おそわれ|なぐられ)(?:た|そうになった)|(?:怖い|こわい)思いをした/u.test(plain)) {
    delete memory.momentPrompt;
    return memoryResponse("gentle", "");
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
    const details = memory.details || {};
    if (details.feeling || details.seat) {
      const scene = [details.place, details.seat, details.item].filter(Boolean).join("、");
      const detail = scene || knownMoment;
      return memoryResponse("stay", details.feeling && !detail.includes(details.feeling)
        ? detail + "、" + details.feeling : detail);
    }
    const reminder = knownMoment.split("、").find(part => keepsakeDetail.test(part) && part.length >= 10) || knownMoment;
    return memoryResponse(chooseCareLine(memory, "moment-recall", ["again", "together"]), reminder);
  }
  if (missesArtist && !memory.momentPaused) {
    memory.momentPrompt = "tell";
    return fixed("loss");
  }
  if (knownMoment && !memory.momentPaused && memory.momentPrompt !== "tell") {
    const more = rememberMore(text, memory);
    if (more) return more;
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
    memory.details = momentDetails(text);
    memory.momentPrompt = "reflect";
    const photographed = /(?:写真|チェキ).{0,14}(?:撮った|撮れた|撮ってもらった)|(?:撮った|撮れた)(?:写真|チェキ)/u.test(text);
    return memoryResponse(photographed ? "photo" : "prompt", excerpt);
  }
  if (["reflect", "continue"].includes(memory.momentPrompt) && knownMoment) {
    delete memory.momentPrompt;
    if (/笑ってた|変顔だった|ピースしてた|真顔だった/u.test(text) && /チェキ|写真/u.test(knownMoment)) return continuation(memory,"poseAgain");
    if (/そのチェキ|その写真|見返し|見返す|部屋に飾|大事にし/u.test(text) && /チェキ|写真/u.test(knownMoment)) return continuation(memory,"memoryPhoto");
    if (/ただ聞いて|聞くだけ|黙って|言葉にならない/u.test(text)) return continuation(memory,"quiet");
    if (/[？?]/u.test(text) || /作った|できた|ショート|ロング|バーチャル/u.test(text)) return null;
    return fixed("acknowledge");
  }
  if (memory.momentPrompt === "listen" && /^(?:うん|はい|えっと|それでね|そうなの|あのね)[。!…]*$/u.test(plain)) {
    return continuation(memory, "listening");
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

const recordedReadings=new Map([["いつもナゾの立ち位置だよねw 話しやすいけどさ!!","いつも謎の立ち位置だよね。話しやすいけどさ！"],["来てくれてありがとう。今日はどんな話しよっか？","来てくれてありがとう。今日はどんなはなし、しよっか？"],["一杯いけるんだ！　じゃあさ、最後のひとくち、ちょうだい。","いっぱいいけるんだ！　じゃあさ、最後のひとくち、ちょうだい。"],["一杯かあ。わたしもね、言うだけなら三杯いける。","いっぱいかあ。わたしもね、言うだけならさんばいいける。"],["両方ってずるい。うれしいけど。普通にうれしい。","両方ってずるい。うれしいけど。ふつうにうれしい。"],["そこ見てくれたの？　ちょっと、もう一回言って。","そこ見てくれたの？ ちょっと、もういっかいいって？"],["まだおふとんのなか？　わたしも。あと五分だけね。","まだおふとんのなか？　わたしも。あとごふんだけね。"],["まだ帰り道かあ。気をつけてね。おうち着いたら、またね。","まだかえりみちかあ。気をつけてね。おうち着いたら、またね。"],["そこね！　次に聴いたとき、そこだけもう一回聴いちゃいそう。","そこね！　次に聴いたとき、そこだけもういっかい聴いちゃいそう。"],["ふふっ、今の顔！　それはずるいって。もう一枚撮ろ。","ふふっ、今の顔！　それはずるいって。もういちまい撮ろ。"],["そんな後ろからも振ってくれてたんだ。何色だった？","そんな後ろからも振ってくれてたんだ。なにいろだった？"],["その一枚、大事にしてくれてるんだね。どんな顔して写ってた？","そのいちまい、大事にしてくれてるんだね。どんな顔して写ってた？"],["その一枚を見返すと、どんな気持ちになる？","そのいちまいを見返すと、どんな気持ちになる？"]]);
const recordedReonaLines={"こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？":["line-215ead9335e2c3f1.mp3","AAAAAAQ5VVxcXEUHACNQXFNcXFIpAAAAAAAAAAAAAAAAAAANEhQAABRDRiAlJxw4LiAAAAAIEgoABUpcXEYIAB4/AAASRlAvABtJQhsADDxCTE1ZXFEtCQAAAAAAAAAAAAAAAAAAAAAAEh1TXFxcWkwuACVVWFZSS1FRVE8PBCRZXFxcQgMjJy0ZJxwAAAAAQEsxAA==","-----oonnnnn-iiiiiiia--------------aaa--uuuuoooooi---iii-iiiooi-ii--uuuu-iiee-iiiaaaaaaa-----------------aaaiiiiii-ooaaoonnaai-iiiiii-iiiaaa----naa-"],"急がなくて大丈夫。のんびり話せる時間って、いいね。":["line-f4f447506af00949.mp3","AAAPJS48WSQzVlxXTC4AEQ0AACQvDAAmQUFJVTEdRlxcTioAECkbAAAAAAAAAAAAAAAAAAAATFxcXFxLXFxCXE0kGylHUUxFLiEeVFwyW1wcHj4tAAAVNzc7QjcSAAAAQUtHQS8BAAAAAAQqRVpcWVpSS0pFREVFPzMfAAAAAA==","--iiioooaaaaaa-uu--eee-eaaaaiiiiooo-ooo---------------ouuuuonniiiiiaaaaaaaaeeeeuuuii--iaaannn---nnnne------eeeeiiieeeeeeeee----"],"窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。":["line-6cf49997b7a6f1bb.mp3","AAAjT01CK1xcVFlYVkYkACg9BwpITU1VVB8DJzI3Ozw6PlNcXFxcXFw6FwAAAAAABkRcM1xcXFRcXFlLHhQADERNHB8oAAcUNS9HEQc7V1tRT1FVLwcfREJBRUxNSEdAOz5LS0QgAAAAAAAAAAAAAEFQTxkVOVZUUD0mLjIkWVVTOAAYRR4ABB1VXFE0IiYnKD9RVlUpAAAA","--aaaaooooooooo-aaaaeeaaai-iiaaiiiiiiiiiiii-----iiiiiuuunnoooo-uuooii-iaauuuuuuuuaauuoooooiiiiiieeeeee----------eeeaaauuaaaaaaiiin-noo--uuuuuuuiiiiiio---"],"えっ、ちょっと照れちゃうね。……でも、ありがとう。":["line-be059e55f6c433b3.mp3","AAAlRVxcPAQAAAAAAAAAAAAAAAAAABomUVwwAAAAGxQAAQsXIDcqABJSXFpOPkBFSko9FwAAAAAAAAAAAAAAAAAAACA8PjQ2MzIsJR8cGBUVHBkhQCEFXFw1AAZcXFxcTCgNAAAAAA==","--eeeee---------------nnnnn---no--eeeee-eeaaauuuueee---------------eeeeeeeeeeooooooooaaaii-iaaooooo----"],"ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。":["line-2088dfe55d1414a1.mp3","AAAsUSc2XFsSAAAAAAAAAAAAAAAAAAAAAAAAAAAAGD05LzI5TFxcXFwZCSMxEg0YLjczMjYaK0NEQTJCRRlcXFxPTRdSQSQAAABQRCMAAAAAAAAAAAAAAAAAAAAdQkJLXFxBKB8rUVJCABpLKApHRxRcXD5BTTs2OD5FPRgAAAAA","--uuuuuuu---------------------uuuuooooooaa-uuuaaaaaooooaaaauuuuuuunnnna---nnn---------------aaauuuueeeiii-ioooooaaaaaaaaaaeee----"],"急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。":["line-1963ab43039d38e4.mp3","AAAAAAAAAAAAAAAAAAAHEkVcWlNaWlhDR1pXXFxZQlxcUkJcXBlWSwUAF0BcXFxYNhgAAAAAAAAAAAAAAAAABxIYHFxcE01aT0ZORhdPXBA2OQABKj85NS8oJycsNUdMSjYWAAAAAAAAAAAAAAAAAAAAAAAYNUsbACVcR1ZWHRBMT1FSTCQAABQtOD1BPzceAA==","--------------uuuuuuiiiiioooeeeeeaaaeeuuu-oooooooo-------------oooooooaaaaaaaaeeee--eooooaaaiiaaaaa-----------------aaaa-onoaaaeeeaann--eeeeeeee-"],"ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。":["line-7395dc5ac6eb7605.mp3","AAANRlw9H1E6CAAAAAAAAAAAAAYDAAAAAAAAAg0LGRUaISgbICxQVltcXFxcXDkAAAAAAAAAAAAAAAAAEC4mQ1E+ExRDOTUwLS8tNUhWUSAAITglAABcXFwTAAAAAAAFAABcXE4JDzxERT8tChIeACNcQ1xcUlU1ACgoCQwZVTs1XFZBFwAAAAA=","--uuuuuuuu---------n--------nnnnnnnnnaoiiiieeee-------------eeeeeiiaaaaaaaaiiiii-iio--oooo-----o--oiouuuuiiiiiu-uueeeaaa-eaaaiiiiiunn----"],"それ、いいね！　なんだか次の一歩が楽しみになってきた。":["line-f45ac6f5e441234c.mp3","AAAJGi8oRVVcXFwtBAAAAAAAAAAAADJcXFxcXFhRVlVYWFI/GQAAAAAAAAAAAAAAAAAAH0xVXFVbRlMqAyZHGgAXLU4xNFxXV1hbWUcSAAATXEhPVw8RO0xWXFgzOThUVlNSWVpKRkVDJgAAEVMaAB0AAC1MSEQ4KQ8AAAAA","--ooooooooee----------eeeeiiiieeeeeee--------------eeeeeeeee-naa-uuuuiiioooooi--iooaaaaaaaaoooiiiiiiiiiiaa--nne-e--iiiaaaa----"],"笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。":["line-2fcd94e708deae3a.mp3","AAAcVVw7IkRGTEM+KQAAAAo4JgAADCo4SVBcXFdcPgcnLzg6NztGTEhAKgMAAAAAAAAAAAAAAAAAAAAUUFxcXFxcUUwWID1bKQATT1RKSThPTSpKV1BTUSU7SDEODFxcVzcAIC8rNDcqBAwtKR4SAAAA","--eeeaaaooooo---nnn--neeeuuaaaeeeeaaauuuuee----------------eeeooiiiiiioon-noiiiiooooooiiiaaaauuuue-eaaaii-iaaii---"],"もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。":["line-884b3b1731c362e9.mp3","AAAwXFxTTUhDPCkWAAAAIh9AQ0xUNgAcSVxcXEghHRw6GQdYWw1TXFhZVVFXWkEOAAAAAAAAAAAAAAAAR1hWVEgcABRLSktWWlxWTTcKAAAAAAAkTkQEAChTW1xcPgMQXEhcXBMASFlcWU0ZAAtNHg==","--oooooooooo---ooooooo-aaaaaiiiiuuuuiiiiaaaaoooo------------oooooo-oaanneeeeee-----eee--onouuu-uuuuue-eeeiii-iia"],"むう。おやつの最後のひとつ、どうやって分けようかな。":["line-69568e5bd6823d24.mp3","AAAAAAAAAAAAAEZbXFxcXFxZTUpLOyIJAAAAAAAAAAAAAAAAAAAABERQVFxUHwAQGFBcVUUwGh9KVVxKDk1WU01JMQ8AACNPNAAGGTJGVVQzIwAAAAAAAAA+UVxcXFwuAA5cWUZAPgoAF0dKS0otAAMzOUFFQUJGRUQ4IQAAAAA=","----------uuuuuuuuuuuuuu----------------uoooaa-auuuuoooooaaiiioooooo--iio-oouuuuuu-------uuuooan-nneaaaa-aeeeoo--oaaaaaaaaaa----"],"休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。":["line-14d6976c180d6061.mp3","AAAGG0xcXCYFBUZcXFxcXFxUC1xcXFwrIEI3J0UvKSQtMDdLRhkAAAAAAAAAAAAAAAAAAAAAAAAAGTRGT0c3UU86UkMaEDJNDTdRUVNRTEM5QlNXW0sLAAAAAAAAAAcXPwEAEFY8LEstAChLFAApT1xaUUhAJwVAPz03JhAQCwAAAA==","--uuuuuuuueeiiooooooaaiiiiiiiaaaaaoooo-------------------aaaaaaannaiiiiuuuiiiiiiiiiaaaa-------aaa--onoaaa-eee-uuuuuiie-eeuuuu-----"],"やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。":["line-938763035030427c.mp3","AAARJTY4OikKAAAAAEJcXFxcXFxWWUEMABUNQDsGAAABIDw+HERVUUZERlBQWFxcXCYABAQAAAAAABcXABRGUzIjMjZAXEgJAC5VUDYeIkJDLwYADTZcPUJcTCISAA86Rks6CQAAM0RGRUVPRTkaAAAAAA==","--aaaaaaa----annnooooooo-ooooo---oonniaaaaaooooooo--------oo-uuuoooiiiaa-aaaaeeeeeu-unnnuuiii-iieeei--inneeeeee----"],"おかえり。今日もおつかれさま。ひと息つくところから始めよっか。":["line-55cec1f9e4d2d8ee.mp3","AAAADQAACwsRCgsNEQ4KEw4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9cXFxcW1xcXFxaKgIRIAAAJ1xcSlxZIRVDUVRcXEsSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADEBYFABRcXFxVCxAtKQAYKgAGQTkAKDEADDFDMjMjAAsRGhwcFxYdIhokL0lNS0xOTT8FAAAAIUZFFQAAAA==","---o--oooaaaaeeei-----------------------------------iiiooooooooo-oo--uuaaaeeeeaaaaaa------------------------aaa-iioooiiii-iu-uuu-uo-oooooo-aaaaaaaaaaaiiiieeee----onaa---"],"またね。残りの時間も、穏やかに過ごせますように。":["line-28c92e9987fede5d.mp3","AAAAAAAAAAAAAAAAAD5EQAkAIz5BTU5PSlJMMwIAAAAAAAAAAAAAAAAAAAAAAEZcPQgAIFxcXFxcXFxbTSMfXDMFAB1FRUlISktPU1xcRzIVAAAAAAAAAAAAAAAAAAAAAAAAACFaOQpMVVtQRjcDAA0jN0FHQScVGyhIFR9WRRQVOExQUU1ELBQWIFRaVVBLS1NcXFxcQhAAAAAAAAAAAA==","-------------aaaa-aaaaeeeeee------------------eooo-ooooiiiiiiooooo-iiaannoooooooo-------------------ooooooooaa--aaaaaaiiiiiiuuooooeeeeaaaaauuuooooooiiii--------"],"あれ、ちょっとうるうる。優しい言葉って、じんわりするね。":["line-dee9540ced29d562.mp3","AAAAAAAAAAxDNy5EXFxcTikAAAAAAAAAAAAAAAAAAAAAAAAAAAgzGlxGAAAAABY3NhwAM1xcN1xcXFxcQ1FOLwAAAAAAAAAAAAAAAAAAAAAAAT8zLS5USzY7NENcXBMAJEIAGlInAEJNNAAAAAAZPjAXAAAAAAAAAAAAAAAAAAItG0xWUE5RXFNFWS0xKTwiSkxRW1xcQgsAAAAAAAAAAAAAAAA=","-------aaaaaaaeee--------------------eeeeo----onno-ooooooouuuuuu------------------uuaaaaaaaiiii-io-ooo-aaa----nnnn--------------eeeeinnnaaiiiiiuuuueeeee------------"],"ほっとしたら、目がうるんじゃった。……ありがとう。":["line-85ae8e8663681af8.mp3","AAAKAAAAADVcSTYVABVcXDtQRz8qAQAAAAAAAAAAPlxNM1lSOyISRDlZXFVNPStNNAAAAA1AOSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXIUNJRBtcWQ0APVxcXFxQOBYAAAAAAAA=","--o----nnooi-iiaaaaaa---------aaaeeaaaauuuuuunnna---anna------------------------aaaiiiaaa-aooooooo------"],"ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。":["line-b43e0dbae0fec32a.mp3","AAAAAAAAAAAAAAAgLA4AABpcPkJYXDtcXFxcJwApWBEADRVPWU5AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASlxQQy0TAAMKNzxFFTlcXEwJXFxcLAAAAAAAAAAAADoqAAAAACNcXCdcXEcAAAAAIEcvBUhRTkxKQzs6PjIYQkNNQAEbSjIvMzxCSlBRU1dcVzgXAAAAAAAAAA==","-----------oon--nnoooiiiinnn-ooo-oouuuuu-----------------------------uuuuuu--uuunnnaaiiiooo---------uu----uunnuui----eeaaaaoooiiiioooooe-eaaaaaaiiiieeeee-------"],"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。":["line-f217bb7e97e0b352.mp3","AAAcJ1VcXEQODUhcXFdTTjs6Py4AAAAAGUsuCklLQERATFZcXFxUQywSDg4WFhAPP0hKSUMzAAAxOjctLSkfCgEXSVNMPBAADCUjFQAAAAAAAAAAAAAAAAAACQ9cXFxcWU4+JAALMFtSUU9PSykAAD1QUUobDgsAHj84FQAAABZRTkEjAAAAAAArUlxcWlhaXEkkGwASXFw0U0lRWEsbAAAA","--iiiiiiiaaaaaaaaaaa----ioooeeeeeeeeeooooooooooouuuuue--eaaaaaaa-auuuuu-uuuu--------------unnnnoooao-ooooooooo--oeeeeee-uuue---iiooo-----ooooooooeni-iieuuuuooo---"],"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。":["line-a00629e86068b0a9.mp3","AAAeQyMAHEhcMghUXDRZXCMAABNFXFxXFgAACzowIzxJXFxcPB8AAAAAAAAAAAAAFy0ADT1QUU5KTUYWKiIAAAAnP0M/ORsQAAAAAAAAAAAAAAAAAA0ACkw0BxJZOgcAADBcXFxFDgAVOiEAAAAAAEpCQkVCSFJVQgkAAAAAUFxbNgcAAAAAAAAABhQTAAAtSUA2ODZTW1dUUVJcXDNcXEJcXEg3OC85WlRJJAAAAAAALkBHS0xLQjobAAAA","--iio-ouuuuuiiiii--iiiuui--iiiaaaaaaaa----------aa-ooaaaoooooo---iiaaaan-------------n-naaaaaaa--aaaaii-iaa-----nnuooooooo----nnnee-------eee--euuuooiioooooonnniiiiiiiiiiio-----nnnaaaaaa---"],"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。":["line-17a94e7c459e98a0.mp3","AAAmJBwyOThCRjYcIDsrAA1LFxBGRVtTHQRSXFwTAAAAAAAAAAAgICVJMzdPOAYSXEMGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuNC4DAEBcXFxcXFczBwAAAAAAAAAAAAAAAAAAAAAAFUxcXFA/Rj03Oz5JV1xQJQkATFwkABAWTkIHAAAAAAAAAAARPUtAEwAbOSQAOTYRMTMqKyspRkxSXFMSCjFcXFxZU0xNUFRcTRUAAAA=","--oooooaaaaaiii-iieeuuuue-eeee--------aaaiiiaaaaooo-----------------------ooo--aaaeeeeee-----------------eooooiiiiiioooooi-iio-oouuu--------uuuui-iio-ooooaaaaaaaaiaaauuoooooooiiii---"],"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。":["line-bdd0a895d561ab9f.mp3","AAA4XFxcXFxcWEk3L0NcTzxPS0tDNBYrVVNPSCkSEUVBNAkzKRYSREpRXCoOCAA2NDAtJzFDTVBHRk5UXFwwAAAAAAAAAAAAAAAAAAAAADs2CEJZJkxcKwBKXFxVRUpMRUBFS01MQjlDUUxBQCZLVTAAAAAAAAAAAAAHDhoAIlxNJy8ySDooHxcXMkNPXFxXGQAAAA==","--iiiaaaaaaaauuuuuiiiiiieeennniiioooaaaaaaaaau-eeeeoooiiiiooooo----------------ooooaaaaa-aaaaiiioooooooooooneeeee---------eee-eeuuooiaaaauuuooooo---"],"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。":["line-64c4a6af46f2b3fe.mp3","AAAEHVxcXFxNPjsyMi4sIAAEJFpcXFxBAiI4UD88MQEKIQohXFxUXDYaNktLUVxUFQAAAAAAAAAAAAAAAAAAAAAAAAAAPlo5ABFcVk1IOjxGUiUAAAASV0dUW1xGOTAYHh1LT1tOMEw4PEJMUU40BQAAAAAAAAAAAAAAAAAAAAAAAAAAACRNS0xFNRwfMk9PRkROVToMFVJcXFApAAAAAA==","---ooooooooooooo--iiiiii-iiiooo-ooouuaaaeeeaaaaaa--------------------aaa-oooaaaaauu---unuuiiiaaaaauunnneeeeeeeee---------------------eeeooaaaauuuiiii-aaaaii----"],"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。":["line-cccab3993ab10602.mp3","AAAfLQALGAApOyg9MyIxTE1cXDMLAAAAAAAAAAAAAAAAAAAAAAAXNyRAUjg+OQ0sGh9AVlxcXFo2FTlUAAAAEEQ+QUNRTzwKAD1cUS4AAAAAAAAAAAAAAAAAAAAAAAAAAAAMEwdLVlFPRykbLUZGNi8eCVEsHD9LR01AJAAAAAAAAAAADR1YM1NRVlweClooN1xcXBQjTFxJQj9cXFxcXFxKAgAAKEk3Jw0AAAA=","--oo--o-uuaaeeeaaaaaa-----------------aaaaaaoooooiiaaaoooooo---nnouuuuui-iiie---------------------eeeiiooaaauuiiiiiieaaaaaaa--------aaauuiooooooooooooooaaannnaaeo---nnnaa---"],"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。":["line-84d6061fc42e68f5.mp3","AAAAL0xHPzgsKxwAAAAAAAAAAAlOUlVWU0hHNiEdAAVLSChPTFxcXFxcQRQAAAAAAAsnOVxcLRMSMD8/OjU3SEsQAAAAGjYeLD1HXFxZWTgCAAAAAAAAAAAABhEcKhUTKkJJRjsSABYmKig0Mg0RIDlJVFc0GkZcXEUcAAAAAAAAAAAAAAAAAAAADiZFLTtTXFxcWVY/CAA7TlVLLA8OEig5OjQEABkoPEIwDA5FIgANMFJbW1xQJyAAADxcXFlcXFQ9FgAAAA==","---uuuuuunn--------nnnnooooeii-iieuuuuuooooo-----ooooiiiaaaaaaaaai---iooeeeeeeeo----------ooooooouuuue-eaaaaaaauuuuuuuuuuuu---------------nnnniiiuunnoo-oeeeeeeeuuoo--aaaiiiiie-euuiiiiii--ieeeeeeee---"],"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。":["line-3a15375c70fa613b.mp3","AAAAAAAAAAAAAAAAAEhZWE5IKTwxAAAQNCMAAAAAAA1QVFlWTUg6JREAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcNFwzDFpcXFROSUEfABczPUNLMQALQgUQQD9GVE8aT1JINy0xO01XVlZPRTMNAAAAAAAAAAAAAAAAAAAAAgAAFRNWXFlRSz1FRkdGPzYuJCAAAA02VFVXXFxcXFw7XFxcXFxcXEEIAAAAEEtBCQBCPy5cXFU/GQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEVxcW1xTGgAONBkADSVAUUQUAAdCSE5OS09YXFxbXFM9JxwAAAAA","-------------ooonnnna--auu-----nnnnnnnnee---------------------------eeeeeeuuunnoo-oooaee-eeeeeuuuueeuuoooooooeeeee------------------eeooooooooaaaaooo--oooiiiiiiiiiiiiioooi---iioo-ueeeeeeee----------------------eeiooii-iii-uuuuuu-iiieeeiiiioooooo----"],"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。":["line-beac0fda834db336.mp3","AAAiXFxcNVJcVVVXUzQAACc+XFxcXFlcWEk7LwAAADFRNwcAAAAAAAAAAAAAACovEQAACzxHTE9QUUc8IgAAAAAAMkMnAAAAAAAAAAAAAAAAAAAAES8/XFw0DEBJCAU3PgABCUs/EkVcT1xaCgBPXFotAQAAAAAAAAAPKkJJSQsORDoDE0hRL0xGUVdGIQoLAAdAR0xQU01NXFRcXFxXKAAAAAA=","--aaauuuuaaaaa--iiiiooonnaaa---aeee-----------eee--aaneiiiiii-----nna---------------aaaaiiaaaaauu--uuuuuiiiuu-uooo--------ooooooiii-aaaaaaiiaaau-uuuuuuaauuooooo----"],"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。":["line-1549cde088c9f335.mp3","AAAAS1xcXFxcV0hASVNUTkUzIhAAJD4aACJDSU9WVFY9JjREBwAgOkdNVVZcXD46RUAzTlxZWVJVSzwpGAAAAAAAAAAAAAAAAAAAABkLACBcRAAAEwsAAA0bKRkdXE0MAAY4Ky8bAAAAAAAAAAAjR09UVFdTO1JTOywxEAAAAAAAAAAAAAAISFhcXFxJXFxYWlxbV1xcXFxJIhxDXFxcTSo2O0BZV0s6GBMfOk9ZWU0yOzs1MzAnREdDQDAdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","---iiiiiiiiieeeeeeee-eee-ooaaaooooooi-iaanniiiiiiiiiiiiiooooo---------------oo-iii--ou--uiiuuuuu-uuuuu--------uuuuooonnniiii----------iiaaaiieeeeooooaaiiiaaaaaaaiiiooooooooaaaaoooiiiiiooooo------------------------"],"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。":["line-f1c9d62c3700b10a.mp3","AAAzXFxcXFxcXEwpAA0oLyUlIkJFUlZCKgsAHywZBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKHhMAPFxYO0Q+RlxYSUs5CgAaOkkIVVxcST4rOS4lABhGWVZUDhZLQT9cVCQAAAZRUUIHE0ZDPUI2JAAAAAAAAAAAAAAAADlBUU9MLBspO1xcV0tNTEBGUVhIIQEAAAA=","--ooooooooii-iiaaaiiiaaaii-iiii----------------------eee-eeeuuoiieeooo-iiiiiuuunnaaa-aaaaauuuuuuua--anneeiiiaaaa------------aaauueeeeeiiiiaaaaaaa----"],"れおなをイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。":["line-a61c8ba037dccafd.mp3","AABPXFxUTUdBPDc+PTAUACpAR1FUWlk+DicxJRkAHDMjBQYHAAAECgAAIEdcXFxEKCwEDEhPDRVJTUdCOBgpRlBTOQAsLggzNT5JXFwqAAAAAAAAAAAAAAAAAAAAAAAADzYZFVlcJFxcVlxaIRM4IgBLQjlcVkdGMhsTEjklW0sIFEQjExE2QTsgEysqAAYzRCIAAAAHCAAAAAgPXFxcXCErXFxcJw1MRCALAEc3Dkg8BEZJQCwAHiowQEc6LCpSWFFLTU5JU1VVOggAAAA=","--eeeeooooaaooo-ooiiieeeeeiii-iaaaaa---i--iioooooi-iiiiaaaaaaannaaa-aoaaaaaaoo------------------oooooooeeeeooooo-oooaaaaaaaaauuueeeeeeeoooooa-aaaa---uu---uuuoooooooooooooo-iiooo-oooo-oooaaaooooiineeeeeee---"],"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。":["line-b99b70e7336a92ca.mp3","AAAcTVxcXFxcXFlXXFxcXFxcXFUwDBJDNj5CJQA2KgAZOgkRPy0WQjsQKx8ADBIiKSkiDxAUIkNOQCwJAAAAAAAAAAAAAAAAAAANQycAH0AhACswABArPEZHR0JGPhUoREZMSFBMS0MaAAAAAAAAAAAAAAAAAAAAAD1WXFxcXFxbU1VWQDAYAANDTExKSkxPVExALwcAAAApLyAvLClFUVFUU1NIPzoMAyc8Nyg0LjM5UFxcXFwiAAAAAAA2SDgeAAAAAAAAAAAAAAA1SEA3NSlDHgcoMhgMPSoABztNW1xFCwM7PEFGSldSQx4AAAA=","--iiiaaaaaaaaaooooooiiiiaaae-ea-ooooooaaaaae-eeaaeeeuuuuuuuu--------------uuo-ooo-oo-oaaaiiiaaaaaaaaaoooo----------------ooooooooooeeni--iiieeeeaaaaa---aiiinnnooooiiiio-oaaaaaiiiioooo-----nnnn-----------eeeeeaaaaaaaaae-eeeeiii-ieeeeeeee---"],"話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。":["line-c78ff271692a8ca5.mp3","AAAABwoGAAAZM0ZOUUktIgIFNRoAIDs4RSEAIzw2OTdcXClcXCMAElxcUyoAAAAAAAAAAAAAAAAAAANLXFxcSkRBMgwAJj1MU1QpXFxcXFpcWTRcXC8iTFdaXFtbTURbUhsAAAAAAAAAAAAAAAAAAAAAHxkAM1w/ABNQUk5FLxQAACo7OkFFSEUkAAAAAAAAAAAAD0pcXFxcXE5QOxwXAABUXDZcXFxbTyQhETpKS1RcXEYUPCMEAAAEHhQADgsAGT46Nx4AHj5CUFlPOQkAAAAAAAAAAAAAAAAAAAAAAAAAJU5XWFFDExM7PwBGLgALCQAQUUxMTEZIVFdVOU5GSkA4MjxUUjIAAAAAAAAABxkzTzMADi1BPTUmAAkgSktJHQ1JXFwsABk8XFxOKzJFS0Y5CAYQADA/IAAAKzpIUlFGLAAAAAA=","---aaa--aaaaaiii-eee-uuuue-eeeaaaiiiaa-aaooo---------------ooiiiiiii-aaaaaannenaaaaaaaaooooiiiiiuu----------------ii-aaa-uuuuooo--ioiiiiii---------iiiiiaaaaaaa--iiooiiiiiiiiiiiaaiiee----oo-oo-uuaae-eeeeeeee-------------------eeeiiaaauu-uu-ii-iieennaaaaaauaaaaaaaa-------aiiii-iiiooo-ooiiiiinnuu-uuuuuooooooooo-uuu--aneeeee----"],"うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。":["line-6703eecd93247fd6.mp3","AAAAAAAZQko5LCEUAAUPCgAAABNVXFpcXFxcXFxcV0onAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABKUgkgXFwYDC1PQT04MiAbMUlWTkc6Fho4VVRMMwAAJzI4Nz0/QklMTU48BQAAABsoLhNDSkxIPS4OAAAAAAAAAAAcTBoFN1w/JFxcXFFAEzlcJgAbXFxcXFVVW1lXVlNRMgIRTFctBwAGP0EeST4RK1FMTlVMRT82KQAeQDk4OzMNIUg6BgAkUVxbTUJAUlxaWlxHHAAAAA==","-----uuuunnn-nnn---iiuuuuuooooooo-----------------------------------ooooooooooaaaaaaaaaaaoooooooo--aaaaaaaaaaaaa---onnaaaaaaaa--------aaaaaaiiiiaaannnn-ooooooiiiiiioo-ooooo-nneeuuaaaaaaaeenn-aaaaaaaeeee-eeiiiiiooooooo---"],"もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。":["line-03a5c97fcb9ce256.mp3","AAAAAAAAAAAAHi4CCi8qFxcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAABROXFxcXFxYXFxcXFxZOQwAAAAAAAARTlxcXFURESIRABAwQgMbTy4hTVNQUko7GixGCQATQUhcXFhSOQU9NwAFKkQ2QDIvLh0ADTMrH0I9MCEYAAAxOigGTFpcS0JIQ0dKSjcUAAAA","---------oo-ooiii--------------------------------------nnnnoooooooooaaa------aauuuuaaau-uuu-oooaaaaaiiiiie-eeiiaaii-oo-ooooooaaa-aaooooaaa--iee-iiiiiioooooo---"],"ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。":["line-e0d60f2d993da02e.mp3","AAAPHhMABD5cPyFcXEkQAAAAAAAADR4AAFxcXFwtCAAcRRYAACNRCwAhUD8AAAAAABlXXBcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGFFcXFxSQycoGQAWXFxcMwQAHD8JABVbV1AtBAAAAAEHABVUWAcUNUIUPD4GACpRFDNcW1FHOBALGwAAGz0oDQ1EKQAADFxQLAAAAAA=","--ooo--ooooeeee------ee--iioooi-iii--uuu-uuo-----nnna-------------------------aaaaaaaaia-aaaai--iio-ooooo-----o-iiiooouuuua-aeeeeeooooii--iiaaaae--eeee----"],"うん。言葉はあとでいいよ。少し静かにしてようか。":["line-1a54e560bd446e59.mp3","AAADRFxcXFxWPScYAAAAAAAAAAAAAAAAAAAAHB1QCgBRXEA2XFxXSUZBQUgiAB9cQwtFXFhTUExFREI1NDUyIAAAAAAAAAAAAAAAAAAAAAASHxwAFj9cQzUjOCktNEJcNx0tXAgYND8/Qj4vLBgAADxVU1xcTktCIAAAAAsoNzYuAAAA","---uuuuuunnn---------------nnnn-ooaaaaaaaaaaa-aoooeeeeiiiiiioooo----------------ooo-uuuuoooiiiiiiiiuuuuaaaaiii--iieeeoooo---oaaaa---"],"わかった。今日はここで、ひと息つくだけにしよっか。":["line-e7372dcfb8383d1f.mp3","AAAROUQIHUVcRAMAAAAATDscAAAAAAAAAAAAAAAAAAAABAAJEUJRXFxcXFxcXEEBACFCOQAACxVRWVQyMVxcWkcdAAAAAAAAAAAJAAAAU1xcU1hACgAiSjIABBxXGQMWXEoUVUQ2CwAxT01QVFE7HCIkHktKT04cAAAAADJDPDYAAAAA","--aaaaaaaa-----aan-----------------nnaaaooooaaa--ooo--oooooooeeeee--------e---eeiiooi-iii--uuu-uuuuuuaa-aaeeeiiiiiiiiiio----nnna----"],"そっか。話したくなったところからでいいよ。":["line-2454f82fdf1b3c32.mp3","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWIBkLAAAAACAYFQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEmSllcV08nKAIAQ1wJAB9ZXFxcWEYJAAA+OgAAPSEACUxXV1w9AR1JST1DOxMWSUlHTlxcXFxcXFNQPhIAAAAA","-----------------------oooo----nnna-----------------------aaaaaaaai--aaa-uuuuuuaa--nn--aa-oooooo-aaaaaaaaeeeeiiiiiooooo----"],"そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。":["line-efa7d964d01b1930.mp3","AAAAAAAAAAAAAAAAABAXH1FcIAAAAAAAKjguKBkAABUdHAAAHStLNy4qNTMUEhpVMwAAAAAPRCEAKisAABMIAAAkKygqKBUoLis2OklSWFdcXFwjAAAAAAAAAAAAAAAAAAAAAAowPlxcV00TABU+VldWXFxLI0BcXFxcQikXABM6XFxcUA0jU1wYAAAzV0YnMCERIlBRUlxMCgAAD0ZOORIAAAIhUFlcXEodAAAAAA==","-------------oooooo-----nnnaa--aaa--uuuuoooiiiooo----noo-ei--ii--aaaaannnnaaaeeeeeee----------------eeeeeooo-aaaaaaannnnnnniii-iiiiiooooon--nooaaaaaiiiiaa--aanee---iiioooo----"],"よかった。今は次にやること、急いで決めなくていいね。":["line-1639a4045556904b.mp3","AAAUUjwAR1pIAAAAAC08NC0RAAAAAAAAAAAAAAAAAAAALlxcXFxcXFZJJAAnMzQpVVxbWFxZSzhHGg4jMwAMNTsyIAQAAAAtJSZEXFxcQE9ZBxglR1JNTFNUMgAQAAs7ODxLVFJHQT5ETU4tAAAAAA==","--ooo-ooa----aannn---------------aaaaiaaaaa-uuuiiiiiiiiaauuuu-ooooo----oooiioiiieeeiiieeeea-u-ueeeiiiiieeeee----"],"教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。":["line-60d38eb0b3dc1e20.mp3","AAAgOiQlJlZcXBwARkEFDltJXFUQABVUUlNWN1ZVNCUtL0VcSBgAAAAAAAAAAAAAAAAAAAAQWFxcXFxcWEQfGjNWUFdbWjUCFClZXFw1IiZZUktGMhQQABJcXFdACAAMEz5GREpQPA4AAAAAAAAAADdPWVhQWVpVNwtVWFpXSSoxMyhEXFxNLBQHAAAA","--ooooiiiie-eeeeuuuue-eeeuuuuueeeeeiii---------------iiiooooaaooooooooo-iiiiiiaaaaaaaaa-iioooi-iiioooooo--------ooooooiiaaaeeeiiiiiiiiiooo---"],"おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。":["line-52877c39c50e1dec.mp3","AAAZCwAAJS0AABxTRz9ZQx8iREdPW1pJIgAAAAAAAAAAAAAAAAAAEhskABJcXFxcXEkYUk88MC0dAAARQw4EEQAsOj0aIzcAABVPVFVcXFxcXFxcW0oqAAAAAAAgGEhUXFgZAE9OJB1TLAAVUEQqJiBKOB8vHAAAQkhMWFRYXFRUUlJLPR4AAAAAAAAAAA==","--oo--oo--uuaaaeeeeaaaaaa--------------aaa-aaoooaaaeeaann--eee-i-iaaiii--aanniiiiiiiioo-----ooooooo-ooooaa-auuuuuuuuui--iaaaiiiiiaaaaa--------"],"それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？":["line-69d2555323325d53.mp3","AAAAAAAEDhscRU86XFpXVFZTKgAAEiYcABRLSAQFQk9IQ0IrRUpHJSgrKUtcUTUWAAAAAAAAAAAAAAAAAAAAABIwPy5DXFxcXEJcNQAUIRAAByhLV1dPLxg4TVJVXFw1VVIPAAALTlREDAAAABA6OTYzNDtEUlxcXFxcXFRCOTtHUFNNRkAzIhIAAA04R1FaXFpcWVxIBQAuNTY2Q01USiEAAAAA","------ooooooooeeeee--eee-iie-eeeeuuuuueeeeeeiiii----------------iiiiiiuuunne-eoo-ooooaaaaaaaaaaaana--annaa---nnneeoooooooooooooooooooaaaa--aaaaaooooooo-aaaaaaiii----"],"今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。":["line-6a77aff714267281.mp3","AAAAAAAAAAUZW1xcXFxMQjsyNi0uM0lOS1JcXFxcSVo4DDAvLzM6REpKSkY/KQoAAAAAAAAAAAAPKFIuAAAANT8tAAAdUlxcXFxUUFBTXFtaWlxcWk1KR0ZIPys9U1lYUjUEAAYGAAAAABUsAwA2HAApU1ZNXE8nGzZBTVNTUUUSAAAAAAAAOkpKRSsACyY0QTItUFhHGwAAAAAAEzxBKwAAAAA=","-------ooooooooaaaaaaaaaaaaaaaaauuuaaaaaaeeeeee---------eeee---nno--iiiiiiiioooooiiiioooooooeeeeee--ee----ee--oo-uuaaaaeeeaaaaaaa------annnn-neeeeiiiii-----nnna----"],"眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。":["line-2e360c88e2e17946.mp3","AAAWTFxcXFxcXE1ZWFBRSE9QVFNITllYJ1RQFwAAAAAAGDxRVE48IwAAAAAAAAAAAAAAADAyAAAXV1tYUy4JP1JVVVVNLQAVTlxSXFQ1AAkmU05PUEZISEtKSUxGREVPUE03BAAAAAAAAAAAAAAAAAAAAAAAAABGXFxcXFJMT1dZXFhOPysNAAAAAAAAACVQXFxcXFtcTUo8IhYQS01RU1pXQVw9C1g+ABFOVxdBVkxTT0NDSk1PTkpNUldMNRMAAAA=","--eeeuuuueeeaaaaaiiiiooouuuu-----nnnneee------------ee--oeiiiiiiaaaaaa-aaaeeii-iiiiiiiiiaaauuuuuuee--------------------eeeiiaaaaaaaaaaa-------eeeeeeeoooaaaaauuueeeeuuuu-aaeeeeeeoooiiiiioooooo---"],"明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？":["line-77c48866133b0e9c.mp3","AAAQFzosAEVcXFxcFiBcJSBcODJCQDUIEjtBT0hKVVBNWFNNJwMmQDk5QD09Ozg4P0NBKEJJRE5LSCNISTolBQAAAAAAAAAAAAAAAAAAAAAALlxQXFxOOy82Q05SUkopAAAAAAAAAAAAAAAAAAAAAAAGEzVcXFxcXFxcSAgAADhcPlwwAxgyJAAAIUpFPj8/OQ4ALiMABiZGPhkvWlFKRh4sPjAAABRKQSQAAAAAAAAABxU2SlpcXFxcUD85Pi8YLiwXPT0HDj9DSUQ+MTdPT08vAAAAAAAAAAA=","--aaai-iiaaoooooooaaaaaaaaaaaaaoooooa-aaooooooaaaaauuuuooooooooo-----------------uuuuuuaaauuuooo-----------------eeeeiiiiiaaa--nneeu-ooo--oooooooo-oo-iiinnoooooaaaa--eeee-------aaaaiiiiiiiiiaauueeeeeeeeiiiiuuuu--------"],"まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。":["line-0d0a37636b23ee1d.mp3","AAAzXFdGWFFZWT8KDwgAClw6BTJFQTQqIS81TVxcQAkAAAAAAAAAAAAAAAAzNBMSAABCXFxTVFNSU1NZVUkdEyM8Nys8T05HPRwAAAAAGCoAEU9LM1xcXFlWVlxRCgg8U1xUU1FcVkQMDSxYVk1HIhEpRTI5TUcbEQAOUFVcXFxcV0sdAAAAABkmHg0AAAAA","--aaaaaaooooii-iie-eaaannnaaeeee------------eeoo--uoonnoooooooaaaaaeeeeeee----ee-eeeiiiaannnaaauuaaaaauuuuuiiiiooooaaaaai-iieeeiiiio----nnaa----"],"うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。":["line-fe8d8aa76b3eaea5.mp3","AAApVVhcW0whAwEfRkgqBgAvQkFJRDMICzA9HgAAIC4XAD9AOkRFP0AzNSQFAAAATFhcXFlKOyQAAAAAAAAAAAAAAAAAAAAxTVZcXFxJXFxWVFVRQzo/ODlGUlZbQlFcRh8eCwEzXFdRTU9LTlFcXFxcWUQZBwAAAAAAAAAAAAAAAAAAAAAAAAAAAElRXFVEREE9PTg1Mi4gEBQVNjtAQj41KjdDS1BCJRMcXFlXOgYIMkZIRTwmEwAAAAAAAAAADQkACUJHGxkvFlxXFgM+XFkwAgA0R09TRCUWF0xcXFlVXFxcJR0hNlxcWz0EAAAAHjIwKSUIAAAA","--uuuuuua--auuui-iiiaaaaaaan--naa-aaaaaaeeenn---nnnnnnne---------------eeeeeanoooooooooooooooooiaaaa-iiaaauuuuuueeeeee---------------------eeeiiaaaaaaaaaaooooooooaaaaannnnnneiiiiaaaaii--------ii-iuuoooiiaa-aeee--oooooaaauuuiiiiiiiiiiiii----nnnaaa---"],"悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。":["line-ffc07bf4b28ee3db.mp3","AAAQFDZcTUQ7PAASTksOABA7O0NcXFlAAAAAAAAAAAAAAAAjXFxcXFxXPkVIPkMkBCpDHgBDTVVWLhcwRgYAEVEcEExcTQIAEFlDWVxcSgUAAAAAAAAAAAAZHCwAAlxWJltEARVUQwQbEgAOTkoVEFcoDVxWXFxYTEtLOwAAJ1xGUVBITVJXWlxLQD9MU0MkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","--uuuuuuua-aiaa-anaeeeee-----------eeeeaaiaaaaai-iii-iaaannnii-inaaaaa--anneeuuu---------ooo--ooooa-aee-ii-iiiaaaeeeeeeooooa--anneeooooiiioooooo----------------------------"],"今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。":["line-6e64e98defa13e6d.mp3","AAAKRFxcXFxcUjUVABJcQgwbNEE+Q0EoKCwACCw/DzU1BAUtNhs0PCsAAAEBAAAAQVxcXFxcW1AqTUsOI0pKT1tOV1cOABZYOShRVFBSSEIzKjgEBQ8xTk84BjNUPkQ+LikbR0c+PUFLTktCQEUwBAAAAA==","--oooooooooo-iiooouuuuoooo-eeiioo-oooeeee-------eeeeiaaaeeeaaaaaaaann-nnaauunnaaeee-iiiiieeeeaaiiiiiiiiaaiooooo----"],"そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？":["line-235299aa38af1489.mp3","AAALFhUNAAAAAAAAABMbJBEAAAAAAAgRJEs7XFw2OAQAQ1k+AAAAH0FHUlFIODAySFtcVR0AAAAAAAAAAAAAAAAWE1xcW1lAEU9cXFxcXFw7CVU2BxRKXFlMOycGAAAAAAA8XE1cRQcUV0IFDy8zJx4gQ1pcUTEhADFKDA5EWlw+NSMAAAANOj47PTgfAAAAAA==","--oooo-------nnna-----aaaaaaaii--iia---annannnnaaaeee------------eeeeooaoooooonnaaaoooiiiiiii-----iiiieeaaaaaooooaaaaiia-aaaauuuuaa---annnaaa----"],"来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？":["line-ddc7bac3c802a837.mp3","AAACBgAAW1UMABIQPlJUNQAAP05PUFQrT045LDMrKlFRVU5TVVpcUSwGAAAAAAAAAAAAAAAAAAAAAhtTXFxcXEA2KEtcXFxHDQsSNQYAABhDMAAAE1xcQRUAAAAAAAAAAAAAAAAAAAAOOzkAAAghJgAgVVdYXFIRTU9MPz1HWFxcV1BSV0kgAAAAAAAAAAAAAAAAAAAAAAAAAAgcRFxcU0o9Pjs7QUZMUVZcXFxcUBMNKjghLDkNAA4vNjpBQi8CAAAA","---i--iee-euuuue--eeeuuuuueeeeeeiiiioooooo----------------ooooooaaiooooooooii--inn--aaeee---------------eeo--oon-iaaaaaaeeeooooiiiiiiii-------------------iiiiiiiiiioooooaaaaiiooooaaee-eaaaaaa----"],"ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。":["line-8130688cd7ab152a.mp3","AAAAAAAAAAAAAAAAAAAMAAAtXFxcXFwQXFkjABUnGQASOEtKSkMAADZcU0ZaMwQAQlxEGQAAAAAAAAAAAAA/XFxcXFwfXFxUWVhQO1hZGhU+KgAXOEVKSyxITzdIChNCNAAQT0dPUUY/QjU6MDI6RUpPNQUAAAAAAAAAAAAAAAAAAC9WTlxcUAUUTllWU1IfACxaXAoAAFNHIzNMUEcsFTlWPVxcOwAAAAAAAAAAAAAAAD5LOCAxEwATQQ0AACVJQk5cU1lTU0Q4My8uLDg/RUxGQD46P0EsAAAAAA==","--------------i--iiooiiiiee-eea-aaaaaa--eeeuuu--oooo----------oooouuaaaaaaaaaauuuu-aaannniiuuuuuo-oooooooooaaueeeeee--------------eeeaeeaaaaaaai-ionn--noaaaaaaaaeeeuu------------nneeoo-ouu--nneeiiiiuuooooooooiiiooooo----"],"いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？":["line-3eed26dcd0d3d6bb.mp3","AAAiQ09cXFxMXCUhIy0kLlZUXFAHAB9cSlxTR0NVP0hNT1pcW0ALAAAAAAAAAAAAAAAAAAAAABtFXFxcT0Y4NUI1RUw/AxIAADVcWE5GQkJKTzkAETQ3AABIVkARAAAAAAAAAAAAFBUAPlw8Bi1MIlxbDRBcQEQ4FAAgVVBOS0s4BxQ4JB0fTlJQJwAAAAA=","--iiiiioiiooaaaaaaaaa-aaneunnnnaaaeeeee----------------eeeooaaaaaaaaa-a--ueeeeoooii-iio--oooo---------oo-oiooouuuaaaaeeaa-aiiiiiioooeeeeooo----"],"頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。":["line-096316ba37d81b8e.mp3","AAIDAAAAAAApFQAkRUJVWlpYWFNRVFZEBxItPC0lNz45ODgsAgApQkJCNAZSUVVQQgUAAAAAK0M/RUdITU1MUU1MRz9GGQAAWFxcXE0pAAAEBwoKBAAAAAAbVVxcXEAaKlxTWFRSVVVMFgAAACpQR0hISVBKIwAAKTc/OT01BAArPTw3MywsJigzQlBST0QxCgAAAAAAAAAAACNcXFwnEVxcWFhTRy0YBgMuTAUIL1tcXFZPNRcSGkZKS0tHU1gRDU8+BRVcXExcPQkRRFA9XFxcUSAALkpaSiszLjdTXFw6AAAAAChQU0s0AAAAAA==","--------aa-aaaaaaooooooaaaaaaaaaaaoo--ooeeiieeeeee----iinaiiiiiiiiaauu--uooooo---ooo-----ooooooaiooooooooi---ioooooooo--oooooo--oaaaiiooooooooeee---------eeeeaaauuaaaaa--aeeeeiiiiiiiiuuuuuuaauuuoooooooooaaaaaaaaa-iiiiiiiiiiio----nnnna----"],"いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？":["line-aec69ab7e6f7a122.mp3","AAAQNSEAAAAAAFhXUFFGQUVEHgAPJjxAMTE1Jk1MSkZCJjQ4OUJDQ0lPU087EAAAGwYAJEtAN0lFM1BSTDouKzE8SlxcW1ZLPB0AAAAAAAAAAAAAAAAAAA1LXFxcXFxcGQgqQ1JFXFxcV00KE1FOWVw3DztBCA9WXDAAAAA3Tj1JU0xGSEg+NywPO0VISVVcXFc0DAAAAA==","--iii-----nneennnii-iiaaaaannnnnaaeeuuoooooooo--oo-uuuuuaaeeuuoooooooeeeee--------------eeoonnniiiiiiiiiaannniiiiiiiiaaaaa---aaneeuoooaaaooooooeeeee---"],"気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？":["line-bc7c92e5b5708daf.mp3","AAAAAAAAAAAAAAAAAAAAAAAeMFAhWFwkAD1UQihYVUg+NjU4NR8oJDtKXFtXPywLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1cXEpJTVBJSEdHPzQhAAEAAAAAAAAAACRPXFxcSUNJPFxcXFwiABcfNk5EABFcQRdQVDNAPFZcMwMAGzw4ERRQXFxcQDMMAAAAAAAAAAAAAAAAAAAAAAAAAAANFEtBWEwAAFxcXFpZXFRNRTsjAAAAAAAAAAAAAChcR0E7O01cXFxODBMcPlRPUzlRWFxWW1whCR9MSCsAMzY5OUAyGiFGOBscOVNSU1JFQEFGST4tBgAAAAAAAAAAAAAAAAAAAAAAAAA=","-----------------iiiiiaa-aaaaaiiiaaannaaeeeeeeee-------------------------------eeeiiaaaaaaaaa----------aaaaaaaiiooooo-ooiii-iieeooooooii--iiiiiiuuunnn--------------------oooeee--ooooooooooo----------iiinnnnoooiiiiiiaaannnaeuuooooo-ooaaoooooaaaaaooooooooooo-------------------"],"緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。":["line-030851f8d0faa511.mp3","AAAMFUtcXFwqAAAoW1xSNS8UAAtNXDY2LgQAAAAqPTo3MysWEAAAAAAAGRI9HQBcXFxcXFIYCysAHztXQVVUREk5LicwSlBWUSw7QDk1MzM+RUtRUUg8HQAAAAAAAAAAAAAAAABHXBofTFxNBgAANkk7P0RBOigSAAAAAAAAAAAsSBAAAAAAIVxcXFhCXEQCGVwpHThUFgBOW1pMOyMhHAAAAEdcXFxcWA4AAAAAOklNRTIeAC1ITVxcQSoQAUdMTFBUVlJJJAAAAAAYMjEmGwkAAAA=","--iiiiiii--innoooi-iieeeu----uooooooo-----oooo-oaaiiiiii-iiaaaaaaaaaaaaaiiuuuuuooooooeee-------------eeooooaa--annaaaaaa--------aaa----iiaaiiaa-aeeeaaa-aaaooooo---uuuoonn----nnneee-oooooiii-eeeeiiiio----nnnaaa---"],"先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？":["line-969396d7e359bd6f.mp3","AAAACE05AyhcXFxSDlxcC0xcXFQYGChCQ0FCL0VWWEo0PywWM0AfOkExFQAAAAAAAAAADiAnPFxcUxoET1NUTDZPTjoTBgANQz5KVExRSzoKFk9cXExEPzcxMi8yNTQrGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKJQcAGksoRVxXUlMwEClcXFxcXFtSTVFLJTZVUFVWQkA+OjUuHTE4BQAaOj5GQyUAAAAA","---aaa-iiooooooooooooooooaaannnaaeuuooooooo--------oooooooo-inaiaaaaaa-uuuuuuuauiiiioooooaauueeee----------------------eee-eiiiiaaanniiiiiiiaaauuuaaaaaeenaaaaao-oooooo----"],"誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？":["line-8e1ca666bb2f4d62.mp3","AAAAIlRPTEdBDQ8oNwgINhoAFCA5QUAwBjQ3DgAAEFVcXFw6HgAAAAAAAAAAAAAAAAMaNi9BS0ZIQjdGWDlEPDBDMAUvRS4AABE1MzQzMDc2OklWXFE3BAAAAAAAAAAAAAAAAAAAAAAjS1pXTERDOikWHgAMTFxcXFxcXFxcXFxcXFxZWllXQAc/RwwQPlI+SEU3O00zBUBETVVZVlxVCABcURQNSDwAEEtRRzATAAAAGU8wBwAAADhKRVFINxEAAAAA","---aaaeeeeaaaaaoo-ouuuuuuuaa--aeeeeee-------------eeeeeoonnnnooiiii-iia--annaannnnaaaee-----------------eeeeoooaaii-iioooiiiiiiiiieeeaaiioooooooooeeeeeaaaaaaana-nnaaoo-oooooo---oooa---annnaaa----"],"人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。":["line-582db9f98cd94275.mp3","AAADAAAKXFxcXFxcXFxbXDsGODYACCVCOEErGTU6BhEkMCIzQEZPVlNRSjskIzhJTUM3PyASESsfAAAAMzpQTUNNNTowLDE8R0U9JQEAAAAAAAAAAAAAAAAAAAAKHDdVXFxZXFxcWVIeFTBTTkUsGh4QACNMKighQQ86VVVcXFxWUEgzABVGQSZPW0hST1BCNzg1MDdCMEYxDSAcHCYoJBwUBwAAAA==","-----iioooooooiiiioo-ooooooaaaaaaaaaaiieeeeiiiiaaiiuuiiii---neeaauooooooooee----------------eeeeeooouuuuuiiiiaaaau-uuooiiiiaaaaaenoo-oooooiiuuuuooooooaiiaaaaaaoooo---"],"自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。":["line-8f7d09d26ea6982d.mp3","AAAOKDgzNjcxPVJZVlNHXFxSLzc4KUEsTFxcVkhKP1xLGhQyOzNcXFw/BAAAAAAAAAAAAAAAAENDQlxcXEYHAA48PjwzJiEjLSEACR9AIRQ6WFxcT1pcNy5DPkRERUVOShQPAgAbPzk4QURPTElQT1g6AAAAAAAAAAAAAAAAAAAAAA45WVxcXFw8Ag4yOgcRTUNJXFoeUzkOEQAjUj4kQEA4NTAqLA4HFiIkEQ9ASko7BAc2OTQnCSY2MTQ3ODYzJQ4AAAA=","--iiiiiiiiiinnaaaaaaaaiiiiooonnaaiiiiiiaaa-------------aaaaoooo-iiiiaaaaoo-ooooouuoooaaaeeeiiiiiaau--eeeeiiiiioooo----------------oooooooo-ooooooooaaeeeii-iaaauunnooooooaaaaoooe-eeeeeaaaeeeeoooo---"],"今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？":["line-e52f06c797b78639.mp3","AAALF1RaXFVOQDQiAAApPk1JS0AEAExQUFM5FhYsP086AAAANzQ6Qi8xMz5OUVxcUy0AAAAAAAAAAAAAAAAAAAAABhhDXEpcXFxcXFxWTlJBOQQAQktaVlxcXFI3AxMFAAdFTE5LUVNUT1lLUlMtAAAAAAAAAAAAAAAEJlBcXFpcXFxaLQATPFlcVk5GDQAkO1lRKhYVAgAzOQARVi4CFkAVJjstAAooOjo8QUAAAC1PTzIDABJRXE8bAAAA","--ooooooaaaa--oooooo--aaaiiiiiiaa---nnaannnaaaaeee----------------eeeeiiieeiiiiiii--aooooeeea-au-ueeeiiiiiooooo------------ooiiaaoooo-oiiiiioo-oooiiii--ii-ooo-ooaaaa-eeeeooo--iiee--iiuuu---"],"無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。":["line-934ce761b85f2d8c.mp3","AAA1XFxcXFxcXFxcXFU1ABRASzxGV1pPPSs+U1xTTCAUFEJZTkAdGhNLVEY2AAcJAAAaQkdQUUtPQT1HTEtJFgAAAAAAAAAAAAAAAAAAACAlAAVcXBJQXFlQUkxLPx4AAAAAAAAAAypCWFtUWVkzAg0CAAw3PDU0IyAuLhYTSFZSRxwASFBcTkc6IxwuMzg8Oh0TP0NAOicNEzknEgAAAAA=","--uuuuuiiiiiiii-aaaaauuiiiiaaaaaiiiiiiiiiiiia-aa--eeeeiiiiiooooo---------------oo-ooooeeeeeeeea--------aaaaaaii-i--aaaaaaaaaaiieeee-eeoooooooaaaiiiooooooouuu----"],"気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？":["line-21f71373c182ab08.mp3","AAAAAAAAAAAWHlFXVkYDO0g6MVxTUVxcXCgFOiMAJVBaXFpYW1coERlQVFZQR0hITEVDQz1DQ1VcXEcTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABoeRlhbS0lDPT0IG1xcXFxcXFxGD0JQTVZcV1RQS0k/KjY8RTcECTpbFUBTRkI8CxQTHgAQLiotIgwAADlTVEEOAAA=","--------iiiiii-ooiiiaaaoiiuuu-uaaaaaaiiiiiioooooooaauueeeeee-------------------------------eeeooooaaooooooonnaaaaaaaaaaeennnaaai-iiiiiiaannnnn-oooaae--eeaaa--"],"おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？":["line-c913e325d3ec6a9f.mp3","AAAZSkwIECoMDUBMOkNDKBwnRURHQDUpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1XFxYPVtVMBNEUk5QWlVYXFxbXFQlOFRZXFlULSQeQ1xKS0JEQDcnEQAAAAAAAAAAHDpcMQUAJFI4NzsMAExbXFtTNSgyKClOSTw4JwAAAAAAAAAAAAAAAAAAAC1ICjNIEUBOEw8pXFxcXFxXQQsiQBcAGQ9CUk83AgpXXFdZVVpTSEdCMQQAAAAAAAAABUlcXFxcXFZQRBxEXEYLACJATzJUTU1GSVNUOAIMQ0RDOx0AAAA=","--oooooouuuuaaaeeeaaaaaa-----------------------aaaaaaaaaaaaaaaannauuuuaaaaaaiiiaaaaaaaaa--------aaaaa-onoaaa-oooiiiiiiiiiioo---------------oooaaaaaaaaaaaiiiooooo-uuueee-aaaiiioooooo--------ooiiaaaaaaaaooo-nniiiaaooiia-aaaiii---"],"今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？":["line-247ed61f7261e13a.mp3","AAAIGUNcXFxWVFZbVlxaWUMJAR9RXFxVMABEXFxcXCsaMAsADztJQlBUVVRGFQAoBwAZPCsAAAAoTExQTDRCO0tLTE9HMA8AAAAAAAAAAAAAAAAAAABOXFxcW1AVABIeVkQ+NzY5Ojk6GAAAAAxNXFxUQjAQAAAAAAAAAAQZEVxcXFxUOAIKRj89REpNUVMxJCEAADhSMCsfAAAMFz1BRSALQ01OUVNQUiUdLAAwXBgAIUFKTlFUMVBOTj4LAAAA","--oooooooooaaaauuu-uuuuui-iiuunnnnn-iiaaaaoooo-oo-uuu---anaannnnaaaeeee---------------eeeiiio-oouuoooooooo---iiiiieee--------eeeeeeoo-ooaaaeeeiiii--uooii--iiaaaaaaaooooooau-eee-eeeeiiiiuuuu---"],"休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。":["line-15b7dd568213f468.mp3","AAAhS1dEJhwcNlxcXFw4CBIUEgAAABM1OA4AFDRRTUlDNQcAHixcXElEXA8VUi8HLlxbXFpcXFYkAAAAN09JUVZWWEw+IgAAAAAAAAAAAAAAAAAAAA0AAFxcFRJcXA4MFFRZVkcOBxRLSklQUldYV1RcWExJSExQVDAOT1BIMRsAAAApT1cgByxSUlRPRE1OTFBTXFdKLhYQCkFOU05HGwAAAAA=","--aaaauuuuuuuuuuiii---inna-aeeeeeee-eeeooooooooooooiiiiia---annaeeeeee---------------e--eioouuuuiiiooooaaaaoooooooouuuaaaaiiiaaa---aaaaooeeeiiaaaaaoooaaaauiiiii----"],"うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？":["line-56616fe51413515b.mp3","AAAAO1xcXFxYOiILAAAAAAAAAAAAAAAjWEVCQzUvWlpcXFxJKyNcXFxYR1xSJi4nO0dFPS0AAAAAAA8oLzYeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABLXFxKDR09RTciDw4AACBFXFxcXFxIKRgALUQPABYVAABCRx0AAA9KLgAAEERMRxQAAAAiQjAeAAAAAAAAAAAAAAAAAC09SU80AAo1SkVRSCw6QS5cXFw9CAAiQURKUVpcUUITACtXFwAAMkk5IxIAAAAASFcqAAAMLk0UMlZTTUxIPxkAAAAPK0RHQExRXEcfAAAA","---uuuuuuunn-----------nnnnninnooiiiiiiieeiiiiiiiiiii-----nnnaa-----------------------aaaaaaaaaaaa--auuuuuuuoo-oii-ii--aaa--aoo--ooooo---oooo-------------ooeee-eaaaaaaaiiinnaa-aiiiiiaaaa-aao--ooooo----ooo--oonniiaaaaoo---ooiiiiiiii---"],"いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？":["line-4d3ca0dab5a7e8e9.mp3","AAApHQAAGk9GFFlcXFg8AhooTFZLKBIXXCgAABoiABAzRFJPSykXP1MlGUJVVlRVUDwJAy8sABA+FAAVMi8zJwAAEilARUZFJTo9RUhFREA/SVdbVlVKMBIAAAAAAAAAAAAAABZUXFxcT0E2JhQVQFwkL1xcXFw8XBsAFlBcXFlYOVlbRlxNHRdKWVZcTzgACTcLACxEQT88NDtDMzZHSkk5GAAAAA==","--ii--iiiiiiaan-nnniiiiaaa--uu-uaaaaaaeeeeeooooooaa-ao-ooo-oaaaa--aaaaaannnnnnaaaeeoooooo-----------ooooiiiiiaaaaaaiiuunne-eiiiieeeeaaaeeeooooa-aao-oooaaaaaaaaauuu---"],"まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。":["line-738da9d03cb05100.mp3","AAAAGzxRIRdVT0hANzw4UFxcXFxRSD4HFDQ9PkI3BwAMPCIyHwALKjYsGwAAAAAACC8PHkNUHjlYVFRFQD0iFgAJRUlbXFxcXC8GAAAQRDMZAAAAAAAAAAAAS1xMMk0YGk08Aw0FABZWRU1SUVRRRiEBAAAABzk1ACBQXFxcWU4wTlghS0RIRkRITlFcXFxcTklEPBsAAAAAAAAAAAAAAA==","---aaauuuuaaaaaaaaiiaaaaaaooaaa-nneuu-aaaaa-----aaaaaiiiuuniiiii-iieeiiiioo--nnna---------aaaiiiiii-aa-aueeeeoooo----ooo-oouuuaaaeeeeeeoooiiiiioooooo-----------"],"うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。":["line-7898fcfea5e98c0b.mp3","AAAmWFxcXFk4DgAAAE1ZXFxcXFxcPBsCCVxcN1xcWlxJNh4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwLUVhQMx4gUVVXVFFRS0hGUAkAAAAZWEs3PEhRWlZMOSESAAAACRIGAAAXPVlVTEArGy81AAAZIQAABUNHR05MQTgUAAAPIU9ZQRYXLy4AAAcCAAAwLSE9XFxaV0UuLConLQA=","--uuuuunnn---nnnooooenn-iieuuuuuooo-----------------------oooooaaiooooooooooi---ioooaaaaaaaaa---aaa--uuuuuooooa--uu--uuuuuuaii--iiiiiiiaa--u---uueeiiiinnaaoo-"],"よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。":["line-a11c142588a59bfe.mp3","AAAjVlpSUVpVMy8bAA1ILxRJVltEQjE+PjpATFVaXFhTUlBCGQAAAAAAAAAAABNBXFxcNQAAHTZCXFVOXCwOXDJcXBMKAFxcV1ZXNhcqSlxcXCwAQU9EPR4AACFBPzw5NTc5QEZBOy0dCAcAClZcChgfAA0RSUpJNwAOU05AAwAQTUAAAAAADBEPAAAAAA==","--ooooooiiii-iiieeaanaaaaaaaaeeeeeeee---------eeoooo--oooooooeeaeeiii-aaaaaaaauuuuu-uuunn--nnneuuuooooooooo-iiioou-uuiiee-eeee--iii----nna----"],"緊張したまま始めてもいいよ。ここから小さく拍手してるね。":["line-9a66efea30ea89dd.mp3","AAAEEklcXFIoABVBXFlTOxwAE0lIVFFQUFdSRTAwVioYU1xcVi4FD1FQW1xQR0dHTFRcWFxUWFxZOgYAAAAAAAAAAAAAAAAAAAAAAAQbKQAAKAwAGTxBQEk9AAAfJlxcQx0jVDcEGEI5K0Q8DRVQNSIsVzkkCAA+SylAQkdQXFxcNQYAAAA=","---iiiiii-iinoooi-iiaaaaaaaaaaaaiieeeeeeeeooooooiiiiioooooo------------------oo--oo-aaaaaa--iiiiiiaaa-uuuuaaaauuuuuuii-ieeuuuuueeee---"],"うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？":["line-95b2113d14112815.mp3","AAAyXFxcXEomHCVAT1RSUCYhADYzAwlEK0IqAB08PDk9SStHRSEAGzQzLRwAAAAAAAAAAAAAAgxcXFxTFVVYCwAGM0tPU09GIwAtMQwqXDhcXFxaXC4MW1wSAD46Ijs2KggHSjYEC0A0OTQvLyUPSExKSz0aAh8VACs3ORsAAAAA","--uuuuuunnnnnnnaae-ee-euuue-eeaaaaiiia-aaooo-----------ooooooooo-ooiiiiii-iiiiiiiaannaaaaa-nneoooiiia-anaoooaaoooonna-ao-oooo----"],"そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。":["line-208b0a54586142a8.mp3","AAAMICZGMAIAAAAAGSMTAAAAAAAAAAAAAAAAAAAAAAkjT1xcXD4gJ1NJI0FcV1tcW1k4ACg6BAAgOjc1MDIuEQAXJQsiNjYiFRsNAAAPXFxcUEQlAAAxPj1HVk0eGD5bU0ofACARFScoKSouNDImBAAAAAAAAAAAAAAAAFxcXFwwJx4ABVxcNC0+PzI/Q0ZEQBwREwoyODk8MhAAAAAAAAAAAAAABxBHSlxZFwAtXFxcXFdVUk5EMhgAAAAABgkAElxcXFQPAAMaJAAAECAAAAkoMgwAAAAAABAkHg8A","--ooooo-----nna----------------aaaaaaaaaaaiiuuuaaii-oo--ooooaaaa-aoooooaaai--iiieeea--aaiiioooooouu-uaaaaaaoooo-------------ooooouu-uuoooiiiaaaaaaaaaauuuuu----------ooooeee-oooooooooooo----oo-oooioi--ii--iu--uuoo-----naaa-"],"聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。":["line-37ba4849f92a9d18.mp3","AAAHGhwAEjtOPw0zXC4AKlwpBBNRPFxcKgAARFxcUQMALkotWlYYG0g7AAAONjguIxcAAAAAAAAAAAAAAAAAAAAAAAAAPlxcXFVXTEVANAIAGD0ZAClaXFxXVytGXFhYUUQhHgAAMkNQTktJQBgAAAAAAAAAAERcXFxSJB8AADVcSyAbMz4KABQmNxc+SAQzVCMAP1ZZXFNQRk5QUFRWWVZTUUMKAAAAAAAAAAAA","--iii-iiiaaaae-eee-uuuuue--eeee--aaaiiiiia--aaaooo-------------------oooiiaaaaa--aao-ooooaaaeeeeiiii--ieeooooo--------oooooou--uuoooiii-iuuuuu-uue-eeeoooooiiiioooooo---------"],"アンコール、ありがとう！　じゃあ、もう一回いくよ！":["line-628957edb21cd297.mp3","AAAwUlJIPgsAFDxcXFxUQlhPIgQAAAAAND1IRzRaRAMARFxcXFxUOx0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAFzNcTElBSU1cXD0IABE5TEYlABM7VU1HPkVAJgAAAAA=","--aaaaan-nnnooooooo-----uuuuuaa--iiaaoooo----------------------aaaaaaaaaaoi-iiaii-iuuoooooo----"],"楽しんでくれたんだね。わたしも、すっごく楽しかった！":["line-e0d18e50383b8364.mp3","AAAEN1xcXFxcXDIyM01UW1lHTR4GHTpITFQ2AABKSz06Qy1BQkJKTExRUkw+CwAAAAAAAAAAAAAAAAAAET01AABJXEQrIyE4SU5bXFxcSB4WFEs7BQAAAAAxVlwKFVw0ASE/SUVSVkchLhYAOEtEAAAAAAxJRioNAAAA","---aaaaaooooooiiinneeeuuuuu--eeaannnnaaaaeeeee--------------eee--aaaaaaiiiioooooooooo----nnooouu-uuuaaaoooi-iia----annaa---"],"声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！":["line-a679dbb9b2394351.mp3","AAAAAAAAABsvRVxcXEgpEAAAAAAAAAAAAAAEETw5E1BcXFs5CQ4+Nx4tLCwsLzlGUjwRAAAAAAAAAAAAPko7JyUiMD1FRVJWV1xbTEM7RUhSTDoGQlBFAAAhOgIDOEI8SCYAAEdbWUQOAAAAAAAAAAAOTEtORRdcXBQAQVxcXFxcRwkAAAA=","-------ooooooeee-----------eeeooooieeeeeeuuuuuooooo---------iiiiiiinnoooiiiooooiiiiaaan--nn--euuue--eeeee--------eeeaaaiii-aaoooooo---"],"来てくれてありがとう！　今日は何を話そっか？":["line-e9ca79e264289f9e.mp3","AAAAAAAAAAAADQYXXAwRM09RERJGPkJNQFtcHFxcXFxSPSkXAAAAAAAAAAAAAAAKG1JXVEw4Lik2REFJRUxBJTs2OjgZEDwbAAATLjU3QVxcJgAAAAA=","---------iiiieeuuueeeeaaaaiiiiiaaaaa-----------oooooooooooaaaioooaaaaaii--oonaaaaa----"],"はじめまして！　れおなだよ。会えてうれしいな。":["line-98c5463b8e4b3401.mp3","AAAACykqAgsZMj1NRUA8RE9PJSIRBlxMDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmS1xcXFxPREQ6JBUtKzA8WFxYFQAAAAAAAAAAAAAAAAAAAEpcTllSJgAUNi4nLTVUXDMYJVNcXFxRSVJFNA8AAAA=","---aaa-aaaiiiieeeaaaaiiie----------------------eeeeeeoooaaaaaaaoooo---------------oaaeee-eeeuuuuueeeeeiiiaaaaa---"],"じゃあ、一緒にハート作ろっか。せーの！":["line-e041381df239787c.mp3","AAALK1xcXFxcOQEAAAAAAAAAAABIPiomJUFMVFZKLSE2Q0YmAAZPNQYoIgATS0FcSAkAAAAAD0RcWC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABwsRJURWWE1OTz5IXFxcXDYNAAAA","--aaaaaaaa----------aaaaaaoooiiiaaaa-aaouuu-uuuuoo----nnnaa----------------------aaaaaaeeeeeeeeoooo---"],"おかえり！　また会えたね。今日はどんな一日だった？":["line-a4ce72e27df34e6d.mp3","AAANEgEAACE5QEVEREdBD1xcXBsAAAAAAAAAAAAACSYAFVpOBw4+UlxYRQEAV1RNW1FMTlMsBwAAAAAAAAAAAAAAAAAADQ9WXFxcWVRIEShXVlNcXFZVV1UnFzlPU1NFCCFJI01NPQAAAD5cXFg/FAAAAA==","--oo---oooaaaaeeeeii----------ii-iiiiaaaaaa--eaaaaaeeee--------------ooooooaaaooooooonnaaiiiiiiiiiiaaaa---annaaa---"],"うんうん。もう少し聞かせて？":["line-8d7536d847b9f995.mp3","AAAAAAAAAAAAAAAAAAAAXFxcXDYoAAAAClFcUjoWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkXFxcXFwvGicADyVKLi4wRhAAGxIAGScsEBsXNgAAAElVXEIIAAAAAAAAAAA=","---------------uuunnn---nnuuuu-----------------------------------nnooooouu-uuoooiii-ii-iiaaaae---eeeee--------"],"やっほー。ねえねえ、今日なにしてたの？":["line-6dbbad2c30d48680.mp3","AAAnOioRBQAAACFLUUxRRC8wCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABPXFxcXFxcWVxcUwoaIVpcXE5MVVlIT1IsIAQMPjcAKDEyOUFBRUcyDgAAAA==","--aaaaa---annnnnnnn----------------------------------ooooeeeeeeeeeeeoooaaaaaaii-iee-aaaaaaoooo---"],"来てくれたんだ。ふふ、ちょっとおしゃべりしよ。":["line-57d09dafcb0fb4a6.mp3","AAAKFD8YXFoMD1ZASjMEKlBJREk5QlJTTVZJJQAAAAAAAAAAAAAAAABWXCsaXDQDAAAAAAkaIygeEAAAACZcRwkAEFRMUlEzJ1xcM1haPVVTKSomQk5TT1NcXFxZXFIXAwAAAAA=","--iiiiieeeuuuu-eeaannnnnnnna-------------aaaaaa-----uuuuuu---uuoo-onooooooaaeeeeiiiiiiiiiooooooo-----"],"おはよー。もう朝ごはん食べた？":["line-9fcdc266625d25ed.mp3","AAAlPDYwJTZFSlhUUlNXWVZYUEQ1GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABLXFxRSkUsIlBXPVxcPTxcWlEiFzlMIkZIIAAKLj9cXFwnAwAAAA==","--ooooooaaaaaooooooooo-------------------------ooooooaaaaaooooaaannnaaaee-aaaaaaa----"],"おはよう！　朝から会えると、なんかいいね。":["line-72c1010fe1a99dff.mp3","AAApQC4zSkxJUFFcXBAAAAAAAAAAAAAAACxbMSlcXAwXXFxUWFZbXFZYWlxEXFwZAAAzSlJWXFxbRS8VAAAAAAAAAAAAAAAAACA0MQIAOk4jADtQW1xYWk1OVVBAIgAAAAA=","--oooooaaaoooo-----------ooooooooaaaaaaaaaeeuuuu--oooooooooo-------------ooo--nai-iiiiiieeeeee----"],"おかえり！　ね、今日のおみやげ話ある？":["line-151d094028f58a99.mp3","AAAsIwAAFDNQWVVTWlxcLFxcXFxILBUAAAAAAAAAAAAAAElXSiEAAAAAABhcXFxcV0RHRC4eNjo9P0RNWFZDDThVOR4vQS04SEAiHhYzQEA6JhQ3QkpSOhAAAAA=","--oo--oooaaaaeeeeeiiiii-----------iiii-----eeeoooooooooooooiiaaaaeeeaaaaaaiiiaaaaaauuuuuu---"],"あ、また会えた。おかえりー！":["line-831ceaca0001757b.mp3","AAAoXDQYAAAAAAAAG0Q4CwA1SE1WXFxaEAA/VEAkAAAAAAAAAAAAADoRAAAkNTtBQT1CN1xcXFo/EQAAAAA=","--aaaa------aaaa-aaaaaaaa-eeaa----------aa--oooaaaaeeeeiii----"],"おなかすいたね。今なら、北極何杯いけるかな？":["line-27300e48197b9547.mp3","AAAePjw6PkElABAxTkgZHBo3XFxcTxkADUpLR05PUFNZVFNXVlVDDwAAAAAAAAAASFxbW1tPTFFZTlNBUVxaNBAuUSwAAAAMXEwFABhbVFVXVldcXFxcV1lcWDgBAy1NQENCBwAnNzQ7PUFDREpRV0cfAAAAAAAA","--ooooooa-aaaaaaaauuuui-iiiaaeeeeeeeeeee--------eiiiaaaaaaaaaaaaaaaa---oooo-ouuaaaannaaaiiii--iieeuu-aaaaaaaaaaaaa------"],"パンとごはん、今の気分はどっち？":["line-a9feb31d21d8f685.mp3","AAAAQlxcXEwMOU0fOFpNREQ4MiMOAAAAAAAAEFhcXFxNTEkPGB5RO09DOzQ1JBI1PgQAAAAnN1VPFAAAAAA=","---aaaannooooooooaaaa------nnniaaooooiiiiuunaaaoo----onnii----"],"パンいいねえ。ちぎったときの、ふわってする感じ、好き。":["line-4eee41ca62a9d5a5.mp3","AAAPJEJNXFxYRzsRADZPXFxcXFxQT1NPS0hHRTIYAAAAAAAAAAAAAAAADC8zSg5ZXBYAEFw1BiMxBAcLKjQ4NCQTAAAABx1UT1xcNwAAEDcgGhglHCsmABsnLjQ1MA8NMywZAAABERkeOwUAIFdFDwAAAA==","--aaaaaaannn-iiiiiiieeeeeeeeee------------eeeeeiii-nnaaoo-ooiiiooo---ooouuua--annneeuuu-aaaannnnnii---iiiiu-uiii---"],"パンかあ。焼きたてだったら、ひと口ちょうだい。":["line-af3d9078e1905f10.mp3","AAAAEzhNUkZQKQoACilAQD05PUA/SlxcWyEAAAAAAAAAAAAAAAAAAAAADC8tEwAYEgAqUz8JKVxXWFxcTw0AAAAuQ0Q6UFxcXFwbAAAAAAAAAAUAADpXKQQPAAAYMRsAGj5FQ0M6FElPXFxULgAAAAA=","---aaaaannn-nnnnnaaaaaaaaa----------------aaaa-ii-aaaeeeeeeeaa---nnnaaaaaaa-------a--iio-u--uii-ooooooooooaai----"],"ごはんかあ。おにぎりにするなら、具はなににする？":["line-3c9cb614b23334fc.mp3","AAAAUFw3KC9WV0w1DAcdPjQuUlxcXCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAzR1lcWjxbXEJcXFxcSxcSKjdJTEdFPjo6PEVIGgAAAAAAAAAAAD9XW1ZGPEJFR1JZWFhYVUYRDyQxRlJRTCUAAAAA","---oooooaaannnnnaaaaaaa---------------------aaooiiiiiiiiiiiiiuuuaaaaaaaaa---------aauuaaaaaaaaiiiiiiiiuuuuu----"],"いいね！　炊きたてだと、おかわりしたくなるよね。":["line-1e7aff4b5208c195.mp3","AAAoQ1xcXFxcVlBSU1JPKQAbMB0LDANAXDcYXEdAXE8PElJTNQkVMAAAI1NYTFdcTENXRSMZA0VHERE3OjtAQTtERkRDPTgyO0NJUlFQTEcxDgAAAA==","--iiiiiiiieeeeee-eeeaa-iiaaeeeeaaaoooooo--ooaaaaaaaiii-iaauuuuuaaauuoooooooeeeeeee---"],"いってらっしゃい！　あっ、忘れもの大丈夫？":["line-4e1111fed298c96d.mp3","AAAAAAAAAAAITEVBTzcpIhoYGURDQTwyGQAAAAAAAAAAAFRFMgoAAAAAAAAALDgmMC0qPEhcTlRXXFVcXFw9WlxcTyU6XFwvKkA+OicCAAA=","--------inneeaaaaaannnaai---------iiii-------iaaannnnauueoooooaaaiiioooooouuu---"],"気をつけてね。帰ったら、どんな日だったか聞かせて。":["line-4d03ee61efa68a8f.mp3","AAAFEUlcWVQXAxkKE1FHDgpIREJLS0tOSkpGPR8AAAAAAAAAAAAAAAAYUFxcTQUAB1VSRFFcXFxDEAAAAAAAAAAAABJcXFxcV1RLLRIRLS9cTQoAGzkCEzgXEhwKB0VAFRNHIAAPU1hTTTIJAAAA","--iiiiiio-ouuuueeeeeeeeeeeeee------------eeeaaa-eennaaaaaa---------aaaaonnaaiiiiaaa-an-aaaaiiiiaaaae-eeeeeee---"],"小さいハートにしよっか。指、こうやって。せーのっ！":["line-e7e97f70009fa993.mp3","AAATI1xZXEAZIlxcXEwxNltcRgoRU09QSksqLS80WFxTQBEAAAAeXFxDAAAAAAAAAAAAAAAMUTAHST8oAAAAAAAAAAAAABhDUVVXXFkrAAAABlxcNgAAAAAAAAAAAgkORk9TUkRQVE5NMQAAAAA=","--iiiiiiaaaaiiiaaaaaaaoiiiiiiiiiioo---nnna-----------aauuuuu----------iiioooaa---nnee----------eeeeeeeeeoo----"],"じゃあピース！　あ、そっちの手？　ふふ、一緒になった。":["line-7cbfa0eb95810132.mp3","AAAYQEAzCAAWXFxTTSQYEC1OSkdSVkkkAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHkBGNhccL1wbGTdcXFssEk0+IwAAAAAAAAAAAAAAJ1xPESJcWkIVAABBUTU4KlZcXFxcXFxMDQAAWTwGAAACBgcAAAA=","--aaaaa-aiiiiiiiiiiuuuuu---------------------------------aaaaaaaaaoonioooeee-----------euuuuuuuu--uiiinnooiiiaaa--naa---aa---"],"えー、ほんと？　もう一回言って。ふふ。":["line-c654d467567faf32.mp3","AAAAAAAAAAAAAAAAABY6R0pWW1hRLRsZSFxaXFwoABRWXFxcGgAAAAAAAAAAAAAAAAAyU1tcXEUGAAAYWVxcVlxXFwAAAD9cRi8dCQAAAAAAAAAIElw8G0JcQQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","-------------eeeeeeeeeeeeeeenn-nnoooo-------------ooooooi--iiaiiiin---neeeee-------eeeuuuuuu---------------------------------"],"ちょっと待って、今のは照れるって。ありがと。":["line-7069b17f1f6c8bd8.mp3","AAAAAAAAAAAAAAAQI0AFAD5SWlE/CwAADTIgCgAAAAAATlxcXFxcXFxTUU9EDBM1XElcXEE8UzEAAAAALzoZAAAAAAAAAAAAAAAAAAAAAAAAADNKOVxBD1VHBwAgRR0AAAAAAAAAAAA=","-----------oonn-nooaaa--annn-----neeeiaoooaaaaeeeeeeuuuu----nnn-------------------eeeeaaiaa-aao---------"],"雨なんだ。傘に当たる音って、ちょっと聞いちゃわない？":["line-20cfba368f26672a.mp3","AAAPNVVcWFxcXFxcXFJIQ0VDQS1CXFxGGgALCQAAAAAAIzo8JCBPUVZUV1lWMgAhWFVBWVZOSyMAEVFNFgAAAAAAAEFcXDoCCQQAAAAAKTBPKgAAABdDLwAPIBQ3TCcAEi1OSktNR0FDQzo+Q0RAHAAAAA==","--aaaaeeeeeaaaaaannnnnnna-aa-----aaaaaaaaiiiii-aaaaauuuo-ooon------nnnn-e-----eeee---ono-iiiiii-iiaaaaaaaaaaaaii---"],"そっちは雨？　帰ったら、あったかいの飲も。":["line-265455b7b51c2f09.mp3","AAAAD0lPBAAQOlxZV1hNBwAAOFxcXFpcW1lVLgQAAAAAAAAADh5cXFwtAgAADUdOO1hbW1w3Az9QDAAATzYAE0NRTU5OTkhCS0pISkxPW1IvAAAAAA==","---ooo--ooniiaaa--aaaaaaeeee--------eeaaaa---eennaaaaa-aaa--an-naaaaiiioooiiiinnn----"],"お誕生日おめでとう！　ね、ケーキの最初のひと口はどこにする？":["line-66e61c18a50d27ac.mp3","AAAoOAUASVpcWFw0SFxcXD0sU0M6O0BIQ0MhVFQzBwBXXFhPST8nAAAAAAAAAAAAAAAAAAAAAAAAAAA2XFxHCAAAAAAAEElcXDIAFkRZTEIqFRlWWFdDJjlQQ0xJHBgAOkgEK0kICCc/ODswEUg5BBJcWVxcPRQTMEA7R0xFFwA=","--ooo-oaaaaannoooiiiiioooeeeeee-eeooooo--------------------ooooo-----eeeee-eeiiooooaaaiiooooooo-ii-ouuuiaaaaaao-oooooiiiiiuuuuu-"],"今日は主役だね。せーの、おめでとー！":["line-a26fdbd4de5eb933.mp3","AAAIHFxcXEw8ITQ9K05VXEAEJEc7XFJFQVBMRTofAAAAAAAAAAAAAAAAAAAAAAwbHVFZUU1TT0tDOj5NXFhJSD0mAAAAAAA4TkVASz0bRkYJAAtUWVxcXFxTHwAAAA==","--oooooaaauuuaaaa-uuuaaaaaaeee----------------eeeeeeeeeeeeeeoooooo-----oooooeeeee-eeeoooooo---"],"気づいてくれたの？　えへへ、どこが好き？":["line-e5d331488ebf1ec6.mp3","AAAJElBIGTJcXFwhQlARGlxKVBURRDw0QEtcSBAAAAAAAAAAAAAAAAAAAAAAAAAAAFJFGyBXWTwxUVxcXFdGHS9WFxdCPQw3VjUWEw4ABg5cT0IUAAAAAA==","--iiiiiiuuuiieeeuuueeeaaooooo--------------------eeeeeeeeeeeeeeeeeoooooooaaau-uuuiii----"],"ありがと。そう言われると、くるって回りたくなるね。":["line-8035ddd6116249ac.mp3","AAARXFxcQR1VTQ8AIjomAAAAAAAAAAAAAAAHDxlBXFpcWFs2XFwzTVM3SUcLAAAHU1xcWkYpAgAAAAAAABlcV1xYCAAJT0xSSEFHS0dTQQQuSRoAL0RGQkJHMDY1OTxCR0MwCgAAAA==","--aaaaiiiia-aao-----------oooooooiiiiaaaeeuuu--ooooooo-------ooouuu-unneeaaaaai-iia-auuuuaauueeeeeee---"],"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。":["line-39537c649c2ec495.mp3","AAAECzMAAAlDTUVDUVxcXFxYQh8AAAAAAAAAAD9cXFxcXFxZTUpFQUJFRCENO1NUTk1RVVhPFR5FMiQbACk6LzEzEQ08QTo2JREyJyUrMDg/QzAHAAAAAAAAAAAQLFxcXFZPVlxcN1xLJho4VT1PW1IRMVMjQ1FRWjsAAAAyRjc/SE1KRTomDxAnTVNQOSIhBgtLNwk9RwYmTEpPRxkHPDc0MzIzNTk7NCcHAAAA","---oo--oooaaaaaaaaaa--------aaaaeeeooooaaooooooiiiieeeeeiiii-iaaoooooeeaaaaaaaaooooo--------oooiiiiiiaauuuueeeeeiiiuuuaaaa---annaaaaaaaaaaaaaaiiaaaaaaeeeeeeiiiieeeeeeeeeee---"],"今日は来てくれてありがとう。":["line-ce063e2c679f5669.mp3","AAABDFNcXFhXOgAPEQALUBkJOUMxQSQAADxAPTc1XDwyXFgSAA1cWlJFPS0RAAAA","---ooooaaa-ii-iieeeuuue--eeaaaiiiaaa-aooooooo---"],"すごく嬉しいです。":["line-ff68b16793a84802.mp3","AAAMGiA+HQ9cXBIGGkRTWFxcNk9TUCwtIkxaWzQ2UFNPSC4dFgsAAAA=","--uuuuuuooooouuuuuuuueeeiiiiiiieeeuuuu---"],"遊びにおいでね。":["line-85483060db2a8a7f.mp3","AAASJyMpGEUkM1lcXFtcWVZZXDFUV05UUT4UAAAAAA==","--aaaaaaaaooiiiiiooiieeeeee----"],"元気出して！ 頑張るの！":["line-230a64130c72d799.mp3","AAAQPVFQQR0AGC05JFlCMDMZADZQQ0VCOigLAAAAAAAAAAAAAAAAAAAAABNESE1cXFxcXFxcNU9GSEA5QkNFOyEAAAAA","--eeennn-iiiiaaaai-iiiiiiii----------------eeeeeeaaaannauuuuooooo----"],"頑張って、頑張って！":["line-2e7bcd9ed392f4b8.mp3","AAAAAAAAAD9cXFNKPixcXE8RAAAMWlY/HAAADSFPSTY6UFxJCAAANlNJPSIAAAAAAAAA","-------aaaaaaaaann--annne--eaaaaaaann--annee-------"],"じゃあね、頑張ってね。":["line-4586fc9456e097ab.mp3","AAAPMFFMS01KTFRbSRxCXFxcXFBaXE0HAAAWQEFLTlZZUjkQAAAAAAAA","--aaaaaaaeeeeeeeeeaaaann--anneeeeeee------"],"いつもありがとう。":["line-2bbc21da3345634d.mp3","AAAAAAAADQcAAAAjSktIRkE9Njg7PFxLG1ZYDwAIXFxcXFBBMRMAAAAA","------ii---iuuuooooooaaaiiia-aaaoooooo----"],"そういうところがすごい好き。":["line-96b34ebfd927a08d.mp3","AAAACA1BSlBZWlxcXDoIN1MWAExXUlNJKj5LPDokFxcTRiYDS1xcXFkrJiIOAAQfOy8AAAAA","---ooooooouuuuuuoo-oooooaaaaaaaauuu-ooiiiuuuu--iii----"],"普通に好き。":["line-19d6a746c88fcdc1.mp3","AAAAAAAAAAAAEEUVAA8sQ1xcXFxcW1xVKywmAAAOQEseAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","---------uuu-uuuuuuuuiiiiiu--uuui-----------------------------"],"どこが好きですか？":["line-2c7a94218b959ab8.mp3","AAAdXD8HElxbEjVcRi4cGxIAES1KHFxFHhoRABEpOEFTNwYAAAA=","--ooooooooooaaauu-uiiieuuuu-uuaaaaa---"],"いいの？":["line-6f984040698c5b69.mp3","AAAhSlxcWlRJODlAST8QAAAAAAAAAA==","--iiiiiiioooooo-------"],"分かった？":["line-529987f8fa59c9aa.mp3","AAAAAAAAABdcFAAgXDIAAAAALiQ1XFsRAAAAAA==","-------aaa-aaa----nnaaaa----"],"まず花粉をどうにかした方がいいと思う。":["line-8dd90b97ebf48ed6.mp3","AAARLkFNLxMdNy0AHzA/Jw8MXFxcXFhXW08vQ1lcXFxcWRoWLzgiHwAEOS4SJjEzKQgjKi42OkRCEAY3Pjw6Ojk7PDktGwAAAAA=","--aaaauuuuu-aaauuuunnnnooooooooooiiiaaaa--iaoooooooaaaiiiiiooooooooooo----"],"これは重大なことですよ。":["line-e3d47771675688e1.mp3","AAAMF01XM1dSRkZSU0AhABotSFxcXE0cXFxTSURHSiMIOUALAD5cOEpcShYNETxVTj8/OjIpEQAAAA==","--ooooeeeeaaaaa-uuuuuuuuuuaaiiaaaaao-oooeeeeeeuuuuooooo---"],"ありがとう。":["line-4db452a8a8f86792.mp3","AAAAL0BNVlM4WlBKLwdcXFw1CQBBVVlcW1lZWEErAwAAAAAA","---aaaaiiiiiaaaaaaa-oooooooooo------"],"すごい真面目で、すごいなって思います。":["line-1c1be4d3895c1acb.mp3","AAALFx08JRZcXFxcTE5RUDYdP0tRSklGNCVcXFYuAAAAAAAAAAAAAAYLMx8JUFdSSUdHSUg5BwAAB0UeADo4QEREPz88P0JaXFxLHiIZEAMAAAA=","--uuuuooooiiiaaaaaiiiiieeeeeee-----------eeeeeeuoaaaaaa--nnn-neeoooooooiiaauuuu----"],"超長く来てくれるし、たまに関係者席にいたりもするし、なんかずっと変わらない愛をくれるので、すごい嬉しいです。いつもありがとう。":["line-aa1ccb9c6af64bc4.mp3","AAAAAAAAGipcVVRUU1xcVFhaIQQmKwAQFwADSz0EDytIQ0pKPUg/JRccIR9BW1xWMAcAAAAAAAAAAAAACj9bXFxcW1xXGAAUOVxbWDoAABxcXFkjJh5CSRwYVjUAChVPR0dBQy4ADy4AACg+R0hWSklANh0bG0Q5S0YtICs0KVxcXFxKNAMAAAAAAAAAAAAAMk5RNQAAESs0JxEAGEREFAAAADhMAAYUGUVQWVhUUFdSS05QVFRSOCImLE5YWFdMMQAJEE9IUVAySk9JRj8/NxJHXFxZTUMtAAIBAAAACB4rXElWXFxcXExYQFxVKSoqMVZJLUM8NBUPCwAAAAAAAAAAAAAAKEwHDyRcXFxRQi00MlxcRTxLPgcAGDkyLiAHAAAAAAAA","------oooooooooaaau-uu-ii--ie-eeuuuueeeuuuiiiiiiii----------iiiaaaaaii-iiannn--nneeiiiaaaaee-eeiiiiii-ii--iaaiiiiioooooouuuuiiiiiiiii-----------iiii--ianaa-uuuu---no-ooaaaaaaaaaaaaaaaiiaaaiiioo-ooouuueeuuoooooooooeee------eeeeeeuoiuuuueeeiiiiiiieeeee-----------uuuiiuuooooaaaiiiaaa-oooooo------"],"ちゃんと推してくれるところとか、褒めてくれるところとか、そういうところがすごい好き。普通に好き。いつもありがとう。":["line-6a9632357b7026f0.mp3","AAAAJjlVXEAhUzVEQCwATlwMC1xcXFxcXFYQJlcaCjJQRkcmABwpCQAhHxQAAAAAAAAADVxcXFxVAzhCAAAtSylOQitCMgQbNR0QETk5PToQAB0mAAAgKDI4OjoyJBwAAAAAAAAAAhIYR1lZWlxcXFxZEBZYQAgWTlxUXE4nATczIhQbFigAHlVVT0MvICQqGQAAGVA8ExQdAAArSFxXSlBRQS8pJAAGGk4sAABIIwAnM1xZT0A6OC5IMD1CNgAANyMA","---aaannnooooo-ieeeuuuueeuuooooooooo-ooo-oaa-------aaoooo-ee--uuuuueeu-oooooooooo-oo--oooooooaa--------aaaaaaauuuuuuuooooooooo-aaaaaau-uooiiuuuii--iiuuuu--uuuuuuiiiii-uuui--ii-uuuuooooaaiaao--oo-"],"たまに好きかどうか心配になるけど、でもたくさん会えるから好きなのかなって思った。でも好き、好きだよ。":["line-20b19deff69c31d8.mp3","AAAAABJBXFZLTFRcXEMqLx4AEBsEAA8uNxkAOEU9NSEAABMoIy8vKk1TSBYAADY3QUtZWVlcW1NRRUQZAAMsQR0AQVBcXFAfAAAAAAAAAAAAAAADQ1xcPwUkQQoAGyIcQVxcV1FOUFNZXFBcXA4OMUtETUQ3Hx4AAB9aXFZLVFA/Bg0kQFBcXFxcRAQAAAAATktGRkhMSks2AAAAACFALAAAAAAAAAAAAAAAAAAADVhcXFxFGRouCgAWOFcsAAAAAAAAAAAOGxQAGkNKPFVKSFFMRkZBNhgAAA==","----aaaaaaaaiiiiu-uu--iiia-aoooo--aaaaiinnaa--iiiiiiiiaaaauu--uue-eeeeoo------------oeeoaaaa-aauuuaannaaeuuuuuaaaaaaaau--uuiiiaaaooooaaaaaa-----nneeooooo----oon--------------aaeeoouuuu-iiiu--------uuu-iiiiaaaaaooooo--"],"勉強とか、お仕事とか、なんかいろいろ大変なこととかあると思うけど、見て！ このニキビみたいなのが両方左右対称にできた私を見て！ 元気出して！ 頑張るの！":["line-9d76784c767e8d1e.mp3","AAAAPkZSW1EaACpZV1IzABc/CwAcJy0fGycdGRgzDwAwGgAHJBQAAB0MAAAlIiooHxYOAAAPJSgQESMwPDxcXFxTWSsALVBURDhITFZYPgEMQwUMQTAAOzAAHTZCTSs/BgxIRkRCSUMMBDw8DkI/IgAAAAAAAAAANFxcGgAAXFxcWkEoAgAAAAAAAAAAAAAAAAQISVFNTE5XWz8ADzZXRVxcXFxcQwMgVUhEQjcyNS8tGhE9RTwuIBQWVVxcWSk8XFxYGBNZXFxcXEcKBDFETkcbGkJQU0xST0IYXFwNEQAIPzIsJgAfKhkWI0I9PkEtAAgaCwAAAAAAAAAAACxaWVYrIVw4XEYmHgAGMAoAAAAAAAAAAAAAABZOXFxVXFxGTEpBNSAJAAAAAAAA","---eennoo-ooooo-ooo-ooaaaoooooi-io-ooo--aa--aaaaaaa--aaaaaaaaaiioioo-aaaiieenna-aaoooo-oo-oaaaauuoooooooo-eeeeeo--------oooo--iiieee--------------ooooooiii-iiiiiiiiii-aaiiiaaaaaooaaaaaaaooooooooooooaauuuu-aaaiiiooooiiiiiiei-aaaaa-aaaaaiiooi-iii---------eeeeniiiiaaa-iii-----------eeaaaaanauuuoo------"],"いろいろ解決しなくてはいけないことはたくさんあるけど、まず花粉をどうにかした方がいいと思う。":["line-7180f184ddbbd1d1.mp3","AAA3SVFcXFxcXFxcRAYcHlNcRgsUUCgUKkwuKxpCREokDAYACUVDPT04KQAJMUg8PkhGLgE1RwYfXFVbUCYCFh4HDBINCiZFQ0A9Tlw1SAgPOT4LQ1dbUh8AAAAAAAAAAAAAP05JGUhABRwfMDIWC0FbWFlcXFcvQ1xcXFxaUhYVSUEhFwBJQjYoTFNMKSVAPjg+UT4JGUxMR0NLTVBWUS8AAAAA","--iiiiioooiioooaaaiiiieeeuuiiiiiauu-eeeeeaa-iieeeeai-ooooooaaa-aaaauuuuuaannaauueeeeeeeoo----------ooaaauuaaauuuunnnnoooooooooiiiaaaa-iaaooooooaaaaiiiooooooooooo----"],"いいの？ 嫌だったらずっと好きでいて。分かった？":["line-2acc8c8284a897c6.mp3","AAAAAAAjNDw/SFdXXFNLQzEMAAAAF0xcXFxaIFxcPAoADFtVPlNDGSpcRggAAA1PTjAeGAAMMUEYTkdNSxUANlVZWTYFAAAAAAAAAAAAAAAAAAAAAAAHTkoKFFxcGAAAAB9JUVxcMgEAAAA=","-----iiiiiiiiooooo---ooooiiaaaaa-anaaaaauuuu--nnoouu-uuiiieeei-iiiiee-----------------eeeeaaan---nnnaaa----"],"これはね、これは重大なことですよ。あなたは今、なんでこんなに追い詰められてると思いますか？":["line-ef16e5bb4d902c4f.mp3","AAAMCxxAPD5BRk5PS0tLUVlbXE0iAAAAAAAAAAAAAAAAAAAAACMRMEBISkdHUEgcEyRYXFxcMlxcXFNMWjEhTDYRXFpMXFocFyRRXFxcPwAAAAAAAAAAAAAAAAAAAAAnRT8/TEwmADtUTD1LUEVLST9FREc8IgAAAAACOUlTXFpcXEdcOggTN1hSUE9VUkxRQxQAO1BcVBQKFDlMSlJIVFxWU1w2AUVcOEtACw9CRj9AQ0RDSUhNSktDGA0HABMnGQ==","--ooooeeeaaaaeeeeeeee----------------eeeeoooeeaaauuuuuuuuaaiaaaaoooooeeeeuuuooo----------------ooooaaa-aaaaaaaaiiiiiia-----aaaaaaaneeeeooonnnaaaii-iiooiiiiuuueeeaaaa-eeeuuuuuooooooiaauuaaa--aaa"],"すごい真面目で、すごいなって思います。これからも、この健気さ、いい感じなところを大事にしてね。":["line-1cb45520fe3183a1.mp3","ABA1QD0JXFxcXFlcWU1KGzMoR05KTEQnP1k+AAAAAAAAAyVAOTYWSVxcWk1MRk1OPwAAACguJB49Q0JBPj07Oj9GSUssPjYdAAAAAAAAAAAAAAAAAAAAJ0xRXAsAMlxSXFRZXFxcUj4RAAAAAAAAAAAAABIUTFVEMQAvPkQ/Qj4kSzw3NE9XNAAAAAAAAAAAAAAAO05MHgAgHE5OTjYzR1JUU0UTIFMLACJcTVhcXFxcXFwvAAAAAAArRktLMiImTE9HPzomOhMAK0A+RFVcRAYAAAA=","-uuuooooiiiaaaaaaiiiiieeeee-------eeeeeeeuooiaaaa---nnneeeoooooooooiiiaa---------------auuuo-aaaaaaaooooo----------oooooo-eeeeeaaaeeeaaa-----------aaii-iaaanniiaaaaaaoo-ooooooooooo-----ooaaiiiiiiiiiii-ieeeeeee---"],"今日は来てくれてありがとう。今日ね、なんかライブとかチェキ会とかね、なかなか、あの、来てくれないから、今日、今日会えたっていう日で、今日会えたっていう感じでね、すごく嬉しいです。ありがとう。またね、チェキ遊びにおいでね。":["line-9cf9db1c685926c4.mp3","AAwrVFxTTVRSSgAPFQAmVBcAI0s+V00jAABAVE5LLkBJHUpWJwAAE0pMQzIhAAAAAAAAAAAAAAAAAAAAISxcWVVVXFxcXFxNPUJDNgggNTkzPUlIRlA6FEY+BTlcLgAAKzU5MwAAFydEIQAYGA8AACIuLjMoAAA0HQAQLjMwN01cXFouAAAAAAAAAAAAACpZOQM5XFxcXDgGGVFcWlpXUUxLS09QTSQAEgwAKE8ECRlVPUxHUFBKRkpABgYSMCwqNj09KwUACRhcXFxcXFIhAAcZXFxcXEgGJEVaXFweAAxQRjIAAAA0QEJNSkpIJwYuPg1IXFxcUzwjAAQJPUc4LDNFST8AADs9GAAAKkBHNwUKND1BSzQ5NyZCRUxQU0ceDRFEJztSKwAIQEhBOkw9GR4cO0xCHUZcXFwUCAAAAAAAAAAAAhsdRyIuUUIHAAlFVVNCJQ0AAAAAAAAAAAAAABlCMAAlQVFcXFxcMwAeRVwDABpcUVhGFRdDUDJMXFpWTjkRK0ZQVFMmQ01JTlpXUjgOAAA=","-ooooooaai-ii-iie-euuuue--eeaaaaaiiii--iaaaao---------------oooooooooooooooooeeeeaaaaiiiuuuuoo--oaaa--eeee-eei--aaiii--oo-ooaaaeeeee----------eee-eaaaaaaaaaaaaaaaaaaao-oo-ie-eeuuuueeaaiiaaaaaaaaaaa-aaaaaaooo-ooooooooaaaaee-eeaa---aaneuuuiiiiiieeeeee--eeeooaaae--eea--anuuuaaannniieeeeeeeeeeeeeuo-uuuuuuueeiiiiiiieeee---------uuuaaaii-iiaaooo-----------ooa-aaaaeeee-eee--iiiiaaaaaaaooiiiiiooiiieeeeeeeee--"],"頑張って、頑張って！ 頑張ったら私のとこに会いに来てね。じゃあね、頑張ってね。":["line-3470b8b32c276e5f.mp3","AAAAAAAAADhcXFxWWVtUMFZcXFEMAAAAAABcXFw+AwAAAAAAAAAAAAAAAAAAAAAAAAAsXFxcW1hWUkwpLVxZPwAAAAAAAEJcXDEAAAAAAAAAAAAAAAAAACRBSEpZVilNQgsAAAAsPj5EVFhZV1JTXDsIMVw1Tz5BTVRMCDBXCgFJXElLT1ROV1xVTlNPSx4AFQUAOFdJSVBbWU0sAgAAAAAAAAAAAAAAGlpbWVhKTVVZXD4fWlxbTkw2W1w+AAApVE1SVFpYQA4AAAA=","-------aaaaaaaaaaaann-----nnne--------------------aaaaaaaaaaaana------nnnn--------------eeeeaaaaan---nnnaaaaaaaaaaaaaaiiioooooo-oooooiiiiaaiiii-ii-iieeeeeee------------eeeeaaaeeeeeeeeeeaaaa--aanneeeee---"],"めっちゃびっくりしたけど、でも、なんか私のことを好きでいてくれるから、お金払って来てくれたりとかするんじゃない？ そういうのとか、すごいって思う。":["line-81878eecc03d7b9a.mp3","AAAAFE1HFAAAACZXNRVcXCgGAAAAIktcSFxXLCoGCj48CQYfOzEMMVVYWFhZWFZOORYAAAMBAAAAAAlWXFxcXFdMQTkwOExMQhASPz9DQQgLVEUwLU5cXFw3DDgpAAxFSFVLICAOABtDQDNcXFwyBS9FBQkoR0dLSTVSMQkQNkQ8S1RVWFREJQUMAwAAAAAAGS4CDjxXV1xcPB9GVUZVRgwAACpPDxQQAApSKAYcSkFLKQUxSDVDPRAPOxoAIzspFxtEQ1RbXFo0MTEuNTNES0QqBgAAAAAAAA8UXFxcXFxcXFxYW1Y9CiskAAstNiweDwALHyRcP0VcWEMVAAAAKTIlJy8vLSodCQAAAA==","---eeee---nnaaaiii---iinnnuiiiiiaaaeeeeeeeeeeeoooo--------ooooooeeeeeeoooooanaaaaaaaaaiiioooo-oooooooo-uuiiieeiieeeuuuuuueeuuaaaaaaaaaaaaa------aa-aooaaeeaaaaaaa--aneei-iieeeeuueeeaiiiiiio-oaaauuuuuuunnnaaaaaiii------oooooouuuuuuuoooo-oooooo-oaaaaauoin---nneeeooooo---"],"早くバーチャルれおなつくって！":["line-788a3f637cce975b.mp3","AAAGHEJcW00jAAATNiIAAAAAAEhcXFxcPQchOFM0QFRRN1ZUUU9FOjAwLR8NAAAAAAAAKyUAAEhcQwgAAAAMP0tcUhsAAAA=","--aaaaaaa--uuu-----aaaaaaaaaaaaauuuueeeooooaa------uu--uuuu---unneee---"],"ずーっと私だけ（グループ内）みててくれてありがとね!!":["line-623afce28b7ca79c.mp3","AAAKJlZcXFwgAAAAAABcXDxDWA8AQzwjHi0tRUUgAB1HRy0AAAAAAAAAB1xcXFxcHQgqOj0xIR0UESxFIURUHCo4AxM4JCwnDAAWDBImMEU2BVlLCAM8MTM4SE1QVVxbNgsAAAA=","--uuuuuuu-----nnooaa-aaaiiaaaa-eeee-------uuuuuuuuuuuaaaaaiiiiieee-euuuue-eeaaaiiiiaa-aooooeeeeeee---"],"いっつも変なことして笑わしてくれて、ありがと♥":["line-630efab05a215c03.mp3","AAAeOSIAAAAAABorVk9aXFxTOC5BT0BCQkRKLQgmRgkANUM8JyoPAABDXFxcWU03PDk6OkhQUlBcTS0nAA1MMwAZST5VSxsAAElcXE8jBgUCAAAAAxoeUVwrDkRCEgBLXFA3FgAAAA==","--iii-----nnnuuuooooeeennaaaaaao-oooiii--iieeeeaaaaaaaaaaaaa-iie-uuuuue--eeeeeee-----eeeeaaiaa-aaooo---"],"ちゃんとかってきてくれたやん。えらい♡":["line-ae468e967fd23655.mp3","AAAkLFtSNg0ZPw4PPVYtAAAuTA4REwA1XBMPP0ZLTBYAOU1GPDgzMSkeEgAAAAAAADxZV1xcXFxcVkMlCwAAAA==","--aaannnnoooaaa--neeei-iieeeuuuu-eeaaaaaaaa------nnneeeaaaiii---"],"なんか忙しそうで、スケジュール合わんねぇ…（><）":["line-5fcfed642f5f0816.mp3","AAA0T0ouFSYrMiIgQksiQDsmLCk7JBlEVk9HHD8/NA4AAAAAAAATGwARVlw5MFJZWEpCW1xcXFxBXFxcTUk8PjQyMjM0MzEsIRIAAAAA","--aannnnaaiiiiiiiiooaaiiooooeeee------ee-eeeeeeuuuuuuuuaaaannnnnnnneeeeeee----"],"あつくてへばってしまうね〜":["line-cf82343ab5ac385c.mp3","AAAgSUcIABk0KwAAGlwkBQA8TUElFkpcIkxcVxAAAEVKNkJCNUBNXFxcTk9LT1FVV1lZTykIAAAA","--aaaa-aau--uuuu-ueeeeeeeeeaa--nneeiiiiaaauuuuueeeeeee---"],"っしゃー!! 私の方がぶす〜!!!":["line-9dd4e13f308fcf0a.mp3","AAAAABcsNkdHXFxcXFxcRBwCAAAAAAAXJQ8AKE4xNDI8SVNbQytAXFxEDE1bKAAAN0s6IBQPDzNARUpPUVFQUlBKQC8gDAAAAAAAAAAAAAAAAAAAAAAA","----nnnnnnnnaaaaa------aaa-aaaaaaooooooooooaaa--uuuuuuuuuuuuuuuuuuuuuu-----------------"],"なんか男らしくなったね!!":["line-ec448ed6066b9a20.mp3","AAA+WFxOGhomLh0AJSUAKEUEC1tcXFxcLzsyACpOTEBCIgAAHjI0R0dHR1FCHAAAAAA=","--aannnnaaa-oo-oo-ooooaaaai-iuuaaa--nnnaaeeeee----"],"最近パスつけて物販来んねー（笑）":["line-79f1f13d0d3cb6b2.mp3","AAALHB5AXFxcGQALLFxcXFsbRlNEIz5PKQMTIAAVXEsAAABPWVdRRRoMTTgAAAAAQ1BJOygAJldPRkM+QkFER0RCQkQ4FAMAAAA=","---aaaiiii-iiinnnaaaaaauu-uu-uuu---eeeeeeuuu----nnaan-uunneeeeeeeeeeii----"],"おめでと♡ 誕生日おいわいできてよかったよ〜♡":["line-237311e4373ee1e8.mp3","AAAMMTZDTktJGUhcTQsANldcVDEAAAAAAAAAAAAAAAAAACkuSFVcXEgvW1xcTRs9Ty0AAAAAEEhKTVNaT1BcXFdRFVxGChMTAAAPRUQ+P0NDDBY+TSwAAARVRkJFR0hOTFFXXDkHAAAA","--ooooooeeeeee-eeooo--------------aaaaaaaaanoooiii----ioooiiiaaaaiiieeii--eeeeeeoooooa---naaoooooooooo---"],"ドスコイ!!とか言ったけど…会社名か!?":["line-689171dc3a23e173.mp3","AAAkXFw5FyYSACERIyklFgAAAAAAAAAAAAAAAAAAACA6ARsuMicDAAA4MQAXOSYVXFxcPBoAAAAAAAAAAAAAAAAAAAAAABMvXFxcRyckXFxbXFE4MB4GAAAAAB0rNDQmAAAAAAAAAAAAAAAAAAAAAAAAAAAA","--ooooouu-uuuooi---------------oo-aain---aa-eeeeeoooo-----------------aaaiiiiaaaaaeeiii----aaaaa---------------------"],"めっちゃいつか会えそうじゃん!!!":["line-7ab9bd225153ce70.mp3","AAAnVlxcSAAAAAADOVxcXFYJCh0AABRZWldFByBNTVFUQCEgQ09SSBhTWlZNPysWCAAAAA==","--eeeee-----nnaaiiiu--aaaaaaaaaeeoooooooooaaaannn---"],"ワンチャン今日もパスで入れそうwww":["line-966bac5f7942a823.mp3","AAAZOElHOwkiS1ZPQw4aQFxcWTdHXFoPABE2RBgbDwo1XE02QDMzNCE3VjsTTlxJFwAAAA==","--aaaaannaannnnooooooooo-oaaaaauuueeeeiieeooo-------"],"このポーズ、ユリヤンレトリーバー!!（笑）":["line-01d5dd6e6322169b.mp3","AAAACzA4QEc4AAAHB0FITk04DhIsQDojABAjP1xYHlBcVFZWU0lLSDgNAAAAAAAAAAAAEyZDMAclTFFDXFdTPw9cXFxbVVlcXBsAAAAA","---oooooo--ooooooooooouu-uuuuuuuuiiiiaaaan---------nneeeoooooiiiiiiiaaaaei----"],"いろいろとおえらい方なんだね…!!!":["line-9472d057bc24c8fe.mp3","AAAYQkhVXFtWXERVXDgFClxcXDAAAAAAAAAAAAAmOkNKSkZSXFxQHwAyRgcHSUU1ODw8ODQdP0gwLTlIRjQTAAAAAA==","--iiiiiioooiiooooooo---------oooooeeeeai-oooooooaaannnaaaeeeeee----"],"本当にだれか分からんクオリティw":["line-52670be58e0ce2b7.mp3","AAAAClhcTjcAAAASTEVGREBHTT0tBjAjKjotAAAZHzg0Mi4AAAAnNTcyQT5CRUIrGglGXFxcSEdNGgAAAlxcXFMeAAAA","---oonnn---oooooiiiiiiiaaaa--eeaaaa---aaaaaaaannnnnuuuoooi---iiii----"],"私の論文、たのしみすぎる!!":["line-0f2175eabc8e3d02.mp3","AAAAAAAAHx4ADEIzJCQiTFVVUlRASlxaVFpWQTVWXFxVUjkCDSVNRkdRPSwtRVRXW1IiFyZMP1pcXEdcXFwWAAAAAAAAAAAAAAAAAAAAAA==","------aa-aaaaiiiooooooooooonnuuunnn-aaaaaaooooiiiiiiiuuuuiiiuuu----------------"],"名古屋までうれしすぎるのに、この表情…":["line-6bd51bcab5328174.mp3","AAAoTFxbLyhcXFxZSUVKT0crMUFHRUhEP1tTNTZCWC0iG0wbQFdGRFhITUZEPkxWTywBAAAECTlGTlBDFBBWV1lYJzNcXFxGAAAAAA==","--aaaaaaaoaueeeeeeeeeeeeeeeeeeeiiiuuuuiiiuuuuoooii----oooooooooooooooooo----"],"CD買いながらも、もらってたんやw":["line-3e908113c9136d79.mp3","AAARJzMvVFtVT0cqSltZWkIIDhw9RklNTVFQNTJaVlxaT1xcXFxcMgUAAAAAADZIUVFcShQAB001Ai5NTElKVFpVRycAAAA=","----------------aaaaaiiiaaaaaaaaaaaaooooo-----ooooooa-aan-eaaaannna----"],"いつもナゾの立ち位置だよねw 話しやすいけどさ!!":["line-02e6f492fef71478.mp3","AAAsTBQACD5cXFxcVEIPBAQAAABAXFxcJDpcWE1CMwgRKSwACiJESD8JFzotQVVFPTg0Mzo8Q0I1HQAFAAAPKk1aV1g7HSE/VFxcQBQVP01LGApFSiEqQC0OD0FYW0UjAAQAAA==","--iii-iuuuuoooo-----aaaaaoooooooooa-aaiiiiiiiiaaaaooooeeee-------aaaaiiaaaaaaaauuiiiieeoooaaaaaa----"],"アップルウォッチ？ めちゃうらやましい…":["line-588846f1e1cf618a.mp3","AAAFHRoAAAAAIUIrSkc+QlhcUwAAAAABLC9PU0VHJwAAAAAAAAAAAAAAAAA2QjgMAAYuV1hcXFxcSVxcXFlbWElDQT8qKCUYPT5AQkA4LCojEwAAAAA=","--aaa----nnuuuuuuuo-----onnniii-------------eeee-eaaaaauuuuuaaaaaaaaaaaaaaiiiiiiii----"],"なんのガッツポーズなの（笑）おもろい":["line-67578d1a5402bdac.mp3","AAAvSE9QTVNSWFwtK1xMBgALKDwNAAVVWFVDFDhBPTY0MTQ+QCUAAAAAAAAAAAAAGEVIV1xVXEdcXFxXSi0AAAAA","--aaannnoooooaaa-aanu-uoooooouuaaaaooo----------eiiooooooooooi----"],"（笑）私、いつもたのしそうすぎるw":["line-ea4000c3d46d1257.mp3","AAAQMwMAK0MoJSkmV1ZSJAAOXFxcXFwqBTlKTVJXVi8oT0UnL1hcXEYTEUsxDUtZTjlGPjw9P0lTRxcAAAAAAAAAAAA=","--aa--aaaaiiiiii-iuuuuooooaaaaooooiiioooooouuuuuiiiiuuuuuu----------"],"オールスターズ めちゃきんちょーした…":["line-df4813dd569de964.mp3","AAAAAAAAAAAADFxcWVZcVVZcLCkpBwtGTE1LMgwjNzc9QTsMAA45XFweAA9LXFxbUgwnOlRPUUgkOScAH05ISTIAAAA=","---------oooooooouuuu-uuuuauuuuueeee-eeaaa-aiiiiinnnnoooooo-iiaaa---"],"このTシャツ、しゃべるな！って意味？":["line-07b52208a91af9dc.mp3","AAALI1xXVFFbSQ0ACRhRU1FLLS89XEoRABAiTFRLNzomUlYnTVxcO1hKTlBcXFwwAAAACVdPTEpDPkBASkY4LAAAAAA=","--ooooooooo-iiiiiiiiiiii-iaaauuuaaaaaaeeeuuuaaaa---nnneeiiiiiiii----"],"いつもおもしろい動画作ってくれてありがとよ!!":["line-bd4c72d0856ab924.mp3","AAA/XBIHFUdXVUlQT0c/RUpQLCsmUExWXFxYSxdCXFxcWCZMQAcQJAALRU4TAAAwMgAALjU6RCwAAEVTMQAAEjo3NkgqIE5EAQ5EQkNNXFxcIwAAAA==","--iiiiiuuuuooooooooooiiioooiiiiooooaauuu-uuuu--ne--uuuue--eee--aaaaiiiia-aaooooooo---"],"本当仕事できそうな感じ、ズルいw":["line-ee9f50b1dd3d0941.mp3","AAAAKlxcVE8VCFVcVTkxL0cyNlkULUgiPT0QCRspMihMUE4+QDgfAAwkLC8tLhYUMjclAhBNXDxcXFxLLw4AAAA=","---oonnooooooiioooeeiiiiiiiiiiioooooooa-aaaaannniiu-uuuuuuuui----"],"早くおしごとで一緒になりたいなあ…":["line-d6bd46d4bfebfaa8.mp3","AAAAAAAAGzFcXFxcNQAGPVxPUEI0PlA9XFw2ClhcSSdKRUFALS81PVBSVExHQ0hGRFEtACJDPz87Pj9LSUlHSUdIRUhMSEAgEgIAAAAAAA==","------aaaaaaa-uuuuoooooiiioooooooeeeiiinnooiiiiaaaa-iiiaaaiiaaaaaaaaaaaaa------"],"動画つくるのうますぎて見習いたいw":["line-b55fea2d430e4da5.mp3","AAAlXFxcXFwaJVQ5BAAUIgAAFUdcRVxWRUNIQzIPNkxcWkkwIBonTBU3QQAAMk5GSUtPSUdEPkNAQ0IsAAAAH01JR0E/KwQAAAQIAAAA","--ooooooaaaa--uu--uuuuuuuuuooooooooaaauuiii--eeeeiiiiiaaaiia---aaaaii---------"],"チョコたべてね♡":["line-35534c0a090a5739.mp3","AAAAAAAAAAAAAAATPVYrACNcSQgWRVgoS1xICABCSUVSXFxIBgAAAA==","-----------oooo-ooooaaaaaaee-eeeeeeee---"],"そのまがおぐあい！！（笑）":["line-7db198aa859dc0b1.mp3","AAAJFSdGRUxbWU8sAAAAAAAAAC9GUEIBMlpRXFxcXDkHFFJLLAAAKkdYXFQzIgQAAAA=","--oooooooooo-------aaaa-aaaaaaaaooouu--uuaaaae----"],"めっちゃ上手だったー!!":["line-c5218940bfe61575.mp3","ABFNWUYHAAAAADpcXEkrOVxcW1xYIjRcN0Y/MwAAAAA7QTcxJSQfIiEjHx4cHRoaGxMPCAAAAAAAAAAA","-eeeee----nnaaaoooooooouuuaa----aannnnnnnnnaaaaaaaaa--------"],"私の可愛さ分析した？w":["line-84f23d698bed85c7.mp3","AAAnRAQPW00dEiFJVVZcUBYAHCFROU9cXFxJIRQvTiEKRVxcTSQVSSwAHko7FwAAUFhTGAAAAA==","--aa-aaaaiiiooooo-ooaaaaaiiiaaaauuunnneee-iiii--iaaa---"],"わたしめっちゃ悪いかおｗ":["line-48853e306a8a5c93.mp3","AAAKCQAKLyYYGRY9R05NTSMAAApGXFxcXFxLT0k0AAYURU5aWFBHQ0A0DwAAAAA=","--aa-aaaaaaiieeee--nnaaaaauuui-iiiiaaaaoo------"],"私の前説どうだった？":["line-6f07b145dfbc4264.mp3","AAAAAAAAAAAAACESF0U0OS1LXFxPUFRVTEohHkU1EDFBHFxcXC9cUAoAABxCPkU9KQUAAAA=","----------aaaaaiioooooooeenneeeuuoooooaaa--aannaaa---"],"今年は私の夏になったー？":["line-84eb2779aa5d562b.mp3","AAASM0QAWFw8LyVFQVdcXEIHDQkDAAAAAChcIh1cVTwxTFtcXFJVUUxCCA8hVlxaT0hHQ0c1AAAAJ1RRVldWRg4DBQA=","--ooo-oooiiiaaaaaaaa-----aaaaaaaiiioooooaaaauuiiiiaaaa---nnnaaaaa-a-"],"怖い話はすごくキライ！":["line-cc0d2b07f3944445.mp3","AAAAAAAAFztRQkpcXFhJQjgnQkpLSUlJOiImJFVGXFxMHREUOkQdOFA/EgAZRE44AAAKEUNQXFxcU0pDQjMcAAAAAA==","------ooooaaaaaiiiiaaaaaaaiiaaaaaaaauuuuooo-ouuu--uuiiiiiaaaiii----"],"お金はらって来たwww":["line-94e49562d66f209e.mp3","AAAAAAAAAEQ9AABDT0xcXFdHMkRcPVxcPQUATUIcHQAASUk7GQAAAA==","-------oo--oaaeeeaaaaaaaaa-nnee--iia----"],"一緒におしごとしたいな！":["line-8cd4956a8d824d40.mp3","AAAOT1QzMC5SXFhTU1pcXEw7UElSXEkLPU4xHgA9VU1JWVxWXFZUVlpaUkdBOSsTAAAAAA==","--iiiinnnnoiiiiioooiiioooooo-iiaaiiiiiaaaaaaaaaa----"],"HAPPY BIRTH DAY〜！ 当日にあえてうれちい♡":["line-1c7a536ea1a5daee.mp3","AAAGTlwpAAAAAA1NXFxaQ1dcXFdTMxEQIRVcXFxUQSoZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM1XFxZIh5DDAosTVlRSEU+PTgnAAAtQD0iAAAAAAAAACVFNlBZQQYAFhpJQzQfAAAAAA==","--------------------------------------------------------oooooiiiiuuiiiiiaae--eeee-------uuuuuee-eeeiii----"],"私のうで？ なんでスキなのwww":["line-3743a8beea1cd88f.mp3","AAAMJQA4TDQ0QkdaWVpcXFxYJVdTTFFURhYAAAAAAAAAF1xcVjYpXFQyLRgaNU1ENDg7OzMnFQAAAAA=","--aa-aaaaiiiooooooooooeeee-------aaaannneeuuuuiiiaaaaoo----"],"あの人と話、合いそう（笑）":["line-081a7ee3b4552f83.mp3","AAAAAAAAAAAAAAAAAAAAABE+S1RcWjAmAFJcEgBcXD87TU5PVVAzMDYtP01LS0dGQSYAAAAAAAAAAAAAAAAAAAAAAAAIXFdYUDo6PVxcXDMLAAAA","----------------aaaooooi-ioo-ooooaaaaaaaaiiiiaaaaa------------------aiiiiiioooeii---"],"体こわしすぎ！ 大事にしてっ！":["line-6b2657d420596fff.mp3","AAAbKzM/R0M/FlxSFAASPFxcV1FNJy1cWyggWFxFUlwxEQAAAAAnTUZKVToXKFRKOEdMPjYwCAQ5PioBAAAA","--aaaaaaaaaaa-ooooooaaaaiiiiuuuiii----aaaiiiiiiiiiiiiii-ien----"],"頭がいい人の方がスキ！":["line-f2a8a947c817ae1d.mp3","AAAAAAAAAAAAAAAAAAAAAAAAAAAALjoZAEVcXFxcXFxCLFFQSVNQVlxSIR0AAFNbVVpNRjkuRU5MOhAgMycaICQAABlBUUkaAAAAAA==","---------------------aaa-aaaaaaaaaaaaaiiiiii--ioooooooooooooaaaaa--uuuii----"],"お金はらって来てエライぞっ!!":["line-663871aaec22611d.mp3","AAAMAAAcM0BERUpIPRwdQElIW1wpBAAiSh8DGgwAAA9PTU5JSTUSAAAAAAAAAAAAAAAAAAAAAAAAACg+QVNcXFxcRRpcXFsJAAAAAA==","--o--oooaaeeeaaaaaaaa--ane-ei--iiieeeee-------------------eeeeaaaiioonnn----"],"肉離れまでして…よくがんばってくれたね!! 泣":["line-0da403d87528f082.mp3","AAA4XEYHADpaJVxbW1xcWlxcUkxMTTcpSD0cHQ4AIFJDIQAAAAAAAAAAAAAAU1wwByBcTAgYREZDSVhBRlM1AAA2SgUAEj8fRjcADzU9QUQ9QDkQAAAA","--iiiu-uuuaaaaeeaaaaaeeeeeiii-ieee-----------oooooouuuuaaaaannn--aan-euuuu-eeaaee------"],"ぐれんげうたうのムズいけど、たのしかった♡":["line-c488e487e9829652.mp3","AAAIP1JUXFxZVEweS1NWTEEMACNcXFxSSlxcVVRcVkslG0BaThAQNSglT1hJIwAAAAAAAAAABSI/TVJZOjMwAAoqKw8AAAAlIxYAAAAA","--uuuuuueeeenneeuu-uuaaauuuooouuuuuuuiiiieeeoo--------aaaaaaooo-iiia---naa----"],"このピッタマスク 私らも愛用!!":["line-a7e2bd7bb1c06170.mp3","AAAAAAAQDjY/RFdcTRYDAAAqNxEAAAAAVFxXVlZZUDEiIg8AACc8EgAAAAAAAAAAAAAAAAAAACYpEQA9XEw6Piw7VFZUWFpWQgcFOUFOXFxaXFxcXFxACwAAAA==","-----ooooooooo---iii----nnaaaaaaaau--uuu---------------aaa-aaaaiiiaaaaoooooaaaaaiiiioooo---"],"きいろはあんまりにあわない…":["line-19608d58247c0eed.mp3","AAAJJTpcXFxcPlxLPTU5NC8AADlJQ0lLT01VS0tRWVhRUUxKR0xFQEM+QkI0HgAAAAA=","--iiiiiiiiiiooooa--aaaaaannnaaiiiiiiaaaaaaaaii----"],"フードかぶり珍しいスタイル":["line-6a89f9ef49199c86.mp3","AAAAL1xcXFxYEVxcHAEZM0stJ0xRLjpBNDEyMy4OLD80RjgsDxUqOy85JhUFADMyMjE/LFBLOh0AAAA=","---uuuuuuuuuo-oaaaaauuuiiiieeeeeuuuuaaaiiiii--uuuaaiiuuu---"],"まさか過去問もってくるとはw":["line-9f9b3d2bdacb3199.mp3","AAAaVUMtL1xFCCwxNhsAAAAAAAAAAAAAOzgZABM3XFxcXFxNRDUhEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFcVw8AAFxTDANPXE9cFAhGQjg6O0FOTS0AAAAAAAAAAAAA","--aaaaaaaaaaaa----------aaa-aooooooonnnn------------------------oooo--nne-euuuuuuuoooaaaa----------"],"アベノマスクつけても小顔!!":["line-16f945dba34779f2.mp3","AAAiHx0BTVxcWFxcSlFTRCEXFRIAD0wPByUqABtcRAsLXE9QRT8bAhg9RBQmOTU0MzY9R1lLKQAAAAA=","--aaa-aaeeoooooaaaaa-uuuuuu-uueeeeeeooo-ooooooaaaaooooo----"],"メンバー生誕 全通めざそー！":["line-1494d77c44fe2068.mp3","AAAbS1lcXFxWS1VPOh0fF0tFSzoACkI/OT08JEdUSz8zBhozU0c8RExYOxtbWD8aFDFVUk5QU1JZXFxcXFdNKAoAAAA=","--eeeeeeennaaaaaaaei-iaaanneeeennnnuuuueeeeeeaaaaaaaaoooooooooooo---"],"今年なぜか日焼けしちゃった…":["line-1cfd72341d7c792d.mp3","AAAIDisAFltcODArMVFcVlxBHlxIERpKRRsWRlxbVyEEP1xAIgAYUFwqCwAAQUxHLgAAAA==","--ooo-oooiiiiaaaaaaaeeeaaaaiiiia-eiaa-aaaaa--nnaa---"],"なんかこの写真、おめめぱっちし（笑）":["line-e1d9b08459f06f93.mp3","AAAyXEUUKSkABgorS0lFKidFRCcoIURPUEo5DgAAAAAAAAAAAAAAAAApSFlcW1FaXFxEDAxBTiMAABEyUTszMCtWXFxcOAAA","--aannaa-aooooooaaiiinnnoooo-------------ooooooeeeeeeaaa--anniiiieeeii--"],"新年のライブは毎年きてね！":["line-22dfb1e63475157e.mp3","AAAPKzAuXFxcXFxaUkxMR0pJQlxXVU9BDS5EP0g7PD5FPjxIOgktRygTGjIGCAoAAD1PR1BRUllSNA4AAAA=","--iiiinnnneeennnooooaaiiiuuuuaaaaaaaiiioooiiiii--ieeeeeeeee---"],"本当に1番か〜?! だとしたらうれしい♡":["line-e31024cf923df670.mp3","AAAAAC9ARklKQA0ARlFNSUVSW1xcWEITDytAVjY6XFxbSEAgACI/QUdMTU1QVVVcXFxJGAAAAAAAAAAAAAAAAAAAAAAMOkIRAD9TODITCj0/H0NEPj1COVxcUzM3OElcXEs0HwAAAA==","----oonnnoo-oooooiiiiiii-------aaann-naaaaaaaaaaaaaa----------------aaaa-aoooiiiaaaaaaauuueeeeeeiiii---"],"こまちもりあがりをしたよ!! うける!!":["line-f5d67e0a812064d0.mp3","AAAOEDtYXFxSUDQACidCVVlbWlVTQFxaSQQAADVORw83VFtDTlNRXFtNIBcIACg8Oj1DTVdcRgkAAAAAAAAAAAAAAD0uAAAWXFlWMVxcXEcDAAAA","--oooooooaa--aaiiiioooooi---aaaaaaaaaiiiioooo-iaaooooooo-----------oo--oeeeeuuuu----"],"生誕全通?! えらいね うれしいよ!!♡":["line-3da908094f010931.mp3","AAALGR8qSVJWMgAOUUtOUVw7GlxaVVIuACEqQ1hcXFwNAAAAAAAAAAAAAAAAABBCUFBXVFxYSVBcXFhUSz4fMUMrWFZDMz40S1xTSE5VSExYNwkAAAA=","--eeeeeiii-iaaannneeeenn-nuuuuuuu-------------eeeeeaaaiiieeeeeeuuuuueeeeeeiiioooooo---"],"そんな顔してないw ふつうにびっくり顔！w":["line-e5ea78912d8a5a18.mp3","AAAIFSNTVVFPTkpONQUXKExZW0AlFwI8UFZXUkUsCwAAAAAAAAAAAAAAAAAANEAADCBVXFpcXEALSDsFAAAdXFdcUAsaN1lcXFw1AAAAAA==","--oooonnnaaaaaaaaoooii-ieeeaiii-----------------uuuuuuiiiiii--iinnuuiiaoo------"],"生誕は全員分ちゃんときてよ？♡":["line-c509a2900b6dc1c7.mp3","AAAAAAAAAAAABxAeP0FJSxUAQ1xcWUlBR0gqCDlWUlZcWlxcXFQeMVRYXFwRG1JRTE0oEj4hAAwaAAArSUA6OUBBMyYAAAAAAAAAAAAA","----------eeeiiii-aannaaaaa-eeennniiinnuuunnnnaannoooo-ii--ieeeooooo----------"],"けいおんはやっぱ神だよね〜♡":["line-2a734e6fa85c41e9.mp3","AAAAL1xcXFxcVEpRSENBQj4/QzEGAAApIwAKFD9TUlxaR0BYUUtAPT1DQT9APz5AQD9AQj87OCUAAAAA","---eeeeeeeiiionnnaaaa--na-aaaaiiiiaaaaaoooooooooeeeeeeee----"],"え！ 全部変だよ!!":["line-6bd1780357a3b18a.mp3","AABZXFscAAAAAAAAAAAAAAAAD1xcXD0yU0wpJkNYUE07RjYxLjAuJh0DAAAA","--eeee-------------eennuuueeennnaaaaaaooo----"],"ゲームとかするのいがい!!":["line-2b439c31c610ac21.mp3","AAAAKVNcXFtcTkhLQjYJAA47HQAAKzgkFxYUN1E/Vk9EUEtAOD5IMQ43XFxcVUQiAAAAAAAAAAA=","---eeeeeeeeeuuu-ooo--oaaauuuuuuuuoooooooiiiaaaai--------"],"卒業ってやっぱりさみしいよねー…":["line-1c2661d8d9902da4.mp3","AAAAAAAVGSUiAAASGTcPACVHPERIKwAAACxaVEM6MxsAAAJJQCxGLx8eGjg/SFNKPzU0SFlcXFxcWk9bXFpZWltcXFxXJQ4AAAAAAAAAAAAAAAAAAAA4WlxYNB0LAAAA","-----ooou--uuuu-oooooo---nneeeaa---annaiiiiiiaaaaiiiiiiiioooooeeeeeeeee---------------eeeeeee---"],"変なとこ、よさでもあるよ！♡":["line-a7aa97d82ef51a7a.mp3","AAAAEUNcXFdcXFxGHgAnMQQAFjcuBgAAAAAAAAAHXFw5IUFAFTM/PkU8MzQ/NkdSTVNHR0dBKgAAAAA=","---eeennnaaaa-aa--oooo-------oooooaaaaeeeoooaaauuoooooo----"],"虫事件なつかしいw 今日はおらんかった":["line-2945ba1d1fbe34e6.mp3","AAAwXFwyLThbRCVUWQsAE1xaUEJGRkk0ARgQAC1SQCIpIEVTU041GQAAAAAAAAAAAAAAAAARQ1xcW1VaXFxWUFRWXFxYTDcSKj4xAAAAHEIyAAA=","--uuuuiiiiiiie-eennnnaaa-aa-uuaaaaaiiiii---------------oooooaaooooooaaannna---nna--"],"TIFには色んな思い出あるよね〜…":["line-4e1f4568c41737a5.mp3","AAAMNlw+GhRcXFxSVVNQUVtLRj5GQDVVV1JUUVxcTjFMQjckPFZYNjg8QD4/SENAPzk3NTIyNDQ3Ni4TAAAA","------------iiiiaaaiiiiooonnnaaoooooiieaauuooooooooeeeeeeeee---"],"（昨日）おたん生日おめでとー！ 幸せな1年にしてね♡":["line-57362267e7dae79a.mp3","AAASIUdcVVxcXFxWMgAAISsAIlROSk1DGUJcW1k9IDMyFwIfLTEzNCssUDAAAEZcXFZUWVxHIyMnGT07PDk9RDIVFD9CRUA/QUQ0BiM3R0lISkZER0VCMioZAC82Nj5EU1xZJwAAAA==","--iiioooooooo--oo-oaaaaannneiiiiii-oooooeeee--eeooooooooiiiiiaaaaaaaeeaaaaaa-----eeniiiiii-ieeeeeeee---"],"ちゃんとふつうに来ててえらいねぇ♡":["line-04687299ba6aa02e.mp3","AAAaNE5KPxolSyAVGwEAFS5aWlVLTk8oAhQLAENcMQg9VycAHFFVRVxcXFxcT0lHU1ZYVVJDMg4AAAA=","--aaannnnoooo--uuuuuuuui-ii-ieeeeee-eeeeeeeaaiiieeeeeeee---"],"真実の愛、もっと伝えてください（笑）":["line-127c94fb78e91d47.mp3","AAAEEywkTlxcXFxcN09UFAcgR1BVUUYuEgAxSk5JTkw6EAAAAAAAADFTXEADABVcQQsLIxQAD09QUE4kADxHGRZMOEVXOyAaGVFYXFEiAAA=","---iiiiinnnnniiiiuuuooooo-aaaaiiii------oooo--onooouu-uuaaae-eeeeuuuaaaaaaaiii--"],"昔からたーくさんかわいがってくれてありがとう！":["line-065399dfc7bf609a.mp3","AAAAH1YbAD9cXCgnFAAWTlhUXDcADCBBV1w0BBcXCiJQSU0kFzZKTlFTVDUiTz0AAAtMEQ9IO1w/ACJNTUotOB82XE0FACdUVFxcXDgFAAAA","---uua-aaaiii-iaaaaa-aaaaaa-aa-uaannnaaaaaaaiia--aneeuuuu-eeeaaaiiiaa-aooooooo---"],"次の道進んでてえらい！":["line-84e50f14ab1af448.mp3","AAASHElYGk9cXFZcXFRXV00aABcsTSsaFy4ZFShQWFBQQ1FPFQAMWj8SACk/Oz5cWlpcRBgAAAA=","--uuuuiiiioooooooi-iiiuuuuuuuunnneeee-eeee-eeeeeeeaii---"],"勉強えらすぎ！合格？しますように！":["line-a1ab07db0cf2d3dd.mp3","AAAAKFxbVFo0ARpbXFlVUlI9XE0rKCNXJhdSVUQoAAAAAAAAABdEXFYtH082AxtJSjsqAAAAAAAAAAAAAAAACCEuKFxcXFxHJCAmV1xbXFtZWllZTy0FAAAA","---eennoo-oooooeeeeeaaaauuuiii-------ooooooaa-auuuu------------iiiiaaaauuuuoooooooiiiii---"],"卒業しても応援しててね!!":["line-8b281682c0336480.mp3","AAARJiRDJgAFITRYQx5cXFxcWTc4HgArV05IQkJAQzwwHhcpRkhQWFxcXFZTPDY0CCdZKgALQjAsKTg9QjINAAAA","--oooou-uuuuooooooooii-ieeeoooooooooooooooooeeniiiee-eeeeeeeeee---"],"うーん…健気でがんばりやさんかな":["line-3e2c4e30dc02d838.mp3","AAAIOU9SU1NTU1ZWVlNTUk9KRTwwCgAAAAAAAAAAAAAAAAAAAA0kTFZcXFhNOFxcM0xcRQlWV0pJT1E8TlxcQVtcXFA4Ihs6R0lIJgwzQ0ZNTlFRRz8uEQAAAA==","--uuuuuuuuuuuuuunnnnnn---------------eeeaaaaeeeeeeeeeeaaaannnnaaaiiiaaaaaannnaaaaaaaaaaa---"],"6年ってあっというま…ありがとうね、沢山！":["line-b2539e304a59943d.mp3","AAAjUVg8AAAXXFxcW1xcXFxcUEwbAAAzRTMZADVOOwIAAAAAL1NRUE9HSEZDPkVEPjAwLBYAAAAAAAAOJzpQQCNOSAoOUEtAQkVEHxJHKQYXGC1cRSQJAAAA","-----------eeeeennnnn--nnee-eaa-----annoouuuuuuuaaaaa------aaiiaaaooooooeeeeeeaauuuannn---"],"卒論たのしみにしてるけど…かんたん？":["line-0ce3f0b687912534.mp3","AAANHTEzQQYJKzhbUFxcXFw5E01bWFRPPjo5OVNaW1lcXFgtLwYpXFxATy0AFE8+H0lGR0ZENgkAAB4ZPkZHLgAALEA8Mi4hDgAAAA==","--ooooouuuuuooonnnaaaaaooooiiiiiiiiii-ieeuuu-ueeeeoooooa--aaaaaa--annannn---"],"もしもソロイベする時はぜったいきてね♡":["line-d9118fdb2d5c332e.mp3","AAAjUVxJLywuOjo7OSYoM1hIXFxcXFYQT1xPJioiXDxcPAVASQYbRE81QDgLGkBaIgAAAA5QTFFSHQAUDAAkPTM0QUdPRiUAAAAA","--ooooiiiiiooooooooooooiiieeuuuuuuooooiiiaaaaaeee---eenaai-ii-eeeeeeeee----"],"あ、来た！　ねえ、今日はどんな話持ってきてくれたの？":["line-11b924502dff489e.mp3","AAAmXE8hBAAAAAAAAAAAAyYeAEdcGgAAAAAAAAAAAAgsS1xcXFtVQjEfDgAAABtEXFxcXFs6BThcT1FZWEs2KUpPSUUzJCcuQEA3KwAAAEgwEBUAF0YPACUyLzcRACgvJzM/RS8GAAAA","--aaaa----------ii-iia---------eeeeeeeeeeee---oooooaaaaooooonnaaaaaaaiiioooo---onee-iie-euuuu-eaaooooo---"],"おはよー。まだちょっと、ねむたみ。そっちはもう起きてる？":["line-50f7fa1e174e9204.mp3","AAAGODMoQVxcXFxcXFxZVFFWWlZNNQoAAAAAAAAAAAAAAAAAAAAAAAAAADFQVyVWXCMSI00XAAAAQVRPQz46MB4VEAAAAAAAOlNXXE0ZETs1OjpAR0lKTjoTAAAAAAAAAAAAAAAAAA4eSzQGCzZcXFxWXFVFQjhBLAEVAAlXQRVAPk1JGAAAAA==","--ooooooaaaaaoooooooooo--------------------aaaaaaaaooo---onnnnooooe-----eeeeeuuuaaaaaiiiio-------------ooooooonniaooooooo-i-eeeeeuuuu---"],"おかえりー。ね、今日おもしろかったこと、一個ずつ言わん？":["line-142a54543257be98.mp3","AABANwAAKltcWFdcSUZcXFo5HAAAAAAAAAAAABxFWFUnBAAAHFhcWFdQPkFPRywsM1JcXDYRQlwvBgA4NwYZPxwAD1FJMRUAAAAAJ0ELAAAADDxcLiNIJQUNH1FSUVtSXFBKRTMVAAAAAA==","--oo--ooaaaaeeeeiii---------iieee---ooooooooooooiiioooooaa-naaooo-ooooo----iii---iioouuuuuuuuuiiiaannn----"],"今日はふたりでグーしよ。なんのガッツポーズかは、撮ってから決めよ！":["line-f8c9af950e64cbe6.mp3","AAAADSlcXFxcT0o/LSoSDwsAJlxcP1xcUzVPSywNRlBPS0hKJzAuG0ZFQEBESEMyDAAAAAAAAAAAAAAAAAAAC1RcVVFQUkZGQzIVMUEoAAADIDYbAAdOUVBJLCEwIA0pODc0NDIWCwAAAAAACUhcMAAAABBbMQg0XE5NSC0OGkFcXFxbUklIS0cyAgAAAA==","---oooooooaaauuuu-uuaaaaiiieeeeuuuuuuuuuiiioooooo--------------aaaannnoooooaaa---nnu-uooooooouuuaaaaaaa-----oooo---nneeaaaaaaiiiieeeoooooo----"],"え、ほんと？　どこがかわいいのか、ちょっと詳しく聞きたいんだけど。":["line-ab235caa93eb8091.mp3","AAATRzocBjBcWVUfAAA8XFw7CwAAAAAAABZcXA4UXFxWXEwMNB46UUJQXFtcW1xaTk4jACZJVFA5BRAlUy0AHj0CFxFCVFpPOjklABtBDBkYAA8ZAAA8S05RTz87MwAdMhYxRldcVkw3HAQAAAA=","--eeeeoooooo--onooo------ooooooooooaaaaaaaaaaaiiiio-oaaaaaaoon-no-oouuuuuuu-iuuii-ii--iiaainna-aaeeeeooooo----"],"おめでとー！　今日、直接お祝いできてうれしい。ケーキはもう食べた？":["line-3cf306e9625c50e8.mp3","AAASMz5LU0wkVEoMBVxcXFxcOQAAAAAPIlxcXFI6IgAAECg4AB0lKlQTAA1TVE5NVlJLXFxaNEItBxEAJUA3PzA9SCkmMT5WSSQAAAAAAAAAAAAAAAAAAAAON1xcSwoRJlhFPDk9QUhIT0ovCilRVQ9FQwIFMDU8QjYKAAAA","--oooooeeeeeeeeoooo----oooooooo--oou-uueeu-uuoooooiiaiieeii-eeeeuuueeeeeii---------------eeeeeeeeiiiaaaaooooaaaeeee-aaaaaaa---"],"いってらっしゃい。終わったらまたおいで。あとで続き聞きたい！":["line-928df8ed6055a76f.mp3","AAAbPS0DAAAACkdUS1ZaWDgqKi0sMDxMSVNcWDUAAAAAAAAAABk/R1xcRwYAAFxcTVlITUpGIQAxXFxWWVhTTBBNXFopAAAAAAAmO1IKEFxcPDpGLQYdPDkaTFchABhINQAMNjsECTBPGQBGXFtZUyoAAAAA","--iii----inneeaaaaaaaannnaaai--------ooaanna--aaaaaaaaa-aaaaooiiiieee-----aaaaooooeeeeeuuuuuu-iii-iii-iiii-iiiaii----"],"お手紙って、紙のすみっこに書いてあるひとことまで読んじゃう。交換日記みたいで好き。":["line-bd41d17ed53c17d6.mp3","AAAuTgoAXFwlTVRQXFxcXCsLAAAAAAAIWltSOAYAAAAAAAAVGzxXXFxcXFdQTzYjJTZGRERFFgAACUFSXFNBCwAgM0lJSBUAAClOSkE9MTpDLBoMACJQHgAFSiYDD0xOU1FBOTAiOzY7PUVNVlxRHEJJR0NAJgAAAAAAAAAAAAAAABsZXFxHBxVKWlZOTFBQQAYAEkJcXFxcOg5OUkchUE4gGA8AFjdJKQAAAAA=","--ooo-oeeeeaaaiiii-----nnneee------aaaaaiiiioooooouuuii--nnnooii-iaaaaa--iieeaaauuui-iio-ooo-oooaaaaeeeeooooooonnaaaau------------ooooooooooaannii-nniiiiaaaiieeeeee-uuii----"],"ね、今日のこと一行ずつ書いてみよっか。そっちのページ、何から始まる？":["line-78701f8b00ecd2c4.mp3","AAAZQ05CKwQAAAAAHFxcXFxXU1w+EC1IDgxBRD47BxQlPCk0VVxcRhMxMAIRNAURLENDRREMSDczODc7PTEMAAAAADVIFQAAAAAAAAAYKkkdABAySVZcVgsAU1xcXFwvJUZURx0AAAAeRlxRPD8MDTNYUVw5KDo+Ghs/RkM8PjJPW0QlAAAAAA==","--eeeeo-----oooooooooooooooooiiiiiiioooouuu-uuuuaaaaiiiieeiiiio----nna-------oooo-onniioo-oooeeeeeiii---aaaiiiiaaaaaaaaaiiiaauuuuuuu----"],"北極も食べたいし、つけ麺も捨てがたい。ねえ、今日どっちにする？":["line-af7e468daec0c5b6.mp3","AAABXFkKABNPTAcbXFxcXCwIQVY0P1whDlJOUVRDMisvMldcWDoJCiENACRcXFdYUVJTU1FKRSkoEQA8TBo/SjAAADlCQUA/NyYAAAAAAAAAAAAAAAAAAAAAAAAAAAAANUtRTklANiULAAAAABNDXFxYGlxcFQAkO1VbUDgWDz4UTE47GAAAAAA=","---oon-nnoouuoooooooaaeeeaaaiiiiiiiiiiuuuu-uueeeeenooooooo-uuueea--aaaaiii----------------------eeeeeeeee----ooooooooo-onniiiiiiuuuuu----"],"辛いの好き？　わたし、ラーメンだといけるのに、カレーだと急に弱いんだよね。":["line-33cf38e5fad5e0a5.mp3","AAASFVJcSVtcV1RSUU5OMBQQEAAADiA7RUtFAAAAAAAAAAAAAAAAAAAdShAAU04rHRsqXEoRAAAAAAAAAAAAI1NUXFxcXFxbW1FELEUjACtDQzEADEdULktNUUpDPkJJRBAAAAAAEBo2PE5bXFgTXFwMAT0oAAAAAAAZNlxcU1FaXDQAAAAAADtDOkBDTVhcSUFBPzo0OkdQUS0AAAAA","--uuaaaiiioooooooou--uiaaaa--------------aaa-aaaaaaaii---------aaaaaaaaaeennna-aooi-iieeuuoooooiii----aaaaaaeeeaaa-ao-----uuuuuiiii-----ioooaaiiinnaaaooeee----"],"いちご！　あまいのに当たったとき、もう一個だけってなっちゃう。":["line-69ffe31f874aa24b.mp3","AAArRRwAAyI3SSIAJVxcXFxcRSAAAAAAAAAAAAAAAAAAAAAAAABAXFVcU1xcXFlPSlBHPD4+QT02NBMAGz8+FwAANEMjABs/JgAAETBKSjUhEAAAAAAAADZUXFxcXFxJFwAcRVwZVU8rABxbUQsAADA6REE7NxcAAAsbMS0sJR0SEQAAAAA=","--iii--iiii-iiiooooo------------------aaaaaaaaaaiiioooiiiii-aaan--naa-aoo--ooiiiii------iooooooii-iiooaaa-eeee--nneeeaa--annaauuuu----"],"いちごのショートケーキって、上のいちごいつ食べる？　それ、ちょっと聞きたい。":["line-3cfd8dd99643232b.mp3","AAA0NAAAGD1cRUJcXFtVXFxSPjhHWFw8BSZRIAALRU9JJAAMMx4AAAAARFxcXFM1BAcCAAAAT1xcWU1PS0sgCz8aDzFNFy5cXD4JLjoBAB83HhRATSFGRSQ3R0NURxoAAAAAAAAAAAAAAAAAAAAAAAAABh0eSjpXW1lJDAstUxcAJDICGxAAEDcADVlYTyE=","--ii--iiiiiioooooooooooooooo-ooeee-eei----nnneee-e----uueeeooooooiiiiiiiooooi--iuuaaaeeeeuuuuuo-------------------ooooeeeeoooonn-oo-ii-ii-iiiai"],"わたしはストレートが好き。たまに三つ編みすると、なんかそわそわする。":["line-f42b1c6424b579db.mp3","AAAJHAAAJ0IkJCcjU0A/Pi4iGAALXFxcV1xcXCQBHjwqHjEiDxARAAAOI05SKgAAAAAAAAAAAAAAAAAAAAs5TlRRUk1RUlNRUkciAAAABjRcXFJKR05HLCQcV0lUThAAC1xcXFxTLQAAAAAAAAAAAAAAC09VPwshOCYmI1xcXE4pKB9AOzcxHh0bJzEkT00uAAAAAA==","--aa--aaaaaaiiiiaaa-uuuoooeee-eooaaaaau--uiaaa---------------aaaaaaaaaiiiin----nuuuuaiuuuuuuuuu-uoooooo-----------oaannnnaaaooooaaaoooaaaauuuuuu----"],"髪って、切ると長かったときが恋しくなるんだよね。そういうのない？":["line-8d01dfc69def16c1.mp3","AAAGGT1EXFxMKQQAAAAAACZcXFxcUToTAAAAAAAAAAAAAAkPT0c2XFYPAAAXXFxaVk5OSlBQIEZcJwBBXD0CAFJbFhRaRAMSV0UuWEYPARtPXFBFLzoaAEZPS1BTUUpYVlNVT1FLRkRGT1VcW0kaAAAAAAAAAAAAAAAADRVQVE9YXFVRUFdRUEhQUU9QS0ZIPk07AwAAAA==","--aaaaiiii------nnnneeee----------iiiuuuoo--ooooooooaaaaaa-aan--naaooo-ooiiiaa-oooiiiii-iuuaaaauuunnnaaaoooeeee------------ooooooouuuuuooooaaaaiiii----"],"え、受かったの？　やったー！　今日それを言いに来てくれたの、うれしい。":["line-c69c7c4d74c4e029.mp3","AAAlXFlHKA0AAAAAACBLCSosNyYAAAAjPD5JSkYyBwAAAAAAAAAAAAAAAAAAAAAVOFNJCwAAAABbXFxIKw4AAAAAAAAAFDxcXFItLBdTVj5cXFxcWlxcW1xaQhMZAAJMHhJBTUNDKQIsQUVOSUtRVEVTRSEjHRI7SkAjAAAAAA==","--eeeeee-----uuuuuua---nnaooooo----------------aaaaa----nnnaaa-------aoooooooooeeeeoooiiiiiii--ieeeuuuu-eaaaoooooooeeeeeeii----"],"おめでとー！　いちばん最初に何した？　合格ってわかったときの話、聞きたい。":["line-f157711d1554da67.mp3","AAAuQUNMT00eXFwpAzlcXFxcWx8AAAAAAAAAAABFJAMuS1QuXFxVVk0nHxc9TFBCKCo7QD9ERUZNS0tJSUU/KiwAEDI9SEY6GwAAAAAAAAAAAAAAF0ZcXEcHOFMuACNcWR8AAAAwOCQ4PCUAJU9AAAApRigQQSYAMUpORjYkOUBCPz4mIx9OXEsZAAAAAAAAGi0IHToEEFxcXEw8IAAAAAA=","--oooooeeeee-eeeoooo---------ii-iiiiiiaaannnnaaaiioooiiiiiaaiiiii-iiaaaoo-----------oooooooaa-uuun---neeaaa-aaa--nnaooo-oiiiooooaaaaaaiiii------iiiii-iiiaaii----"],"勉強してるとこ、ちょっと想像しちゃった。まじめな顔してそう。えらいねえ。":["line-aa492174c07d6ee5.mp3","AAA0XFxcSyQALlxcXFwlAABKXEpcIQdTKwUmXFs1AwcpTyMAABNBKBMZLEtKTEATGltXUzshGBEuPCQAAAAaXFANAAAAAAAAAAAAAAAAADBJRysaM1VcXE5SUkQWExYiSUxLOyACADtTKBgUHVtcQhMAAAAAAAAAAAAAIz1INlBPTU9OXFdNRkEuEAAAAA==","--eennno-oooooo--ieeuuuuuooooo-ooon--noooooooooooooooooiiia---anaa-------------aaaaaaiiieeeaaaaaaoooi--ieeeoooooo----------eeeeeeaaaiieeeee---"],"どの科目がいちばん得意？　わたしにも一問、かんたんなの出して！":["line-c82f5e6129984281.mp3","AAATXFFITUs2ByJHV1xSPAMUSCgZQz5FOQoMJkJFSVxSUUggTTgAABVbXFxcXEEGAAAAAAAAAAAMNA4gWks7N0pcWFVQV05LWFMZDjBLUFJUUFVQOhwAAAAAACI3XEswBRBcU0tPS0ZHUE1KOlBcNjQvAABNWVxcWEIWAAAA","--oooooooooaaaaa-ouuaaaaaiiiiiiiaannnn--ouuiiiii--------aaaaaaaaaiiiiiioooiiiiiiooonnn-----aaaaannnaannaaooooaaiii--eeeeeee---"],"おやすみー。言いに来てくれたのうれしい。わたしもおふとん入ろ。":["line-75e5a7e7184c2556.mp3","AAAiRk1UXFc2ICErT0dJTUlKUE9CPDIUAAAAAAAAAABIXFxcVFJZXE8eABsVABdcTQwbRzZXSw0bQUBARkBFRD9ITkEoJC42V1YrAgAAAAAALUEROFxIMjVDVFpcXFxLEw0AAExcW0VIT05NTkssUT4cAAAA","--oooooaaaaauuuuuuiiiiii--------iiiiiiiiii-ii-iieeeeuuueeaaooooooooeeeeeeii------aaaaaaaaaiioooooo--uuooonnnnaiooo---"],"もうねむたい？　じゃあ、おしゃべりの続きはまた今度ね。おやすみ。":["line-6eaa8a2cce838003.mp3","AAASLUNXTEE7PDtER09QUS0JD1JOTkxLQkE8QTkPAAAAAAAAAAAAAAAAAAAAAAAAAAAAASBcXFxcXFxcXFxcXE5AUT0gPVQTRlk9SFxcVks6EhdILC9VLwAMREhFRkE3PDw9PjYDAARJSEtJLwsDEE1PTEoqQjk6PEBIQhwAAAAAAAAAAAAAAAAAAAAAKVRcWVZSMhgPO1dYVltcTRkAAAA=","--ooooooooeeeeuuuuuuuaaaiiiaaa----------------------aaaaaaaaaaaaooooooaaaeeeeiiooooouuuu-iiiiiiaaaaaa---aaaaaa-ooonnnooooeeee----------------ooooooaaaauuuuuii---"],"サイリウム、ちょっと高くしてみて。あ、そこ！　振ってくれたの見えたよ。":["line-3883a043868c2164.mp3","AAAMDxIqPTM8SFBYQStcXFtcXFxcP0tMUkQwDQATLlpNEQAAADw5CAAsLw4APFQeABM7MhsMAAk+PjtAQz8VAAtANyMAAABSTx4AAAAEFCBcUwkWXFxcGwUAAAAAAAJcTgsAQ1wVEUFRXFwsAFFcWFlYWlpHU1RTVFEQADFNPz5BQkdKTTYAAAA=","--aaaaaaaaaaiiiiiiiiuuuuuuuu-oonnn---ooo-aaa-aaa-uuuuu-iiieeeii-iiee---aaa----ooooooooooo------uuu-unneeuuuu-eeaaooooiiiiie-eeaaaaoooo---"],"ね、せーので一緒に振ってみよ！　せーのっ。ふふ、今のそろったね。":["line-860e403dfc9da366.mp3","AAArWlxcCwAAAAAADRY4WFhRUlNBPh8tMSMAAC0cGxccO0BGSTEURzECAABJTFxIRkNPTkNEMAkAAAAAAAAAAAAIERVUXFxcXFxVT1JRVFlbIQAAAAAAAAAAAAAAAAAAAEVcTTdcXFxcWVFJPilLWVhYV1VPSjAYTk1JVUscAAALTEpLS1pECgAAAA==","--eeeee------eeeeeeeeoooee--iiinnnooiiiuu---nneeiiiiiooo----------eeeeeeeeeeeeeeoo---------------nuuuuuuuiiiiiaaaaaooooooooooo--nnaaeeee---"],"ちょっと、こっちまで笑っちゃったやん。もう一回その顔して！":["line-e728b421b12aa759.mp3","AAAPNi4AAAA2W1Q+FAAAAAAAFStLDwAgQVVcV0NIST9NTkFLQx8AEkQmAABDR0EzMjw2GQAAAAAAAAAAMVxcXDEIACNcVCUdLVVSUUYMF09ZXFxTNiojAAxcXDgAAgAA","--oon---nnooo-----oooo-ooniiaeeaaaaaaa-naa--nnaaaaaa--------oooooi-iiaiiooooooaaaooooii-ieee----"],"笑うのがまんしようとすると、余計だめ。ね、今の顔、写真に残したかった。":["line-69303e9884c5580a.mp3","AAAAAAAAABg9SUk4VFxcXFxQWlxIHTUwLTAuMTo8JSUkMVVcXEABAzQqFhMvNjI6JQAACVhcUSkEAAAAAAAAAAAAAAAAADo8EgAXLzo9QCgLSEhDTU1USSUAAAAAAAAAAAAAAAAAACZMXEYcAAAAAAAAAAAAGVBcXFxcSU1JHgAPNlRXXFxcKwAAAAQiIDIxMjUwVldaXFxYUkkYABRQQCYRAApGDAA/UCMAAAAAOj0XAAAA","-------aaaaaaaaauuuuoooaaaaaaaannnniio--oooooouuu--uoooo--------------ooo-ooeeiiiaaaaaaee--------------eeeee---------iiiaaaaooo-ooaaaooo----aaiinnniiiiiiiio-ooooo-iaa-aan----naa---"],"今日の話、途中で笑っちゃったね。また続き聞かせてよ。ばいばーい！":["line-4e4c05f72edfa917.mp3","AAAGFCZSXFVaT0cvLz08QkkrIh1EQiMADCo2AQkpS049L1NQT1xcRFxcNgYHK1g3AAAwQktOTVEhCgAAAAAAAAAAAAAAAAAAACktABFcXD8HITs8K0hGDBBCMgMLDgAUXFwwFjs2ABdPS0hNXFxcSRUAAAAAAApEQ0U9CU1YUVFcXE03BQAAAA==","--ooooooooooooaaaaaaiio-ooo-oouuuueeeeaaaaaannaa--nnaaaeee---------------aa-aaaaauuuuuuuuii-ii-iiiaaae-eeeeoooooo-----aaaaiiiiaaaaaii---"],"会いに来てくれてありがと。次はそっちから手振ってね。わたしが見つける！":["line-5793af5b28b3dcf9.mp3","AAAAAAAFXFJZXFxcXFxGECMEEFNDCiFKKklGDgArOjQzMTtQLERVPBAADE1WXFxcNw8AAAAAAAAAAAAAAAAAAAAAAAAAARxJQFpcXFhcSyggL0w9EQYuEwAuWVZFTjUCED9bNhEgUSgIAAAlKSs7QkpJHQAAAAAAAAAAAAAAAAAAAAAAAC0uATpJNSEhXCtUVFBXVDUOFSoAJFxcVVxSJQAAAA==","-----aaaiiiiiiiii-iieeeuuuue-eeaaaaiiiiaa-aaaooooo--------------------uuiiiaaaaaaaooooon-niaaaa-eeeeeeuuu--nneeeeee------------------aa-aaaaaaiiaaaaiiii-uueeeuu---"],"ね、今日のことひとつ教えて。こうやって交代で話すの、ちょっと交換日記っぽい。":["line-26887015405eb04a.mp3","AAAjRVVOLAAABEBcXFxcXE8dEkg/CBlTSBsPAEtcPQMbRFxaXEUdGRhTUVE2DAAPWlo2FQAAAAAZMlxRVEksAABHLQAMN1ZSOAcANkdIUB5NTy83WVpcWFgxGRFATEFJRy4FAAAAAAAAAAAHIENRFwAXXC8HJB5cXEgLFEpWUUZSVVY9CQAVR1xHEAUAAFZbT0gmAAAAAA==","--eeeee---ooooooooooooooooi-iio-ouuuuooooiiiee-eeeee----ooooooa--ne-eooooo-oooaieeeeaaaauuooooooooo--------ooonn-noooooooooooooaaniii-inniii--nnooi----"],"えー、そんな顔で見られたら照れるやん。……でも、うれしい。":["line-a5ace944902fb191.mp3","AAAAFD9JVVxcXFxbWlpWV1JTV1RRUEkjDgoWQE9IRUBATkELACBRW1xcPRFRRj87QD06XFxFSFw7AAA4QD03PkBBQSQAABA2SkFcWz5bW1NTSkQ6Kx0AAAAAAAAAAAAAEkxJTkxKQj08OCkjOkdBUUklKilLXFw7HAAAAAAAAA==","---eeeeeeeeeeeeeeeeeeeeeeeeoonnnaaaa-aaaoooeeeeeiiiiiaaaa--eeaaaaaaa--eeeeuaaaaaaaaaan----------eeeeoooooooooooooeeeeeiii------"],"待って、わたし今めっちゃ楽しそうな顔してたよね。自分でもわかった！":["line-47b0dfc6ffc46d48.mp3","AAAiSE0cAAAAAB4/Rk9bXFxcPwMwWlAlJi1cXFxZUE1FQzU3QElOQwsAAAAAAAAAHj40ChNKWVBaWkomKicXFUBcXFlSVEhCFgATL1NPTk43IQ4AO00QGEdEPzguKjZESlNJHwACCQwNCQAAABc3XD4fXFxWW1xcXFxYWVJKPhgADj9ORQMAAAAAVU83BgAAAA==","--aann----neeeaaaaa-aaaaaiiiiiiiiaaaeeeee-------nnaaaaaaaooooiiiiiooooaaa-aaaoooiii-eeaaaaaaooooeeee--iiii---iiiiiiiuunneeoooaaa-aaaa-----nnaa---"],"むーん。今の顔、写真に撮ったでしょ。もう一回するから、今度はかわいく撮って？":["line-2e820b7d98291796.mp3","AAAAKz1HS0pHT1BTWFM6CgAAAAAAAAAAAAASR1BcXFxaWVw5AAYvRU9YV1ZcXFw5EgAADxojPjUjJSM9UVNTVFFBDC1ZTAsAKk03Gj8uICwmV1xcWi4AAAAAAAAAAAAAAAAdSE9TOQAAFVxcXD4eHVxJXDMFRFxOW1xcSAEAAAAAAAAEDUtNT0ZJTUQ8IA4NLT9GT1VRTRAAFDwDDzQxGQAAAAAyOzk7KQAAAAA=","---uuuuuuuuuuunn----------iiiaaaoooo-ooaaaooooaaa--aiiiinnniiiiiiiiiioo-nnaaeeeeeeoooo------------ooooo--iiaaiuuuuuuaaaaaaaa--------oonnnoooaaaaaaaaaaai-iu-oooo----nneee----"],"あ、目が合った！　そうそう、そっちに振ってるよ。やっほー！":["line-251889f1dab48ee4.mp3","AAAARVxZNRAAAAAAACY/VVwvKltMUU8nAAAAAFZbPx4AAAAAAAAAEihcXEYdMVxUPRojUioAABk6SEQ6KSQ5EAAAMDoyODQ8SlAsAAAAAAAAAAAAACJFXFVcTRUKBUtcW1xcTzggAAAAAA==","---aaaaa-----eeeeeeaaaaa----aaaa-------oooooooooooooo--onniiiiuu--nneuuoooo----------aaaaaaaaannnnoooo----"],"なんか、うれしいのに泣けてきた。ちょっとだけ待って。ちゃんと、ありがとって言いたい。":["line-567096b2216d8ec3.mp3","AAAAAAAAAAAAAAAAAAAAGjArMDokAAAxKB4aFQAAAAAAAAAAO0ZRRD89P1xcXFxcWlFRSENJQ0AbAEU8ADU6CBQSAAA/XDsSAAAAAAAAAAAAAAAAAAAkIUcJAAAXUlJHXD0ASVxYW1xcPAYAACdcXFAjAAAAAAAAAAAAAAAAIh1MTUVHMwBAXFQ7BAAAAAAAB0JDXFwdVVwkAE9cOQAAAABPVkAaAABJXEcUAAA5W1E/HAAAAAAA","---------------aannnn--aaaaa--------uuuueeeeiiiooooiiiiaa-ae-eeeii--iaaa--------------oonn--nooaaa-aeeeeaaa--nneee------------aaannnn-nooo------aaaaiiiia-aao----nnne--eiii--aaaai-----"],"後ろまで見えてるよー！　ね、もう一回いこ。せーのっ！":["line-d5bc0df23d4de7cc.mp3","AAAXHyEsKFdcSFxZUVlcXDdNV1JVW1ZQV1pNKwE5V1VCXFhUTkpQV1VcXFxcXEoiAAAAAAAAAAAAAAAAGE5WU0NHSktLNQAAAAATXFxTRT0YAAAVRls5AAAAAAAAAAAABw4TOlJVVFVTU1RTTFZYUUpBEwAAAA==","--uuuuiiiioooooaaaeeeiiiiiie-eeeeuuuuuuuoooooooo------------oeeeoooooo----iiiaiii--iiio---------eeeeeeeeeeeeeeeeooo---"],"話してくれてありがとう。そんなにしんどかったんだね。今、自分を傷つけてしまいそう？　ひとりでいるのが危ないと感じたら、近くの人に「そばにいて」と伝えてね。":["line-3b2b697f38d02689.mp3","AAAOOURPU04xLRcAGD0AAA8lPy48NhEAAAA3SFFUU1I4VT8oNzcmAAATNzczIgoAAAAAAAAAAAAADg45RkxVVktDSEtSUSwmJUNbW1NGWicQQlw9BgAJRkNERDQxMzk9REEyGAAAAAAAAAAAAAAgUFlZVElIRkZAMxoAABRGTRgzWVxcXFkoBhUrWDlLRw4BDgAgVCcFPjsjJDBLTEA2PjoZEy1AOzM1MCIAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwwAADpcXEBcXCUTXFxcXDZcXFxcWVEiKTo6PkQmAEJcXFxcXFxCAzAzABgrOTo8RDQbKAUAIjAwJi0jJBkXAAAAAAAAAAAAAAU5GgAaWjYBABZcXFxWTScFAAQ8UlFVVllcTBIAAAAAFRZcQwhPTElZXFxcXE0NAABSXEYOAAA2RxYAEx8AADBCQ0EvAAASPDtIVVxaTSsAAAAA","--aaaaaiiie-ee--euuuuue---eeeaaaiiiaaao--oooooo----------oooonnnaaaiiiiiiiiiiinnoaaan-nnaannnnaaaeee----------iiiiiaaaaaai--iiiiiiuunnooooiiuuu-u-uueeeeeiiiiaaaaiiiiooooo----------------------ii--iioooiiiiieeiiuuoooooaaaaa-aaaauuai-oo-ooaaanniia-aaaaaaaaa----------iii-aaa--uuuuuooo--iooiiiiii----iooooooaaaaaiii--ieeo--ooo-oo--uuaae--eeeeeeeee----"],"言葉にしてくれてありがとう。今はうまく説明できなくてもいいよ。今、自分を傷つけそうな気持ちはある？　できれば、信頼できる人にも今の気持ちを伝えてほしい。":["line-3acea5702e605e2b.mp3","AAAMG1sTGFxcPVxTWFxcXFouLhMAKzkGByI/ND8+EwAIV1NUPSIAAAAiNC9cXFxMTUIjAAArPTQxKCANAAAAAAAAAAAAAAAAH1xcXFxcXFRSUUcoACVRXFxcPgATPDEVEzMZABNAWVxSUVE6GFMZCidXWlNNOAYUBQARPzw+ODcyMjxOVlRQQkJOW1pFFAAAAAAAAAAAAAAAAAAABjVSXFxcU09PPRAAHxlOPxIsW1xcXFxcOhAMGi8kE1k/EQoYABhYPyQbOFJKRkc0KAALEChHSkY9DgAXGkBAQTckAAAVM0dDNkZAOSgTAAAAAAAAAAAAAAAAAAAAAAAAAAZLSAgTFk00WlxRFwUvVE5MQjYlEQAAAAUcKitFXFxcWltWWUkdSE0NAw9PSE9cShsAAA1MS1JNUE1RXFxZVT4SABhATldSTExORzQAEBtLUUtIHwMXOkZDEgcaBgNDUVQyAw5IOCVGNhgfG0NRTjgeAAAA","--ooooooooaaaaaiiiii-ieeeuuuuue-eeeeee---aaaiiiaaaa--ooooooo------------iiiaaaaaaaaa-uuuuua-auuuuue-eeeuuueieeeeeiiiiaauu-ueeeeeooooiiiioooooo--------------iiiiiaaaaaa-iiiiiiiiuunnooooiiiuuuuu-uueeeeooooaa-aaiiiiio-oiaaaaa--aaaaauuuue-------------------eeeeiiiiieeeeeeaaaaaa---aaiiiinnnnaaiieee-eiiiuuu--iooiiiiiiooooo-oiiiaaaooo-oiiiiio-ioooooou-uaae-eeeoooooooiiii---"],"今は助けを呼んでほしい。日本にいるなら119番に、海外なら現地の救急番号に電話してね。電話が難しければ、近くの人にこの画面を見せて「救急車を呼んで、そばにいて」と頼んでね。":["line-8baca4c7f3d50874.mp3","AAA+XFxcXE1QRDc6NiAAFzM0GRIMAAk9XFdLSUVDP0RJUlEkRz83NDQhFh8mIzIeDQAAAAAAAAAAAAAAAAAAACRCRCQXRlxcXFxcXFFLS0gxTlhQWFNMSUBNSklEQS4AKiEAABdcXFxLCQY5PQAEFFNcXFxIElZYVVBMV1xcXFxcWUsUAAAAAAAABxJJW1xTGEJUUlBPTkpGO0JFPhkOU1tVSB4ZOVFMPxoADz9cXCIACEBaWk0lWlNLSUwiUks/PjgpDTw6ODU2OTclGQUAJjJEVVxOIAMAAAAAAAAAAAAAAAAAAAAOQ0hOTU9SW1tMQ1RZXFxcVyMqRAMQV0smKh8BKlxVRFdEMllNORUAAAAAAAAAFysAO1w9AghZXFhJPBcNADBMU1xQIQslPUlMQRFKTlNcXFNOSEhNTlxbNhI4NwQLPzoeAAEEAAAAAAUTUlxcKwIRUlxcTCgnUUtFR0tNSUZHVVJGV04mBwALEhpLP0lTTk1QTUdCLgAJWlMPEVAxABwtNDs3Ly0wLSMoLDdHUEw3FQAAAA==","--iiiaaaaaaaaa-aaaaau-uueeeeooooooonneeooooooooii---------------iinnnoonniiiiiiiiiiuuaaaaaaaaaa--------------------aaaaannnnniiiiiii------aaaaaiiiiaaiiaaaaaaaeeennniiiioo-ooouu-uuuuuuaaannnnoooiiiieennnaaii-ieeeeee----------------eeeennnnaaaaaaaauuuu-uuuuua-aaiieeeaaaa-------ii-aaa-uuuuuooo-ioiiiiiooooooaaaaaaeenoooiiiie-eeee-------uuuuuu-uuuuuuaaaaooooooonnneee-oooooooaaaaiii-iieeooo-ooaooneeeeeeeeeeee---"],"ひとりでいるんだね。今、連絡できる人に「今つらい。電話で一緒にいてほしい」って送れそう？　今すぐ自分を傷つけそうなら、日本なら119番、海外なら現地の救急番号に電話してね。":["line-2c62b8c57579bfb0.mp3","AAANAABcXFxaXD8iXFxcXDdcXFlZUlBRUFRSUFZRPx8AAAAAAAAAAAAAAAAAAAAYU1xcXFxUSz4nAAAAAAAAAAAAG1RcXFxZVlwTH1M9R1kgAB5VRlxcMgsAGlhSWVtRSkAUAAA6XFxcXE8sAAAdHUE/Uk1KRCcIAAAAAAAAAAAAAAAAAAAAAAAtTlRbWllbXFInW1xcXD4qKyg2WVxcXFxHDCJcPCJLSTNBOjdbXEwSAAAAOUMpCxkqAAsuSTpKQB8fGVRcXFxAFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVWFNZUEEmERQfQys6SiEAIUJOGzdYVU9PUEEQABM0JBZMMQAOIQAXTkAiHzpJSEdAOz09QVNZV0QqEAAAAAAAAAAAAAAAADlRRyobPFFLTU9QSUQ+SDIIMBgAAB4kRUovBAAkKAUAGB5YXFJFFjNNSUdCLgsAAAAAAAAAAAALFUVcXEkhU09KTU9KSkRLWVpLFAAADjxXT0tBDBwpSExLNQAFEllcVhkRJ1tcXCJJWU5GSDU0TEpHT1tXLwxXTUE/OTQzLycdIwEAMjg4RUlLQCAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","--i--iiiooiiiieeiiuunnnnaaaeeeee---------------iiiiiaaaaa---------eeennnnaauueeee-iiiuuuu-iioiiiiii--iiiiaaa--uuuuuuaaii-----------------eeennnnaaaaaeeiiinnoooiiiiieeooooooooiii---nneeeo-oouueeeeeeooooo-------------------------iiiaaaaauuuuuuu-iiiiiiuunnoo-ooiiuu-uu-uueeeeoooooaaaaaaaaa------------iinnnoonnnaaaaaaaa-------------------aaaannnnn---------aaaaiiiiiaiiaaaaaaaa--eeennnniiiioo-ooouuuuuuuuuaaaannnoooiiiiieeeennnaaai--ieeeeeee--------------------"],"教えてくれてありがとう。今すぐの危険はないんだね。今日のうちに、信頼できる人や相談先にもこの気持ちを話せそう？　ここでは、いま一番しんどいことからでいいよ。":["line-65a99f194cf31698.mp3","AAAAAAAAKDAnJSFHSkQ+BwA5QAUAHEoyTEMEAC4xEgE2Pko5RlIzAAA9UUU5BQAAAAAAAAAAAAAAAAAAAE5cXFxcOh4cFEQOQE5MSj8eAA8GAAk6S1BNTk1KUEtMTEpKUE80Q0JBSElKRTkZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABSg0XFxcW1xYRkNCPjEDAA8lPkNCRFxcWDUYAAAAAAAAAB4sNFFcXFxcUlZSWFwjQlwSABFZTEtcNRMPAAApNTU2PTczLgQAAAAAAAAAAAQZGlxcXChEXFxcVyUYTTsAClJcXFxYU1BIMAEAEDxUVE0tAA9BUE5LRBMAIVBcUk44FxRBTElGLBY5SBwVFVNZVFxaRhoAAAAAAAAAAAAAAAAcHw4AACZaSQxOXFxOPU1ZUVFYWVtXTUIbAAAAAAAAAAAAAAAAAAAADVxcXFxPRUFCRioAABgiRgc2XFNPT0wyNz4nUlVTUUFZXFxcXEQLBg4/GgAvKQALKDIyPUEyCS5AMScrP0hIPDYzLyctMDEpBwAAAA==","------ooooiiiiie-eee-euuuu--eee-aaiiaaa--ooooo---------------iiiaaaauuuuuuuuoo-oo-iieenaaaaaaaaiinnnnaaaeeee------------------------------oooooooooooooo--oooiiiiiiii-------iiiiiinnnaaaiieee-eiiiuuuu--iooaaaaa----------ooooooooaannaaa-aiiiiiiiio--oooooo-iiiiioo-iiooooooaaaeeooooooooooooo------------ooo--oooooeeeeeeeaaaaaaaa---------------iiiiiiiaaaa--iiiiiiaaannniiiiiiinnnnooooiio-oo-oaaaaaaaeeeeeiiiiioooooooo---"],"連絡できたんだね。返事を待つあいだも、できれば誰かのいる場所で過ごしてね。来てくれた人には、さっきここで話したことをそのまま見せてもいいよ。":["line-507b9f840d266415.mp3","AAAkT1xcXFMtEjYvVzAWBBI2NTEvLS86Q0k/GQAAAAAACENcXFw5LFxTT0hAPigAFCw2NzYlEDYxOkhROgAAAAAAAAALRzEAHVxcXE8FW1IsAAA6VE1cNhA2TlBHPT81Mj4HMTQhJDQuNkAdHyUkFkMxIBsAKj5DUFxQIwAAAAAAAAANCwAgXFgPEyVcQkpFFAAeR0U9FQQAE1dYXFxVVEY6Q0ZGR0I5Kx0AAAAAAAAADRsWVlEKAAALMCMADiodACxRM1xWMiJOXFxVSzIgAAlHFQAyNAcAIUI/PDMRDw83Q0VHUFZcXFxcXFVcUjcfLEwnAi1SXFpOSUdRUVVXV1BOVkUgAAA=","--eennnaauueeii-aaaaannaaeee-----eeenniiiiioooa-uaaaaaiiaaooo-------eee-iiieeeeaa--aaeeeaaaaaoooiuuaaaaoooeeeeuuuooo-ieeeeee-------ii-iieeeeuuuue-eeaaa--iioiiiiiiiaaaaaaa-------aaaaaa--nni-ioo-oooooeeeaaaaia-aaa-ooo-ooooooooooooooaaaaaaaiiiiie-eeeoooooiiiiooooo--"],"うん、聞いてるよ。ひとことでいいよ。今、いちばんつらいのはどんなこと？":["line-1652d3192c44322d.mp3","AAANXFxcUBkAAAAAAAAAAAAAAAAAAAAAAAAXKEYGAE1XOztQQk1cXDUAAAAAAAAAAAAAAAAAAAAAAAAACB0AEVwgIVxRBzVXNg47PT42P0RBPj5EVE4xAAAAAAAAAAAAAAAAAAAADE9XVU9HPz0zCgATRTUATlxbV1gWBBJNQlxcXFxcXFxVUkc+NRU9Sk1KRDIGChoAAB02REsuAAAA","--uuunnn------------------iiii-iieuuuuuoo-------------------ii-iiooooooooeeeeeeiiiioooo---------------iiiiaaaaii-iii-iiiaan-nuuuuuaaiiooaaaooooonnaaa--ooooo---"],"話せるところだけでいいよ。ここに書いてくれた言葉、そのまま信頼できる人に送ってもいいんだよ。":["line-912f181d2a956923.mp3","AAAAIldcXFxXIxtcWFxcFhFEMwEUSVZTVUcWT0IEFVxOFlxcWDcUJUNcXFhZXFxVTU4pAAAAAAAAAAAAAAAAAAAARAYDT1xcXFpIFBJEXFxaIwc5IgAJMTRBKgAAJRcAACMWACQ7Mxk5WFxXSD80KBENCUFLS0lKVE9PUllRRSUlJkVSS0pNT1FLRD0+QyIACi5FRkpLIQgADjpAREE6OB0ACDktAAAAME5TTj45OUJKTU9UR0FBPz0/PkA/MQQAAA==","---aaaaaeeeuuuuuuuo-ooooooaaa-aeeeeeeeeeiiiiiiooooo---------------oo-oooiiiiiiiaaaiie-euuue--aa--oo-ooaaaaaaaaaaaooooooooaaaaaaaaaiiinnnaaiieee-eiiiuuuu-ioiiiiii-ouu---neeeooooiiiinnnaaaoooo---"],"楽しみにしてた日がぽっかり空いちゃうの、さみしいね。いちばん会いたくなるのって、どんなとき？":["line-20046e261ec4a442.mp3","AAAAGkNcXFtcNCouVVxcXFxcXFxKJxkAI0k0Aig2IxUTPzcKIUVJRkI7KhkRAAAAAAAAAAdEIQAAABhcXERcXFxcV1BMCAAePklEP0JATFNcXFxKMRoAAAAAABAcLUJKU1M6Ki8wQlpWS0ZGS1FWTzogAAAAAAAAAAAAAAAAAAAAAAAAKQIAHi8lADVcVk1MUFNSTBAASUwEGENNS0A9REZLTE5MSkUwAAAAAAAAABJERDg1Kx4XAwAdV1FTUUpGQAMAIiEAAA0IBCQuP0UtBAAA","---aaaaaoooooiiiiiiiiii-iee-aaaaiiiiiaaaaaaaa-------ooo---nnnaaiiiiaii-aaaaaaauuuuoooo-----oaaaaaaaiiiiiiiieeeeeee------------------i--iii-iiiannnnai-aa-auuuuuaaauuuooo-------nnnneeee--ooooonna--ao--oo-iiiii---"],"すぐに気持ちを切り替えなくてもいいよ。もし話したくなったら、今も覚えてる場面をひとつ聞かせて。":["line-8628e9601feb0449.mp3","AAAAAAAAAAAAAAAAAAESHlwnE1xcXFEwAA0RTlxcVy4AGDBHSDIAAA5BF1wQAAxGRUhNVlAyAwYABTxKU09FOSo2RlVPR0RAPUE4FQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhcXDs2WFknOVBJRjcdFQALKA4AGEFKQjcqAAAIJy81QUlSRCwUAAAAAAAAAAAAAAAAAAAAAAA4XFxcXFxcXFxaXFxNKC9cXFxcLwAXUUpESyU7UEtMUktIRUNDRklSWFNYSzEPEwAAPVwyABoMABMTAAMnOSEWESgIAAAwRVBBHwAAAAA=","--------------uuuuuuuuui-iiiiiio-oiooo--oiiii-aaeeaauu-u-eeeeeeoooiiiioooooo------------------------------------ooooiiiiaaaaiia-aaa-uuuuaa--aannaaaaaa-----------------iiiaaaaaoooooooooeee-eeeuuuuaaaaaaeeennoooooooo--iio-uu-ui--iiaaaae--eeeee----"],"そこまで抱えてたんだね。ちゃんと話そうとしなくていいよ。今日いちばんこたえたのは、どんなこと？":["line-20001cbbb31dcdd7.mp3","AAAAAAAAAAAAAAAAAAEaNT8AKU1cXFxcUiNcLw4WKRwAD0lXVUYLE1wuAUtSSFJFMDJATlFXXDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhdDUFRcRg4WTzgiLk1cXFNEHRo8XFxcFBJQRSUjG1lcXE8bBBAAAABTVEIfACNCVkxNR0dXXFxcWTILAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAELG1RcXFI+LyMGAAAgSFMLU1xcXFMtAiZbNQAIU1xZUjsGDDMwLjEuJSQlJiUkIiEiEgAfUVxbVEYyEQATGwAADBgbHh0PAAA=","--------------ooo-ooooooaaeeeaaa-aaaaaaeee-aaaaannaaaeee----------------------aaaannnnnnoooaaaaaooooooooooooooiiia-u---eeee-eiiiiiiooooooo--------------------------oooooooiii--iiiiiiiaan-nnn-ooaaaaeeeaaaaaooooaaaaa-ooooonna-ao--oooooo--"],"何を言えばいいかわからないくらい、しんどい日もあるよね。少しだけ、話せそうなところから聞かせて。":["line-6bfeeb87591e0482.mp3","AAAAAAAAAAAAADVUXFxcXFxcXFxLUE5DU1xRPldQRkc/KAANKjUxMx8AGlBMXFxbWlhNRTwKAA1COjY1Kh8AAAAAAAAAABEsOUpcXFxZXFxcXFwlEjxLSkE8RUxRXFVAMi03RklCNhQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGC4jFDY1KisjCDU6CgAAKDsyFQAABAgHAgAAAAAPMVNcWEo2GBlVQBUePUZDSFBORiMLMhsILkw3UzAFIzorSEAMFBQACy0pEBYsMgAAHDUxFwAAAAA=","----------aaaiiiiiooooooieeaaaaiii-iaaaaa-aaaaaaaaaaii-uuuuuaa--------iiiiiiiiinnoiiiiioooooaauoooooeeee----------------------uuoooiiiaaaaa--eeee---ea-----aaaaaeeeooooooooooooaaaooooooaaaaaaaaai-iiiaaae--eeee----"],"その人のこと、心配だね。まずは「話してくれてありがとう。今、自分を傷つけそう？」って聞いてみて。今すぐ危ないときは、そばにいられる人や現地の救急に助けを求めてね。":["line-149583d76c2f5dff.mp3","AAANGR5HTE1PVVMyGAAAEVNRRj5FPhMADzIHABQ1QD1ANCYqNy1ESEMuAAA9QkFGNDJJSkhGSktSXFEnAAAAAAAAAAAAAAAAAAAALEZMW0oRJTpWSkhHSkMwAAAAAAAAAAAAAAAPMEJKTU1KNyEADFEaAAASUjlNRRQAABY/QD47QTpCXCs9XEQBAA04OysdAAAAAAAAAAAAAAAAAAAAAAAAACpcXFxcUUlGHQAAAAAAAAANLUY2ACVaXFxcXDkDFzEmF0xBDRQfADNcRyQnNk9NTks1BwAAAAAAAAAAAAAAAAAlLQATHzFIIQAWSUdNTkIPABQ0JBkBAAAAAAAAAAAAAAAAAAAHSVxcXFxcTiIbIENHM0lAOEA3JVxcVlxcXFgLEEkyAhAjNSQ9TE1GNSQOAAAAAAAAAAAAAAAAAAAAAAscMUlDBVxcWFxcW1hZU1BcXElcXExbXE8aAAA/XFxcTUVGR0ZAHgASWVxcVjATKT1QUUYzAQ4QXFxRDBE9VVZcW1czBC0/NyYeADlcXFxTTUdBGgA+S1FORgoNOkBAPkNISz0dAAAAAA==","--oooooooooii--iooooooo-ooo-oooooiiiinnnaa--iiiiiaaaaaaaeeee---------------aaaauuuuuuaaaaa-----------aaaaaaiie-eee--euuuue--eeeeaaaiiaaao--ooooo-------------------iiiiaaaaa-------iiii-iiiuuno-ooiiuuuuu-uueeeeoooooo-------------ne-eiiii-iiieeii-iiee---------------iiiiiaaaaauuuuuuuuaaaaaauuaiioo-ooiiiiaaaaa----------------aoooooooaaaiiiiiiiaaaeeuui--iooaaaaaaaa-eeeennniiiooo-ooouuuuuuuuiii-iaaau-ueeeeoooo-oooeeeeeeeeeeeee----"],"うん、聞きたい。ライブでも、ふとしたひとことでも。今、いちばんに浮かんだのはどんな場面？":["line-2809094be7121862.mp3","AAAAAAAMHD1LRlBRTjUCABUyIgAAEhcGAAAGOTczJRUAAAAAAAAAAAAAAAAAAAAAAAggP0tWVVMgHkhbPDxcW1xcXFxcXFtCLAAAAAAAAAAAAAAAAA4OABhLUjc6LgAAMzMyFBgIAABCVBkADC1CDwARND4kKDkrNjI0ODEiDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdHXFxcXFJNQiwEIyYACCdcRzdcXFpcXFxcWVRJCAAbP0xPVFBCTEZPVEpCPDkiATRcXFxcUjgzGgszMDU9Ozs/Qzg4FgAAAA==","-----uuuunnnnn--iii--iii--iiaaii-----------------aaaaaiiiiiuuuueeeeeooooo------------uu-uuuooo--iiaaai--iio-oooo-oooeeeeeoooooo---------------------------------iiiiaaaaaa-ii-iiiiiiiaannniiuu-uuuuaaannaaooaaa-ooooonnaaaaaaaaaaeenn---"],"会えなくなってから、ふと会いたくなるときってあるよね。今、思い浮かんだ場面があったら聞かせて。":["line-e97d9114bab2bfa4.mp3","AAAAADhOU1dcWVlWHwBCSlBSTx0AAB82AAAXODpFVlxbUD8qIAQAAAAAAAAAAAAADQAAWVwxAAAzRFBVIgBNSQAOUFBZV09KSgkZPRYABykmAAAAADQ4MjpCPElDNSotP0lLUExHOysRAAAAAAAAAAAAAAAAAAAAAAAAAAAAXFxcXEQrBQAAAAAAAAAAAAAAAAAAABBWXFxcXFxcXFxaTA8AFkJcXFxcLU8aB0NDR1RSTElEHjE0LwAAADAsJSkeAA8LABM6MBoVOigAADpcWj8UAAA=","----aaeeeaaaa-uuuuaa--an--naaaaaaaaaa-----------u--uuo--aaaii-aa-uuuuuaauuooo-oii----nneeaauooooooeeeeeee---------------------iiaaaaa---------------oooooooooooii-uuuaaanaaaaaaaaeennaaa---anaaa-ai-iiiaaae--eeeee--"],"うん、聞くよ。今日はどんなことがあった？　話したいところからでいいよ。":["line-0e138707608b58be.mp3","AAA1XFxOIgAAAAAAAAAAAAAAAAAAAAAAAAANDAAAABlcXFxcWVpKGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADhdLXFxcWlxYSEQ9HQAOXFxcW1RTS0MfABIvEAAvSDMAMjMxNzsPAAAAACg8NzEWAAAAAAAAAAAAAAAAAAAAAAAAAAAJN1xcXFxQJyQAAEVcW1MNGTsOAChERlFJDAAhODQ1NCsAJkc+MBQ7R1dUT0NDQz9JSx8AAAAA","--uunnn-------------------ii---iuuuuuooo--------------------------------oooooooaaaaoo-oooooonnna-aao-ooo-oaaaaa----aanaa--------------------aaaaaiiia--aaaaiiii-oooooo-aaaaaa-aeeeeeeiiiiiooooo----"],"そっか。もう少し聞いててもいい？　いちばん心に残ってるところ、聞かせて。":["line-ecf5449b0101ea04.mp3","AAAIFBsPCAAAAAAAAAAAAAArJRoAAAAAAAAAAAAAAAAAAAAAAAAALVxcXEghIwcCGFw9OjEeAA8WS1wqDFw4CU5aXFxYUFNbXFxcWlJUWlQ0AAAAAAAAAAAAAAAAAAAAAAAAACtUGgstVB85XFxLQBkxTAcLTlxLXFJZVFhTSz81Bg0/WSkAAB1PPzVCHAAfMxIAFEFGT1xcShkBAAAAAAMSCgApSS4dE0A8BAAaUUYZAAAAAAAAAAA=","--ooooo----------nna-------------------ooooooou-uooiii-iiiiiiieeeeeeeooooiiiiiiii-------------------iiiiiiiiiiaannnnooooooiiiiiiiooooo--nneeuu-ooo-oooooooi------ii-iiaaaae--eeee--------"],"うん、話してくれてありがと。もう少し話したくなったら、続きも聞かせてね。":["line-f672b2144b3f2583.mp3","AAAAElNcSzUbAwIOKFNbUEAsJCsaABAzAAAfUjVVUh4AAAxSQSAAAAA0SCBUNw81LwEAKDsjAAAAAAAAAAAAAAAAAAAAKVxcXFxcHiALABxHXE8iKChJNiA+W1xcXFxBJiIAEUIbABFJWlxZUjUEAAAlNDdJXFtWQi8aBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAqJx0iXEMFGEBcXFxaMBMcFwAbNUQrGi0yAAA4RFdcXFlGEgAAAA==","---uuunnn--naaaaaiiie-ee--uuuuue--eeee---aaaiiiia--aao---------------ooooooouu-uooiiiaaaaaaaaiiiii-aaa-uuuuuua---nnnaaaaaaaa---------------------------uuuuuuuuuiiiiooooi-iiiaaaa--eeeeeeee---"],"うん、また話したくなったときでいいよ。今日はここで、いっしょにひと息つこっか。":["line-9e2e143dcb4aa658.mp3","AAASSVxcXFw9HwgAAAAAAAAAAC9VPggpXFxZEgwDAAAcUFxcVCcTB0sdEE9cXEgNNzQHQB4CPB4vPDg8Qj88PTk8Q1I1AAAAAAAAAAAAAAAAAAA6XFxcUFVcUk42EwAwNg0DRT4WTU9LIAAAAAAAAAAALUssGBQcI1RcWFlYVS4PAABKVVxSBwAqLAYPGwoOPlMoBAAAJFUuAAAAAA==","--uuuunnnnn--------aaaaaaaaaa---aaaaiiiaaaauuuaaannao-oiiieeiiiiioooo--------------ooooooaaaoo-ooo-oooeeee--------iiiiiinnnooiiii--iiooi-iiiuuuuuuo---nna----"],"卒業おめでとう！　今日までおつかれさま。いちばん思い出に残ってることって、なんだろう？":["line-d409bd276368e334.mp3","AAABFhZFRQsAABAgQlJLCSNcXFxcXFxcShEAGzsuLDtANBFXXBcGHVxcNwAAAAAAAAAAAAAAGTpcXFxOVFFSNBQ/OTkkABkeAAs+PkZJJBkuPEZLXFxBBAAAAAAAAAAAAAAAAAA+FQAmLkweS1xcXFdJGgAAIDo+QEdEQiVJVkdHTkpEQTADE1Q+AAAARk87UzIIOjkHEkNBGgAAAE9SSz4eAAAAAAAAAAAAAABBVFRSPVdOQUlITU1EGAAAAA==","---ooooo--uuuuuooooooooooo-ooooooeeeeeeeeoo-----------oooooooaaaeeeoo-oo-uuaaaeeeaaaaaa--------------ii-iiiiiiiaaan--nnnooooooieeeiiio-ooo---oneeuuooooooo---nneee-----------aannaaaooooooo---"],"来てくれてありがとう。今日はどんな話しよっか？":["line-34965f2dc483e612.mp3","AAAAAgAAOi0AABMsHTk6EQABL0M4Nyk8JQhGQCwAADpXWVtcNAEAAAAAAAAAAAAAAAAIHltcXFxcXFFEDgtVXFVVXFxYRjwsNkNISUlDOhsnJjVQRSwAAAAAAxMbJSUoW1xJGgAAAAgfJS44VVw0CAAAAA==","------ii--euuuue--eeaaaiiiiaa--aooooo-------------oooooooaaaooooooonnnaaaaaaaaaaaaaiii-----iiiiiiiio---onnnaaaaa---"],"一杯いけるんだ！　じゃあさ、最後のひとくち、ちょうだい。":["line-9669afbf3108a778.mp3","AAAADRgDAAAAADg/SVVUOwMAGlxcSFxALTgwV1xGMx4AAAAAAAAAAAAmXFhXVlEwFBNbXFxcLAIAAAAAAAAAAxI4UlxXLgJPRzg9PDIbFQAOSiMSRicAASYySjUAAAAAAAAAACQ5T1BLHlxcWkEnAAAAAAA=","---ii-----innaii--eeeeuuunnnnnaa---------aaaaaaaaaaaaaa---------aaaaai-oooooooo-iiooou--uuii--------iiiiooooaai-----"],"一杯かあ。わたしもね、言うだけなら三杯いける。":["line-176b81367f60a316.mp3","AAAACEgzBgAAAEJTXFwhAAAqPj1IOi82QT0/QjwfAAAAAAAAAAAIJR0AD0pGGiYyS0tMQkFSXFsyBQAAAAAAAAAAAAAAKFlcXFMfXFYJFlxTVVRGQlU5IRQUM0RKQkBcXFhIDAMiXFw/UiwAAAAAAAA=","---iiii---inaii--iiaaaaaaaaaaa--------aaa-aaaaaiiiooooeeee-----------eeeiiiuuaaeeaaaaaaaaaaannnnaaai-iieeuu------"],"え、そんなに？　ちょっと待って。わたし先にお水もらっとこ。":["line-bed62992efac34b5.mp3","AAAANFw3DRsjTVxcXFxbXFxYWVNMPwYAAAAAAAAAAAAAAAAAAAAAAAkYKAsAACQ7P0E8JAAAAAYdHwgAAAAAAAAAAA8aADFDKiAeFg44DAASPFtcWllVU1JbXDgLOFhcXFJFUUcGAAxPGQAONiIAAAAAAA==","---eeeeeeeeeoonnaiiiiii-----------------iiii--iioonn---ooaa--------nn-eaaaaiiaa-aiiiiiiooooiiuoooooooa-ano-ooo-----"],"そっか。じゃあ、辛くないの頼んで、ひとくち交換しよ。":["line-3eceea8d8e274dba.mp3","AAAACRwuXBUAAAAAS1xcOgIAAAAAAAAAAAAsTVxcXFxYV047BwAAAAAAAAAPLDZaXFweAC9cSUhXUE5XUUs8GxQ5U1BZVlVMRzkTRVxcXE08GwAAAAAAAAAAAAAMHwUaSz8APFAXAAAwIz4+KCMYAAAAFy1UNAAwN1JNSkUvOyw0WVpVSCUAAAAAAA==","---ooooo----nnaa----------aaaaaaaaaaa-------aaaaaau-uuaauuaaiioooaaaaaoooooonnnnne----------eeeeee-ouu--uuiiiii---iooo-oooooaaniiiiooo-----"],"えーっ。今のひとくち、結構たのしみにしとったのに。":["line-d67933ca63fdc28f.mp3","AAAAO0Y1NC4uODxGR0M0AwAAAAAAAAAZTFhcXFhWXFxcQxUHAA0+NAAAGQUAAAAIKT5YXFdSNxYAAAAAAAAAAAAAAAAGO0QBAAAlPFA/BQk1TE5ZXFQuKC4+XFxcXFxcXE0zEwBCUTgAAAAvNzc+NzMyOkVKU1JPORwAAAAAAA==","---eeeeeeeeeeee--------nnniiaaoooooo-iio--ou---uuuiiiiii------------iii---ooooooaaaaaooooiiiiiiiiiii-iio---naaoooooooiiiii-----"],"やったあ。あ、待って、ひとくち大きくてもいい？":["line-99aa29b4e2833cda.mp3","AAAAGzEYAAANXEEAG1xDHwAAAAAAAAAADz1USSAAAAAAAAAVXFxCAAAAEVVbTzsLAAUAAAAMAABWXBUAPjYAJjVNR0pcXCkaGAMSIwkATUY8Njc2NzlQXFxcVE9MQQkAAAAA","---aaa--aan-naaa--------aaaaa------aaaa---aannee-e---e--ioo-uu-uiiioooooi-iiu-ueeeeooooiiiiiiii----"],"いや、わかんない。言ってみたかっただけ。":["line-b3ccafdf5916fe71.mp3","AAAAAAAAAAAAAAAFXFxcXFhGHAAAAAAAAAAAAAAODQAAHitXU0tPUVJMQz83IwYAAAAAAAAAAAAAAFIcAAAeXFxcXDQRXEgFIUZLBwAAJDYPMjkcABw1QTETAAAAAAA=","-----------iiiiiaaa----------aa--aaaaaannnnnaaa-----------ii--ieeeiiiiiaaaaa--naaaaa-aeeee-----"],"辛いもの好き、一緒じゃん！　でもね、カレーだと急に弱いの。":["line-4dfdb49896f4f947.mp3","AAAgJlZKXFdUUUxMSENCQUJBLRMjQQ8AESNQWk4eAAAAAAAAQ0IsMS0wQFVUJxxcXFlFJgAAAAAAAAAAAENcXFxcV1BSVllQFwAAAAAACxwySkBcXFxcJVxcNAAlPicAAAACFzhYW1hVU1lXUFFRUFlZV1RWSzoqGAEAAAAAAAA=","--uuuuaaaaiiiiooooouuuu-uuiiii------iiiinnnnoooaaaan---------nnnnnnneeeoo-----ooeeeaaeeeeea-aoo----uuuuuuiiiiooooaaaiiiio-------"],"つけ麺ね！　あのさ、最後のスープ割りまでが楽しみじゃない？":["line-e0735800e0bfee89.mp3","AAAAAAAfJwAMRlxOXFtcWFBLSkY9HQkAAAAAAAAAACYxQ01JLCMxQUQyKy0gTVxcXEoFXFxXUEMgISxcXCIAHSoqNkEqQ0tOS0gmPz0ILCcAIjVCPzUpMS5GRjkaMTs2Ozo4MDUuBwAAAAAA","-----uu-uuueeeeenneeeee--------aaaoooaaaaaaaaaaaii-ooooooouuuu-uuuuaaaiiiaaee-aa-aaaaaoooiiiiiaaaaaaii------"],"あ、気づいた？　ここ、ちょっと内巻きなの。どう？":["line-488b951e6096d91c.mp3","AAAAETBcWE9DNyAAAAASFVc4KFxcXEkAADE6REE9KQAAAAAAAAAAAAAcDxMAACRcXFxcXFxcUhYAAABKJVdcBgAAAExaRkYNAEIuSVVVTTUCFThPT0xIQT01MjAtJRYAAAAAAAAAAAAANkQ/PTY0Li4qFwAAAAAA","---aaaaaaaa---aiiiiiuuu--iiiiii----------aaa--aaaaoooooo---ooooo---onooo-ooiiiaa-aaaiiiiaaaoooo----------oooooooooo-----"],"ね、短いとさ、ついこのへん触っちゃう。似合っとる？":["line-efcba321055e3c15.mp3","AAAAJ1NVU0kzAAAAAAAcQUgZP0IgAChEXFxXDxlGNzg/P1xcXFw4FQAAJUU5XFs+ACM4Sj9EQy0ULUFDQDQoHSc6NDxDKAAADUVRWlxcXEsXAAAAAAAAAAAAACBZXFxYXEQAAAAJTVw7TFJPU0s2GAAAAAAA","---eeeeee-----eeeeiii-iiiaaiiooooaaaaaaa--aaaauu-iiooooeeeeeennnaaaaaa--nnnaauuuu----------uuuuiii---aooooouuuuu-----"],"長いの、落ち着くんだよね。ねえ、毛先まで見える？":["line-fb188df4acde0ef0.mp3","OFxcWS5aXFVSV1xcXFxcXEAAAAAAAAAAAAAAACg4ADouIQAeEQAtUlFcW0tTRz49NzU7S1BQTkIrCAAAAAAAAAAAAAAlVVxcWVdTUEc/OC8ZAAAADz5FGSNSEAAITVRWVUI0TE5PTk1PSUM9LEVOTU4lAAAAAAA=","aaaaaaaaaiiiiiooo-----------oo-ooo-iu-uuuuunnnaaooooooooee----------eeeeeeeeeeeee---eeeeeii-iiaaaaeeeeiiiiiieeeuuu-----"],"ロングにしたよ。今日はまっすぐ。どうかな？":["line-1a98c893497dc00d.mp3","AAAAJVdSUkYyXFxbWFY2LBkAFkFFTE5QWlxcJQAAAAAAAAAAAAAUGlxcXFJNQzxCSElGJSUeGBlcIh5PXDAAAAAAAAAAAAAAC09YLQAgREtOS0VAGwAAAAAA","---oooonnuuiiiiii-iiaooooooo----------oooooooaaaaaaaaaannuuuuu----------uuuu-uooooaaa-----"],"ストレートが好きなんだけど、ショートもいいよね。ね、どっち派？":["line-b717d41a6caa205a.mp3","AAAAChAAG1xcWlxcXEoHJEQjNTAeDAoAATY0OjcwLiYqEgAcICRCKgIAAAAAAAAAAAAAABQnXFxcXAwHQjEnIyIkO0JFQTouHxsvPysAAAAAAAAAAAAaQUw3EwAAAAAAAAAABTQrBgAAFSlcOCpAXCIAAA==","---uu-uuoooeeeeeooaaaau--uiaannaaa-eeeee------------ooooooooooooooiiiiooooooe---------eeeee--------eeeo--onniiaaa--"],"ショート派なんだ！　じゃあ、しばらくこのままにしよっかな。":["line-eda6fbac54b11726.mp3","AAAAHz0tVlFJOgAAIEtDJC86Rj0/SlxcXE9KRi9RU1VRUkEpAAAAAAAAAAAAAA41XFxbUkxGOCYLIiw4LQsqXFxZXDIAIyAAHhlAT1BSTk5bWEtNU1tTVU5KORUAAAsnN0A0UlxcXEYAAAA8OkNERVNcTy8AAAAAAA==","---ooooooo--ooooaaaaaaaaaaaaaaannnnn----------nnnaaaaaaaaaaaaiiiaaaa-au-uuooooooaaaaaaaaaaai--iiiiiiiiio---onnaaaaaa-----"],"やっぱロング？　なんか、そう言うと思った。":["line-9202064c0251f918.mp3","AAAAEkAhAAAALFNKTFxcXFpaU0k6U1VSUFRGLwQAAAAAAAAAAAAAGURUTT4fACg0PTo6PDgvJjRKTVxcXFxcXFIAFzpLREtGQDYGAAAAEzYrHwwAAAAAAA==","---aaa---nnaooooonnnnnnnnnnn-----------uuuuuu-uuuuuaaannnaaaoooii-uoooooooo---onnaa-----"],"両方ってずるい。うれしいけど。普通にうれしい。":["line-aaa4f834db08d595.mp3","AAAAHT5cXFxQHhEkXFw6BQAQTEMREi1ZNlxcXEwqAwAAAAAAAAAAI1tWXEYwKSxVXDMAHzQ8GBMqJhwZDgAAAAAAAAAAAAQKAAAqIklSUkxDRUZERzVOVkEvJzM4QFhLIQAAAAAAAA==","---ooooooooooooo-nneeeuuuuuuui---------iiiiuueeeii-eeeeeeeooo----------o--uuuuuuuiiiiuuueeeeeeeii------"],"そこ見てくれたの？　ちょっと、もう一回言って。":["line-87e3a38cf6c81d23.mp3","AAAAFiUjPgUAOShcXFxYV1BLU1xcCS9cDiw2XFw9ACRAQ0JDSk9VUjMAAAAAAAAAAAAAMiU7AAAAKldZTktGOSUAAAAAAAAvTFdaU0o+QxwAAAAvPltcWFxcMQAAAAAtPUJCSkIrAAAAAAA=","---ooooo-ooooooooiiieeeeuuuuuu-eeaaoooooo----------ooo---nnnnnooo------oooooooii---iinnaiii----nnneeee-----"],"目？　え、そんな近くで見んで。笑っちゃう。":["line-ba75d3632df8515a.mp3","AFhcXFxSEgAAAAAAAAAAAAAAAC9ULSgoP1dUWVxcVAwIQ0AAM1NQEQAsQTcTR0tHQDkyHAAfXFxcXFs+OEA0JxsAAAAAAAAAAAAAFFhSU1pKAAAANDxNR0A0FAAA","-eeeeee------------eeeeeeeeonnaaiii-aaaa-uuuuuueeeee-eeiiiinnnnne----------eeeaaa---nnaauuu--"],"笑った顔？　それ言われたら、また笑っちゃうじゃん。":["line-066aa6e4a125fa9e.mp3","AAAAAignHywpMAAABlxLCBQoOTo/SVxcSQYAAAAAAAAAAQ0zOTlIV1FcW1xcOU45AAtNSjxAPicAAAAAAAAAAAAAFCcoCQVQXEdcXEVcPQAADztXSjwMEEAsIhUAAAAA","----aaaaaa--nnaaaaaaaaoooo--------oooeeeiiiiaaaa-eeaaaaa----------aaaaaaaaaaaaa--nnaauuuuuan----"],"赤いお花、目立つよね。後ろの方からでも見つけられそう？":["line-2e6195b5c6497806.mp3","AAAAKU0xABY/TlBOSD9LQzo0PkhIT1VGOBoAAAAAAAAAAAAAAB9ARRRcXC8AFBpJPTAqLDZJWVUoAAAAAAAAAAAAAAAAAAAAABxQMCoyVUJcXFlcXCwcXFxcKBBLXEpRLS9PO0JCNDY7GgAFAAxESDpMSDxDJwoZU1xcTRgAAAAAAA==","---aaa-aaaaaiiiiioooaaaaaa-----------aaaaeea-aaauuooooooe----------------eeuuuiiiioooooooooaaaaaaeeeoooiii-i-uuueeaaaeeeeoooo-----"],"リボンね。ちょっと曲がってない？　大丈夫？":["line-d90408d624264d71.mp3","DFxcGQBcXFFGQkBCVlxZMQAAAAAAAAAAAAAAICZFAAAAJlgfREhHPyUSJVEvAAAAAAAAAAAANVxcVFJcXFNANC4NAAAAQExLSiUiRU9BGAAfNDg1MgYAAAAAAA==","iiii-iooonnnnnee-----------eee---onnoaaaaaaan---------nneeeeaaaaaa---aaaiiiiiii-iiaioo-----"],"最初に食べるんだ！　じゃあ最後、わたしのいちご狙わんでね。":["line-2f06bd6a88af57ed.mp3","AAAAAA8VLkhPQUEsXFxcXD8HRVxWLFxcN1xZTj4pQk49IQAAAAAAAAAAI1c5HxEWJE5cXFxWHh5MSUIwDAAAAAAAAzAxAD1JLjYvRlhTUVEzAhQ6ThI2XFFQR0s5REE/P0ZLSUY8IycnMz9GRDAUAAAAAAA=","----aaaiiiiooooiiiiaaaeeeuuuunnnnn--------aaaaaaaaaaaaaaaaaii------io-oooaaaiiooo-iiiiioooeeeeeeeaaaaanneeeeeee-----"],"最後までとっとく派ね。わたし途中で我慢できんくなりそう。":["line-ad46b88e01d7ba0c.mp3","AAAAFh8sVVxcWxA6VElMSz82HDsrABQ9VRIAAABTTgYYKzQmJCg4ODw/Tk9JIwAAAAAAAAAAN1ERJFQ3MixGARRIOgAFI1JcXDs/XC8XUFhSVlZPS1A1QjAAAw9cXFxMCkZcVVJKRUNCJCciSFxcWj0SAAAAAAA=","---aaaiiiiooooaaaeeee-oooo---nnnouuuuuaaaaeeee--------eeaaaaaai-ooo-ouuuuueeeeeaaaannnnne--iinnnnnuuuuaaaiiiiioooo-----"],"あ、それいいね。半分こにしよ。わたし、のり巻く係ね。":["line-8e57dca0fc16910c.mp3","AAAAOFImAAsAAAAAAAMQGz5cT1xLDgAAAAAOWlxcXFFFPDQcAAAAAAAAAAAePFZaXFswXFxbSQQXKVVcXFQwNTonRlo/KhEAAAAAAAAAAAAAAAAJEgAKMysmNTsyTUUlAAAYUFtVTFxbW1NCEwsAABY7IAAbSEk1RkJQXFxXPxoAAAAAAA==","---aaa-a------aaaaooee----iiiiiieeee--------eeeeeanuuun-ooooiiiiiiiiioo------------oo-aaaaaaaaii--iiiiiiiiiiaa--auu-aaaaieeeeeee-----"],"まだおふとんのなか？　わたしも。あと五分だけね。":["line-cd4dcc9af2f9cf72.mp3","BU9ICTxDODMbACE+EhcZAAAYXFxcW1tcXE5TUBsAJkRPRjkzGgAAAAAAAAAAAAAAAB85ABU2Mi0wKD5DPDgvGQAAAAAAAAAAAAAAAAAtAA5PRwwaUEQcIFxcXFRYRAAdXFtZXFxEAwAAAAAA","aaaaaaaaa-ooooo--uuuoonnnoooa-aaaaaaa------------aa-aaaaaiiiiooo-------------o-aooooooouuuunna-eeeeeee------"],"うんうん。で、そのあとどうなったの？":["line-29ea6e0329ea0860.mp3","AAAADlNcVScAAAAAAERZVVRRRjotIhIAAAAAAAAAAAAAAAAAADBcWlJBGxQgKUhKTlhcXA8AFFxUMRpcXFxWVlVJFwAAGT8zNDAvMCULAAAAAAA=","---uuuun-----nnnuuuuunn--------------neeeeeeeeeeeoaaa-aoooooooooaaa--annaaoooo-----"],"え、ちょっと待って。そこ、もうちょっと聞きたい。":["line-39fbd515c1e150ba.mp3","AAAAADA7JgAANDY+AAAOV0VHSVs2AAAAAFpcTiMAAAAAAAAAAAAAAAAGKShOEwASPlxcXFk6CwAAAAAABlxcTwQgRlwWABNGIwAqIgAeMQAAPFxcPyAAAA==","----eee--eee--oonoaaa----annn------------eeeee-oooooooo-----oooo-ooon-noi-ii-ii--iiaii--"],"そっか、今日もお仕事だったんだ。おつかれさま。もうおうち？":["line-59eaff6891746140.mp3","AAgUWRoAADNcSQAANTxcXFxcWFxcV1BYRU1NTy9HXCchVTkdWD4AAAAwPjk5LVxcSxcAAAAAAA0METsCK1EzMjofFjc/RVNcQAMAAAAAAAAAAAAAAAA4S0xKTk5JNSJLUVM9AAArTlhcQAUAAAAAAA==","-oooo--nna--aaaooooooooooooiiiooooooaa---nnaannnna-----aaaa-ouaaeeeaaaaaa-------------aaaaooooooooo--ooiiii-----"],"おかえり。じゃあさ、ちょっとだけ、わたしとしゃべってこ。":["line-ba8a5be000dbf8eb.mp3","ABRbSQAAI1VQUFBRSxBRSzIAAAAAAAAAACxcXFxZNyUfUVFSVFVVOwAAFTlcPwAAR1wsXEkAD1FcXFZRXEQHWVg8QwdIS0kwSi8+XEcAADY8AAARODwrGAAAAAAAAAAAAA==","-ooo--oooaaaeeeei--------iiiiiaaaaaaaaaa--aaao--noaaa-aaaeeeeeaaaaaioooaaaaae--nn--eoooo---------"],"まだ帰り道かあ。気をつけてね。おうち着いたら、またね。":["line-7fb53d1af14190ab.mp3","AAAxSD8VUDUAFxYtSExRVUlOWFNQT0UEEzMnAAAjWFpcXFxcTyYAAAAAAAAAAAAUHBlPQUA/CQcZABdcRQEAOk5LTkpIU1VPRBAAAAAAAAAAAAc4XFxbOAQfQlwSAQ0STVxcOwsAMFBQOFxcXDUEAAAADUI/AAA/UFBbWlVRQRwAAAAAAA==","--aaaaaa-aaaaaeeeeeiiii-iii--iiaaaaaaa---------aaaaiiiooo-uuu--eeeeeeeeeee--------eeeooo-ooii-iiuuuuu-iiiaaaaa----aaa--aaaeeeeee-----"],"んー、そこ、ちょっとわかんなかった。もうちょっとだけ教えて？":["line-521477922709d817.mp3","ADNbXFxcXFxcW1haWlZOQjw7Ozs8Pz9AQD9AQ0MrGysgSQEAAB0JXFxbWUAAADxHWQAAAAAAAAAAAAA5SEE8SDgRAABATUs7PUFJRSkAAictFQAAAAAAADQ5LQsAAAAAAAAAAAAAAAAwXFxcXFwtACpMXCMAAAAPU08hTj4PACBHQTgvKjAfPTkuAAARNkNBQSYAAAAAAA==","-nnnnnnnnnnnnnnnnnnnnnnnnnnnnnoooo---ooooooo--ooo----------nooaaaa--aaaaannna--aaa------naaa------------ooooooo-ooon---nooaaaa-eeooooiiiie--eeeeee-----"],"うん、聞いてるよ。どんな感じだった？":["line-8c6973e56ab7fc13.mp3","AC09LyIgHRsdEwANEBM8UlMsAAtcXFJAWFpUXFlWXFxWPgAAAAAAAAAAAAAAAAAPXFxbQkBMXFcZFy1WWFNcTi5cKkxFMwAAAAAKOTpCS1NLLQwAAAAAAA==","-uuuunnnnn-iiiiiii-iiieeuuuuuooooo-------------oooooonnaaaaaannniiiaaa----aannnaaaa-----"],"あ、待って。今の、もうちょっと聞いてもいい？":["line-b2fcbebe2c41e46b.mp3","ADJcXFJSTVwYAAAAKlxTTzcBAAAAAAAAAAAAAAAAAAAAHlBcXFxVUFJQSD8yJhIAAAAAADJcXFtLGBEyXCwAAABCJAAXFEpBBhA8RkpCOTU3QD85OT03HAAAAAAA","-aaaaaaaa---nneee----------------iiaaaaaooooooo-----ooooooooon---oo-iiiiiiiieeooooiiiiii-----"],"うん。今はここで、ちょっとゆっくりしよ。":["line-1700f09209ca556c.mp3","AAAAAAAAACFcXFxHIwAAAAAAAAAAAAAAAAgAAAAAAAAER1hYXFxOTERQTywAMRcAKFxcMxtcXEYKAAAAAAAAAAAAAAAAJyonAAAcVU5CVD0AAAAcSFwUW0U7OCsySldOUFNEEwAAAAAA","-------uuunnn------------i-------iiaaaaaaaaa-ao-oooooeeee------------oon--noouuu---unnnuuiiiiiiiiooo-----"],"帰りの電車でかあ。楽しかったぶん、急にさみしくなっちゃうよね。":["line-5fa52804a3475e79.mp3","AAAAFEtcXFxSQFxcXFxcVzZUXFxXPC0qME8oHFpWPAcAAAAAAAAAAAAAAAAYKU5TTUgzLCENAAAAAAAAAAAAAAAABTUjADhNMEIxABMlTBMAAAAgSjgAK0lJQjMcAAAAAAAAAAAAAAAAAAAABQ4vXFZTW1xcXFEoAA4QFjtUXFxCJzAMCj9PTUpGKQAAHC5QSERHSkU8PkhIUFZSQjEJAAAAAAA=","---aaaaaaeeeiiiooooeeennaaaeeeee------------aaaaaaaaaa------------aaa-aoooo-iiia---naa-uuuuun---------------nnuuuuuiiiii-iiaaaaaaiiiiiuuaaa--annaauuuuooooeeeee-----"],"うれしいのと、さみしいのと、両方あるよね。うん。":["line-088cd05d3dceb5d8.mp3","AABXTlxbNDA7QVlSRDw+NyEAACRSWE46JhQVDy04RUY5IRshNz89P0Q/MgUAJjYwJRoAAAAAACo9P0U6DBdIXFxcXFxWOFxcQzMsLC80OjwxEwAAAAAAAAAAAAAAACtcXE4wFQAAAAAA","--uuuuueeeeiiiioo--oooooooaaaaaaaiiiiiiiiooo-ooooo-----ooooooooooooaauuoooooeeeeee------------uunnnn-----"],"あー、いいなあ。思い出して、またちょっと笑っちゃうね。":["line-14f8571d9a4bcbb0.mp3","AAAACjA4QEpHQz4+OTEsKCsnJCkyMEZZXFxcXFpTSUNBQTg6NjIvKiwnFgEAAAAAAAAAABYrRk5cXFxcUy9cXEgiGQAATU5MSDMaAAAAAAAAAAUACj8zAAAuSgwAADxAPkI/QUAoAAAMLjUuKzNIXFxJDAAAAAAA","---aaaaaaaaaaaaaaaaiiiiiiiiiiiiaaaaaaaaaaaa---------ooooooooooiaaaa--iieeee-------a-aaa--onn--ooaaaaaa--nnaauuuueee-----"],"そっか。帰ってからも、ずっと大事な日だったんだね。":["line-5280ad5616889ff2.mp3","AAAAET5cGQAAAABGWldaVkk0GAAAAAAAAAAAAAAAACY/XFxWAAAUSRAAO1FKRkpJTU1SSzorDgAAAAAAABFJRAAAGlxaJFxcXE8PIDROVVlAFEQyXFxRBgAAJFJHPz8wPjc7QlVcXFI+HwAAAAAA","---oooo----nnnaaaaa------------aaaaa--ene-aaaaaaooooooo------ouu--nnooaaaiiiiiiaaiiiiaaa--aanaannnaaaeeeee-----"],"うん、聞いとるよ。急がなくていいからね。":["line-fa38c1ad2e272c89.mp3","ACpbXFZFOjIeAAAAAAAAAAAAAAAAAAonV1w/ADFcXE5cTUpNTUY3HgAAAAAAAAAAAAAAAEs0JlxcNEZcUUtRLw0VAAA6XFhLFwAaTkgvNjQ3ODw+Pz0xGAAAAAAA","-uuuunnnn-------------iiiii-iioouuuuoooo------------iiooooaaaaaauu--eeeii-iaaaaaaaeeeeee-----"],"そっかあ。続き、ゆっくりでいいよ。":["line-ec8b9052437d55cb.mp3","AAAACRo3NwAAAAAtUjwUAAAhVVxMKAAAAAAAAAAAAAAAAAAAAAAADBc6OyQ+XB0AACJEXFxRKAAAAFxMCgAAH1JcV1xPCj1cVlxXS0pNVVlPU0otAAAAAAAA","---oooo----nnnn--aaaaa-----------------uuuuuuuu--uiiiii---iuu--uunnuuiiieeeeiiiioooo------"],"えらい。ほんとに。ちゃんと次に進んでるじゃん。":["line-3aa4d0b812014185.mp3","AAAACFxcP1NCIQAAAAAAAAAAAAAAAAUmV1UiSFg6T0o2CgAAAAAAAAAAABMrRFxcURZYLwEpK1wlP1xcXFxTIiMiNSkfJExHRkEvRkUdQDsWFDIwMDIrIAUAAAAAAA==","---eeeeeea------------oooonnnoooii---------iiaaannno-ouuuiiiiiiiiiiuuuunneeeeeuuuuuaaaann-----"],"あ、これならいけそう。と思ったけど、答え聞いてもいい？":["line-008968c993c63365.mp3","AAAAAAoSGCEsKzEsIw4AAAAAAAAAAAAAGjUtQ0lFUFxcVlxXRiQAEkRMKRwYS1xcXFZCHQAAAAAAAAAAEkNcXFxZVFJSUjEAAAU7LQASODAmSywKAAAAAAAAABUeRAMSVlxcUhMACA5CQxMOXFZUPTo8TVxXQC0WAAAAAAA=","----aaaaaaaaaa----------oooeeeaaaaaaai-eeeeeeeoooooo--------oooooooooon--naa-eeeoooo-------ooa-aaeeei-iiiiiiieeooooiiiii-----"],"そっか、行きたかったよね。今日、どの曲いちばん聴きたかった？":["line-62cb83fd2fd8f6b0.mp3","AAAAAAACBAUAAAAACytZXAcAAAAAAAAAADlcXEMyEwAAAAAAAAAAAAAAMwIARglPXDcCXFw4AAAuWlxWUElNXFxWLQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIy9cXFw9AAAAAAAAACRcXFxcXDk3U1IBK1xcTwdMXDYGXFxcXFwoLCQIKgcAXFwFKlxaCQAAFVxcTRQAAAAAAAAAAAAA","-------o----ooooo--------nnaaaa-----------i--iiiaa-aaa--naaoooooeee-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------oooooo-------oooooooooo-uuiiiiiiiiiaanniiiii-iaaaaaa--nnnaa----------"],"ああ、その曲かあ。どこがいちばん好き？":["line-8f5e6d86d588bffc.mp3","AAAAGVxcXFxcQyUdGyIpQDo7OjwfAA8SRCYAABxRLgAAJkZXWVxaWFxcQAgAAAAAAAAAAAAAAAAAAAAALFw0AB1cXDk9U0dFQwoAASQtOQAfREBCQj01JC4vGAAAEzBNQi4AAAAAAA==","---aaaaaaaaaaoooooooo-oooo--uuu--aaaaaaaaaaa----------------aao-ooooooaaaa--iii-iiiaaannnnn--uuiii-----"],"そこね！　次に聴いたとき、そこだけもう一回聴いちゃいそう。":["line-c69f0f570fad5b70.mp3","AAAAAAkPDgYAAAAOOEYAIThRSE5TXFxLKQAAAAAAAAAAITJWQyNZXFxcXFwZABY3VVA9BRFLKwANQzIAAAAACyQ1QDEYFzQbACJcRDJbQwAIR1hMV1xcXFZXSRIAAAAiXFxYEA0iWFE7DhNAPjgjGBgyPjEeAAAAAAA=","----oooo---ooo-oooooooeee--------uuuiiiiiiiii-iiiiiiiaa-ooo----iiiiiiooo-oooooa-aaeeoooooooi---iinaaaiiiiiiiiaaiiiioo-----"],"うん、無理に思い出さなくてもいいよ。今日はのんびりしよっか。":["line-0c3c4fcab451fdd5.mp3","ABdXXFxcUUQzJxUAAAAAAAAABE5cXFxcXFtcUU1RSDA+SURGTE1MPzFOOiUlRD9ARScOEAAfP0FCRUJIR0hMSkpLSUZFQTIOAAAAAAAAAAAAAAAABA0kVlZXW1xSQEFERD9CRTZcXEVcUC8nHRdGSj4dAAAADCkrHAAAAAAA","-uuuuunnnnn--------uuuuuuiiiiiiiiiioooooiiaaaaaaaaau-eeeeeoooiiiiooooooo-------------oooooaaaooooooonnniiiiiiiiiii---onna-----"],"え、ほんとに作ったの？　ちょっと待って。これがわたし？":["line-0a80651f10c11990.mp3","AAAAGVxcJwAAAAAAAAAeXFw9AE5cXFxWDQ40ABhcGAAKUD8uKjVCTCcAAAAAAAAAABlMXEMICFw4PjkoAAAhPDoyEQAAAAAAAAAAER5FSFRJD0hXT0lEDwNCPR8cHR9UUB8AAAAAAAA=","---eeee-------oooo-nooiiiiu-uuu-nnnaaoooo--------onnnooooaan--nneee--------ooeeeeeaaaaaa-aaaaaaaii------"],"そんなに時間かけてくれたんだ。ねえ、どこがいちばん大変だった？":["line-c76b8078b3ce8e0a.mp3","AAAHHi0nRFVZWVlbW1lcXFxcXEUAJDcNACEqTk5OPyQ5QwAbVRYSUywAFUQnRS0AFkBBP0E6OS5NTUM5IwAAAAAAAAAAAABEUlxcWEMnCwAAAAAAAAAAAAAAADpcAitcXAlcXFpNChVMQgQ+WVtZURAVXFtWSzNNT09HMFc9AAAAADQh","--oooonnnnaaaaiiiiii-iii-iaaannaaa-aaeeee-uuuuu-eeaaannnnaaaa----------eeeeeeee------------eo-oooooaaaiiii-iiiaannnaaiieennaaa----aa"],"えー、なんか照れる。ね、ちゃんとわたしっぽい？":["line-c6d33fbc3b027350.mp3","AAAAEjtBPj4/QEBBPz5AOTdAWFxMOxYAADhcUk1AAAcPQ0A1V1xbFEdMQiwYAAAAAAAAAAAAAEJTVkkiAAAAAB4cSkxDHwA7XFxcXFwqD1VYPTk+VQAAADpcXFNIQEMzAAAAAAA=","---eeeeeeeeeeeeeaaaannn--naaaa-eeeeeuueeeeeee----------eeeee----aaannn-nooooaaaaaaaai---innooiii-----"],"そこまで見て作ってくれたんだ。すごい。ほんとに、ありがとね。":["line-834e87bcfe5532d0.mp3","AAAABA0VTCIbTVxHWVxcJ1tEPT8+DxlcSxAAFRAAJFxcBgASXDgDKEpJUjQAPUREOzUvLT8zLiITAAAAAAAAAAAAABMjMT5bHlZcXFwtAAAAAAAAAAAABxJGVkpAEwA3T0lLU0cMAAAAAAAAAAAZK0RAXEgsXFwKDT4/LjFETUYeAAAAAAA=","----ooooooooooaaeeiiiieeeu-uu-uuuu-nne-uuuuu-eaannnnaaaaa----------uuuooooiiii---------ooooonn-noooiii--------aaaaiiiiaaaaaoooeee-----"],"じゃあ、できたら教えてね。たのしみにしとく！":["line-aecb9cc2a3379a9b.mp3","AAAAIVxUSjoTAAAAAAAAAExUCB4AEEpGNTo2PTUuNTFWWCwAQVtcXFxBBwAAAAAAAAAAAAYXN0xPUjcwLDpcXFxcXFNNSDUTAEY9ABVJJwAA","---aaaaaa-------eeii-iaaaaaaoooiiie-eeeeeee---------aaaaaaoooiiiiiiiiiii-ii-oou--"],"声かあ。自分の声ってさ、聞くとちょっと恥ずかしいんだよね。":["line-76d4d8377b60f119.mp3","AAAfEkRSSCwAADlGSE1MS09FMQwAAAAAAAAAAAAAITFAAjpcWlRUWU0AACNaXFxcAQATOyQfEkVWWVBCMBYAAAAAAAAAAAAADRkIAB1KABBZRgAiLFwqAAAAWz0rR0USIAwAVVxIXFQ9XFtUUkNcXFVSSUtRVlxcUzsEAAAAAAA=","--oooeee--aaaaaaaaaa----------iii-iiiunno--oooee--nnneeeaaaaaa----------iii-iu-uoo-ooon---ooaaauuu-aaaaaaiiiinnnaaaoooeeee------"],"待って、わたしだけ変な顔してない？　そっちもちゃんとやってよ。":["line-cc93d3b52fd16886.mp3","AAAAL1xRFwAAXFxcLggAAAAAAAAAACAqAENWOT45MFxNBFBcRkhcXFxcXDwGISk0PEIqLwYAOlRUWFZVTzwUAAAAAAAAAAAAERRJLgAAAAAwNlxaU049BTInLDtAPiwDFEZISEVBIgAAAAhBUllZWEpERklDKgEAAAAAAA==","---aann--eeeea--------aa-aaaaaiia-aeeeennnaaaaaaaooii-ieeaaaiii---------oooo----nniiiooooaaaann-noooooa---aneooooooooo------"],"ふふっ、今の顔！　それはずるいって。もう一枚撮ろ。":["line-e8f8207c33555e87.mp3","AAAAJE0cBBRcRRwAAAAAAAAAACBUWltYSzcyKAwAHSwmJTRNVkotAAAAAAAAAAAIHkE0Q0ZNXFxJBhQ6WT1cVjUAAAAARjsLAAAAAAAAAAA4U1xcXE1BQBIAAA8zRUNZWVpOKwAARlxcXFxNAAAAAAAA","---uuu-uuuu--------iiiaaaaooo-ooaaaaooo--------oooeeeaaaaauuuuuuu----ine--------oooooooii--iiiiiiaai--iooooo------"],"こっちが言いたかったのに。いつもありがとね。ほんとに。":["line-0785590e6303b2ee.mp3","ABVIPgAAADRLXChZXFxcXFxcMABWUAApUFwAAAAZVkpST05MVlZVVks9EwAAAAAAAAAAAAADJEJcXFpPSkVBRlQrPVIXADxVV1ZZTS8EAAAAAAAAAAAAAAAwUU0hAAAlWFlbVUsiAAAAAAA=","-ooo---onnniiaaaiii-aa-aaa---anaaoooooooiii-----------iuuuooooaaaiiaa-aaoooee------------ooon--nnoooii-----"],"ね。数字で聞くと長いのに、思い出すと、あっという間だね。":["line-501a03af4fbade94.mp3","ADZaQAAAAAAAAAAAAAAAAAANFh9WXFwqOUk9HFw8AB0ZAAA2XAQAKVxaUDgPAAAAFTs7FjJLS0xKRUI9ODg9SEs8DQAAN0hLS1FPTTZNTjQqIQAAH1paVR0AAAtFLwAAADlcXFxcXE9RUFc+Fk5MT1hcXBwAAAAAAA==","-eee-------------uuuuuuuiiiiee-ee--iu--uooooo---aaaaaaaaiiiioooiiii--iiooooooiiaau--uuooo--oaa---aanouuuuaaaaaaaaaee-----"],"えっ、やったじゃん！　ちゃんと報告しに来てくれたの、うれしい。":["line-3672d61f1f246497.mp3","AAAAK1xBAAAAAAAAAAAAHlxXEwAAK1xcE0JcUjgiDgAAAAAAAAAAGDFIRy4ACFNKHQMtXFxZDAxbPgApPyknNVFSKAAZDRZRCRFHNkckFDcuJCwtKRsAAAA7LlxcOikpLVxaSygA","---enn---------aaaa--annaaaaaan--------aannn-oooo-oooooooo-ouiiiiii-iiiieeuuueeeaaoooo---ooooeeeeeiii-"],"そっか、まだこれからかあ。じゃあ、わたしも一緒にどきどきしとく。":["line-21520956ae02a326.mp3","AAAABiEqHFdUBwAAAAAAADRWVlJPT0xKTD5JXFsmXEkAAB9MOT44ABdKXFhcQgAANVxcXFxcUjMDAAAAAAAAAAAAAAAADjNcXFxcVDYKAAAAAAAAAAAlIw9NPy83KENRWFhTQkVPNEpPU1NQKUFUABRTNVwYBhMpMycWTyYAJkBPSj4tAwAAAAAA","---ooooooo------nnnaaaaaaaaaaaaa--ooooe-eeaaaa--aaaaaaaa-------------aaaaaaaaa--------aaaaaaaaiioooiinnnoiiiiio-oiiioooiiiiio-oouuuu------"],"よし、約束ね。あ、次はこっちから手振るから、見つけてね。":["line-03234a3549dacd65.mp3","AAAACzMwKiEXEgEAHD05AQAqHBhcOwASXFxcXFxTIgAAAAAAAAAAHVxOIwAAAAAAAAAABRtGRShcXFxcWUlBHwAKIE4XAAAbLjMAB1NcP0dCJAALMU4nDyBXSFxOAg4+SzlTRCsAAAAAJkQYBRMHAD5YCwdaWU9MXE8lBAAAAAA=","---oooiiii--aaa--uuooo-ouueeeee--------aaaa--------uuuuiiiaaaaaa-aooo--oon-niaaaaa-eeeeeeuuuu-uuuaaaa----iiiiii-uueeeeeeeee-----"],"うん、頑張って、頑張って！　終わったら、どうだったか教えてね。":["line-5aeb0cbbcbf289f1.mp3","AAAAMlNZUTwrGQAOPUlUVE9GS0pBXFwKAAAAPFZHHwAAAAAAAAAAAAAAAClDTk1OPUFISkNYWAoAAAAATFxcXEchAAAAAAAAAAAAAAAAAAAAAAAAABQ3QlJVKgAAG1xMRU0/IgAAAAAAAAAAAAAOWFxcMFxbCwAoQQkhOzY2LBkhRFxHA01cUVxcXD8UAAAAAAA=","---uuunnnn-aaaaaaaaaaana---nnee------------aaaaaaaaaaann----anneee-------------------oaannn--aaaaaaa----------oooooaaa-aanaaaaoooiie-eeeeeeee-----"],"そんな後ろからも振ってくれてたんだ。何色だった？":["line-626e2a2b7f2721de.mp3","AAAAAxQqXFlUXFtZXFxcXEUhHRpJUFlKCgASUT9HRD8+Oi4KBCAXAAAADCoAAAs5L08xAAg0KQAAKispKychGTYrFQAAAAAAAAAABUpcXFxcXFZJNTk7LA88MQkAAAAQHigvIwAAAAAA","----ooonnnnaaaauuuuiiiioo-ooaaaaoooo-uu---nn--euuuu-eee--aaaaannaaa--------aaaaaaaiiiiiooaaa---annaa-----"],"えー、そういうこと急に言うじゃん。……うれしい。":["line-8a36b2cc9899ba55.mp3","AAwtUUQ5MCciIh8eHRsZFyYfJjBWVlxcTU9ULgAVVSIALFtXKAAAAAAAABghWVxcXFxWWFlaXFxcQhU2W0czKSMRAAAAAAAAAAAAAABNNVdOOFdSNVRcViwAAAAAAA==","-eeeeeeeeeeeeeeeooooooooouuu-uuo-oooo------uuuuuuuiiiiiiiuaaaaaann-----------uuuuueeeeiii-----"],"その一枚、大事にしてくれてるんだね。どんな顔して写ってた？":["line-8ff1e48aa0cf1d64.mp3","AAAADllaWlxcXBgGMEFGQlFcXFxcUz4UAAAAAAAAAAA2XFxcQDJWXFlTSzYMC0khACdAQEoYADVLIFBNREMzJi4wNkVcURoAAAAAAAAAAAAAAAAbTlFOT0xSNAAqNExKQzIkACZLTCkAIhUJABA7IAAZQlBHIwAAAAAA","---oooooooiiiiiiiiaaaiii--------aaaaiiiiiiiiiiie-uuuue-eeeuuuunnnaaeeee------------oooonnaa-aaoooii-ieeu-unn-eee-eeaaa-----"],"そっかあ。今、どのへんを思い出してた？":["line-6c91677273b8657d.mp3","ABQcOFw9AAAAAAAATlxUS0g7NS0hAAAAAAAAAAAAAAAAACRcXFxcXFdLQDEZGFJcVVxcVikfMEdKR0M8ODY3Mjo8QT9DMRJJQCQrBAwrAA4tNTk2JAAAAAAA","-ooooo------nnnnaaaaa-------------iiiiaaaaaaoooooooooooeeeennnooooooooooiaa-ie-eaaaaa-----"],"うん。今の話、もうちょっと聞いてもいい？":["line-55b3f06a70e04e04.mp3","AAAAPlxKMSMVAAAAAAAAAAAAAAAAKFVcXFpXUldTPBsTN0ZKUUosQ0w9N1xcVzoOAAAAAAAAAAAAAAAAAC9SVBMrPVsPABZEQQAdEltcIgAQTVZcXFtSWVxcW09GSFNMMQAAAAAA","---uuunnn------------iiaaaaaooooooaaaaaaaaaiiiio-------------ooooooon-noo-iiiii-iieeeoooooiiiiiii-----"],"ちょっと、なんでそんなに笑うの。わたしまで笑っちゃう。":["line-91a137e4cd78ba7b.mp3","AAAAGT5cNwAAABNXSC4AAAAAAAAAAAAAAB83OTc7WlxcMlxbHRtDR0VFQ0ZHTkw+QkpCPklJSEhKPD00AAAAAAAAAAAAE0JECBhcRDArVFxcXC1JPCk9OzpJQAAADUNcXFxNKwAAAAAA","---oonn---nooo-----------aaaaannnnneeeoonnnaaiiiiiaaaauuuooo---------aaaaaaaaaiiaaaeeaaaaaa--nnnaauu-----"],"ショート派かあ。じゃあさ、ちょっと短くしてみる？":["line-27d9c137a845216a.mp3","AAAAGi8sXFY4AAA6RCYhJjgZABs8QUI5EAAAAAAAAAAAQ1xcUTQIAAAAAAAAAAAAAAAAABZMXFxbXFdFGBQVRVtaXE4qAAAAAAAAABcpXE0CAA9WTFxcXEkUJ0AFEEwyAAAOSFxQISAOAAA8VlRPXFxbWkYeS0JAPzUPAAA=","---oooooo--oooooaa-aaaaaa--------aaaaaa-------------aaaaaaaaaaaaaaaaa-------oonn--noooiiiiiiiiii--aaauuii--iiieeeeiiiiiuuuu--"],"うん、話してくれてありがとね。そのときのこと、今思い返すとどんな感じ？":["line-84dc015c339a0fc0.mp3","AAAAXFxcXFxcVFhaW1dTUzwoLyEKFCJEXFxcVU1ASBcJOCgAG0hCVlMVABdLU1FOH0YxFVpEAAArQE9aXFxQJwAAAAAAAAAAAAAAAA0WLVJaWFM8ADtcBBUZVVVTTDQANUYnABdOQBwAAAAAADZZXFZKQkI+RENESlBDBQAjXFxcXC8vHAAQVFAeFExQU1lXUEwuAB08Q0VPTjAnSUw+JQAA","---uuuuuuuuuunnnnnnnnnnnnaaaaieeeee-euuuue-eeeaaaaiiii--aaooeeee------------eeeeeooo-oo-ooiiiio-ooo-oooo-----ooooiiaoooooooo-oiiaeeuu-uuoooooooonna-aaaannnniiii--"],"その一枚を見返すと、どんな気持ちになる？":["line-d2295afd81231a03.mp3","AAAAAAALLVRTT1BQUEoTAC4/XFxcXFxcVkdDO0RORh4ALiNMUVBDHBcAAAAwXFxSKgAAAAAAAAAAAAAAAAAAGEZPSUtFRzMEGBNOU1M8ACIvU1RXVlJWWlxTSFxcVjkHAAAAAAAA","-----ooooooooii-iiiiiiaaaiiioiii-iiaaeeuu---uuooo--------------ooooonna-iiiiio-oooiiiiiiiaauuuuu------"],"うん、さっき話してくれたね。今日は、もうちょっと一緒にいよっか。":["line-49c2917c2752ccec.mp3","HUxGOjAuKhoZEBkeXFQAAD1ZOUZKR1ZUTzsARxwAKiVEMgBBTUROWlxFAwAAAAAAAAAAAAAAAAAFFVdcXFxQWFxQPzISAAAAAAAAAAAkVVxcQw5DXDMAAClcUks5GAAZLUJRQEhKSElIRUdYXBwAAAAUOR8=","uuuuuunnnnnnnn--niiaaaaiie-ee-uuuu-eaaeeee--------------eeeeeoooooooo--------oaaaaoooo--nnooii-iiinnnooooiiiio---nna"],"さっきの話、もう少し聞いてもいい？":["line-dd0486881643fd19.mp3","AAACGipcXAIAABlCXFNHJyM4R01NSy0qLCNWPQAAAAAAAAAAAAAAAAAAAEhVXFxKKTMeACBcXDY0MhIAGhRcXAsAHVVTVUtEREdOUlZTT1FTOwMAAAAAAA==","---aaaa---nniioooooaaaaaaaaa---------------iiioooou-uuooiii-iiiii-iieooooooiiiiiii------"],"今はその続きを話したい？　今日は、ここで一緒にいるだけでもいいよ。":["line-714ca3e782f980b6.mp3","AAAAAApDSk9NQ0BBOENRWVlURTglFyQmACc4PD4dDjJANS9DPQAbTVxcQCoyPkBGRDVNCwBQXFhUQ0JIQQgAAAAAAAAAAAAAAAAcFVxcW1M+UFxcXFtNLQQAAAAAAAAAAA8bPQAiV1wcWFlTTzorODgpTlZUT1NYWz1cRzdZNRNOXBJZVVJRV05RT1FRWlxcXFxKIgAAAAAAAA==","----iiiiaaaaaaaaaaaaaaao-ooooouuuuuuu-iiiiooooaaaiaa-aaaaiiiii------------iiiiiiiiiiiioo---------ooo-oooooeeeiiinnnoooiiiiiuaaaeeeeeeeoooiiiiioooooo------"],"うん。さっき、教えてくれたよね。":["line-ebf22b9514d80a76.mp3","GVZcW1E2IAAAAAAAAAAAAAAAAAAAAAAXHEk5AAAAAAAWIjhHUlJFKQAAAAAAAAAADEI5RDJBXFw3ADpFABxcKVxBAElcXFxbTz5DUlZILRAAAAAAAAA=","uuuuuun----------------nnnn-----nnniiiii--------iiiiooiie-ee-euuuu-eeaaooooeeeee------"],"そっかあ。なんか、景色が浮かんできた。":["line-f01f003b44eb4c06.mp3","AAAJEiMbSVwwAAAAAAAAAAAAM0RRS0REQUFDS0pHPxkAAAAAAAAAAAAAAAA0VU9UTBoAADBKWVRVSDclAAAAAAAAGhdcXEtVThoAJFFcKBdcWltcQgAAL0xYXFxcXFxBACMQAAAwQzQKAAAAAAA=","--ooooooo---------nnnnaaaaaaaaaa------------aaaaaa--aannnnna------aaaaeeii-iiiiaaaaaa--uuuuaanne-ei--iaaa-----"],"その日、いちばん楽しみだったのって何？":["line-0ac77b8bc5416dea.mp3","AAAAAAAAAAAAAAAAAAAAAAIfNDtcU1JcWjAmJFxcLwAAAAAAAAAAB0MFBzlUPAlcVU9ANhcnRUtVWUFSRFxcXFJcXFMAAA5ARERHRUUoAAAAACY1NiwvNjxKTlJXVUs2AQAAAAAA","-----------------oooooooooiiiii--------iiiiiiiiiiaannnnnaaaooiiiiiia--annnaaoo----nnneeeeaaaannn------"],"話してくれて、ありがとね。無理に思い出さなくていいからね。":["line-0baa64dd0c5e84bd.mp3","AA4fUVFDHFNLACo/AAA6ME9LLgAAS1xcXCkAAAAACQsrQxMiLQAaMDpEWFxNIQAAAAAAAAAAAAAAAEZcXFxcXFtQR0E9Pjo8PT4/SD0WNjsjJTBLSEY2DSMdAAApJhsHGlxcRAAiSjs0NjNDS1JJLAAAAAAAAA==","-aaaaaiie-ee--uuuue--eeeee----eeeeeai-aaoooeee------------eeuuuiiiiiiiiiooooooiiaaaaaaaaau--ueeeeiii-iaaaaaeeeee------"]};
function stopReonaAudio(slot) {
  const active = slot.current;
  if (!active) return;
  active.cleanup?.();
  active.cleanup = null;
  active.player.pause();
  active.player.removeAttribute("src");
  active.player.load();
}

function startReonaAudio(slot, clip, clock, stillCurrent, finished, fallback, teary) {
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
  clock.vowels = clip[2] || "";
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
  player.defaultPlaybackRate = teary ? 0.96 : 1;
  player.playbackRate = player.defaultPlaybackRate;
  player.preservesPitch = !teary;
  player.volume = teary ? 0.91 : 1;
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

function et(){let[e,t]=(0,n.useState)("neutral"),[a,i]=(0,n.useState)(ee),[s,l]=(0,n.useState)(ee),[o,c]=(0,n.useState)(!1),[d,h]=(0,n.useState)(!1),[u,E]=(0,n.useState)(!1),[y,j]=(0,n.useState)(""),[R,A]=(0,n.useState)(!1),[N,M]=(0,n.useState)(!1),[L,k]=(0,n.useState)(""),[C,P]=(0,n.useState)(null),[hairStyle,setHairStyle]=(0,n.useState)("long"),[U,O]=(0,n.useState)([]),[D,F]=(0,n.useState)(0),z=(0,n.useRef)(0),B=(0,n.useRef)(null),X=(0,n.useRef)(null),H=(0,n.useRef)({}),speechClock=(0,n.useRef)(null),voiceMedia=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e="uniform";try{const savedHair=localStorage.getItem("reona-room.hair");if(Object.hasOwn(hairLabels,savedHair))setHairStyle(savedHair);const saved=localStorage.getItem(Y);if(Object.hasOwn(V,saved))e=saved}catch{}P(e)},[]);const [activeQuote,setActiveQuote]=(0,n.useState)(null);
const [memoryExcerpt,setMemoryExcerpt]=(0,n.useState)(null);
const renderExcerpt=excerpt=>excerpt ? (0,r.jsx)("span",{className:"memory-excerpt",children:"「"+excerpt+"」"}) : null;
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
    function closeExpressionMenu() {
      setRailOpen(false);
      railNode.current?.firstElementChild?.focus({preventScroll:true});
    }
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
}, [fullBody, N, visualOnly, displayMenu]);
const [roomScene, setRoomScene] = (0,n.useState)("default");

const [towerLight, setTowerLight] = (0,n.useState)("blue");
(0,n.useLayoutEffect)(() => {
  if (roomScene === "budokan") return frameBudokan(roomNode.current.querySelector(".stage"));
  if (roomScene === "christmas-live") return frameChristmasLive(roomNode.current.querySelector(".stage"));
  if (roomScene === "yakatabune") return frameYakatabune(roomNode.current.querySelector(".stage"));
  if (roomScene === "kyoka") return frameKyoka(roomNode.current.querySelector(".stage"));
  if (roomScene === "tdc-hall") return frameTdc(roomNode.current.querySelector(".stage"));
  if (roomScene === "last-birthday-2022") return frameLastBirthday(roomNode.current.querySelector(".stage"));
  if (roomScene === "music-club") return frameMusicClub(roomNode.current.querySelector(".stage"));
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
    if (event.key !== "Escape" || event.repeat || event.isComposing || event.defaultPrevented || room.querySelector(".meet-dialog[open],.screen-help[open],.turn-view[open]")) return;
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
let G=(0,n.useCallback)((e,hair)=>{setReadyOutfit(e);try{localStorage.setItem(Y,e);localStorage.setItem("reona-room.hair",hair)}catch{}},[]);(0,n.useEffect)(()=>{let e=()=>E(typeof Audio==="function"||"speechSynthesis"in window&&window.speechSynthesis.getVoices().some(e=>e.lang.startsWith("ja")));return e(),window.speechSynthesis?.addEventListener("voiceschanged",e),()=>{window.speechSynthesis?.removeEventListener("voiceschanged",e),stopReonaAudio(voiceMedia),window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current)}},[]);let $=(0,n.useCallback)((e,t=d,emotion,recordingOnly=false)=>{const teary = emotion === "cry";let a=++z.current;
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
if(recordingOnly||!window.speechSynthesis){j("音声を再生できませんでした。字幕でお楽しみください。");return}
let n=window.speechSynthesis.getVoices().filter(e=>e.lang.startsWith("ja"));if(!n.length)return void j("日本語音声が見つからないため、字幕でお楽しみください。");let i=new SpeechSynthesisUtterance(recordedReadings.get(e) ?? chekiLines.find(line => line.text === e)?.reading ?? e);i.lang="ja-JP",i.voice=n.find(e=>/Kyoko|O-Ren|Nanami|Haruka|Google 日本語/i.test(e.name))||n[0],i.rate = teary ? 0.90 : 0.94, i.pitch = teary ? 1.01 : 1.05, i.volume = teary ? 0.91 : 1,i.onboundary=event=>{if(z.current===a)followSpeechBoundary(clock,event)},i.onstart=()=>{
  if(z.current!==a)return;
  clock.setPlaying(true);clock.native=true;clock.started=clock.at=performance.now();clock.offset=0;
  if(B.current)clearTimeout(B.current);
  B.current=setTimeout(r,18e3)
},i.onpause=()=>clock.setPlaying(false),i.onresume=()=>clock.setPlaying(true),i.onend=r,i.onerror=e=>{r(),z.current===a&&"interrupted"!==e.error&&"canceled"!==e.error&&j("音声を再生できませんでした。字幕はそのまま楽しめます。")},j("端末の日本語音声で再生しています。");window.speechSynthesis.speak(i)};
j("");
const clip=recordedReonaLines[e];
if(clip&&typeof Audio==="function"){try{startReonaAudio(voiceMedia,clip,clock,()=>z.current===a,r,systemVoice,teary)}catch{systemVoice()}}
else systemVoice()},[d]),q=(0,n.useCallback)((e,a,r=!1,aloud,quote=null,excerpt=null)=>{setMemoryExcerpt(excerpt);setActiveQuote(quote);autoStageSmile.current=r&&e==="stageSmile";if (!a) { H.current.support=null; H.current.listening=false; }
  const linesFor = e === "happyTeeth" ? "happy" : expressionChoiceId(e);
  let s=a||chooseCareLine(H.current,"expression-"+linesFor,expressionReplies[linesFor]);H.current.lastTurn=quote?.id ?? replyKeys.get(s);t(e),F(e=>e+1),i(s),$(s,aloud,e,excerpt!==null),r&&O(e=>[...e.slice(-15),{role:"assistant",content:s,quote,excerpt}])},[$]);(0,n.useEffect)(()=>{
  if(autoStageSmile.current && e==="stageSmile" && (!o || !V[C]?.stage)){
    autoStageSmile.current=false;
    t("neutral");
  }
},[e,o,C,D]);
const selectExpression=(0,n.useCallback)(id=>{
  A(false);
  q(id === "stageSmile" && e === "stageSmile" ? "stageSmileClosed" : id);
},[e,q]);
function W(e=L,meetVoice,historyLabel,videoId){let t;if(!(e=e.trim().slice(0,600)))return;setCaptionHidden(false);A(!1);if(meetVoice===undefined&&historyLabel===undefined)k("");historyLabel===false||O(t=>[...t.slice(-14),{role:"user",content:historyLabel??e}]);const live=stageAudienceReply(e,C);const care=supportReply(e,H.current,meetVoice!==undefined)||(!live && meetVoice===undefined && conversationalReply(e,H.current,hairStyle,C))||careReply(e,H.current,live?.emotion==="stageSmile");let a=care||live||extraRoomReply(e,H.current,meetVoice!==undefined,videoId)||(t=e.replace(/\s/g,""),/泣いて|泣く顔|涙見せ|うるうる/.test(t)?{emotion:"cry",text:_.cry[0]}:/悲し|つらい|辛い|寂し|さみし|落ち込|泣きたい/.test(t)?{emotion:"neutral",text:"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。"}:/怒って|むくれ|ぷく|からか/.test(t)?{emotion:"angry",text:_.angry[0]}:/可愛|かわい|好き|綺麗|きれい|照れ/.test(t)?{emotion:"shy",text:_.shy[0]}:/手を振|手振|ばいばい|バイバイ|またね|さようなら|じゃあね/.test(t)?{emotion:"wave",text:/手を振|手振/.test(t)?_.wave[0]:_.wave[2]}:/ただいま/.test(t)?{emotion:"wave",text:_.wave[1]}:/こんにちは|おはよう|こんばんは|やっほ/.test(t)?{emotion:"wave",text:_.wave[0]}:/おやすみ|寝る|眠い/.test(t)?{emotion:"neutral",text:"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。"}:/疲れ|つかれ|休憩|ひと休み/.test(t)?{emotion:"neutral",text:"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。"}:/応援|励ま|頑張|がんば|できるかな/.test(t)?{emotion:"happy",text:"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。"}:/歌|うたって|音楽|ミュージック|曲|ライブ/.test(t)?{emotion:"happy",text:"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。"}:/勉強|試験|テスト|宿題/.test(t)?{emotion:"neutral",text:"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。"}:/お茶|紅茶|コーヒー|珈琲|お菓子|おかし|おやつ|飴/.test(t)?{emotion:"happy",text:"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。"}:/笑|楽しい|面白|おもしろ/.test(t)?{emotion:"happy",text:_.happy[0]}:/ありがと|感謝/.test(t)?{emotion:"happy",text:"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。"}:/名前|誰|だれ|玲緒菜|れおな|reona/i.test(t)?{emotion:"neutral",text:"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。"}:{emotion:"neutral",text:H.current.listening?chooseCareLine(H.current,"listen-more",listeningLines):meetVoice!==undefined?chooseCareLine(H.current,"meet-chat",[meetLines.listen,listeningLines[2]]):continuation(H.current,"retry").text});if(!care)H.current.listening=false;q(a.emotion,a.text,!0,meetVoice,a.quote,a.excerpt);return {text:a.text,quote:a.quote,support:!!H.current.support}}(0,n.useEffect)(()=>{if(H.current.support||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(a);l("");let e=0,t=setInterval(()=>{e++,l(a.slice(0,e)),e>=a.length&&clearInterval(t)},42);return()=>clearInterval(t)},[a,D]),(0,n.useEffect)(()=>{if(!R)return;let e=["wave","shy","happy","stageSmile","angry","happyTeeth","cry","neutral"],t=0;q(e[t++]);let nextAt=performance.now()+5500;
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
function finishPersonalConversation() {setCaptionHidden(false);
  stopRoomSpeech();
  speechClock.current=null;
  setMemoryExcerpt(null);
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
      room.querySelector("#conversation-heading")?.focus({preventScroll:true});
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

const changeVoice=enabled=>{h(enabled),j(""),enabled?$(a,true,e,memoryExcerpt!==null):stopRoomSpeech()};
(0,n.useEffect)(() => {
      if (!N && !visualOnly && !meetOpen) return mountMobileChat(roomNode.current);
    }, [N, visualOnly, meetOpen]);
    const [entryStarted,setEntryStarted]=(0,n.useState)(false);
    const conversationActive = entryStarted || U.length > 0 || L.length > 0;
    const linkedQuote = !activeQuote && suggestedKeepsake(H.current);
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
  const choose=(text,label,id)=>{setMemoryOpen(false);W(text,undefined,label,id);};
  return (0,r.jsxs)("div",{className:"focus-memories",ref:memoryNode,onKeyDown:event=>{if(event.key==="Escape"&&memoryOpen){event.stopPropagation();setMemoryOpen(false);memoryNode.current?.querySelector(".focus-memory-toggle")?.focus();}},children:[(0,r.jsxs)("button",{type:"button",className:"focus-memory-toggle","aria-label":"特典会でもらった言葉",title:"特典会でもらった言葉","aria-expanded":memoryOpen,"aria-controls":"focus-memory-list",onClick:()=>{setMemoryOpen(open=>!open);setRailOpen(false);},children:[(0,r.jsx)("i",{className:"memory-icon video","aria-hidden":true}),(0,r.jsx)("span",{children:"もらった言葉"})]}),memoryOpen&&(0,r.jsxs)("div",{id:"focus-memory-list",className:"focus-memory-list",role:"group","aria-label":"特典会でもらった言葉",children:[
                   panelHeading("特典会でもらった言葉",()=>{
                     setMemoryOpen(false);focusRoomControl(".focus-memory-toggle");
                   }),[["video","動画メッセージ"],["cheki","チェキメッセージ"]].map(([icon,label])=>(0,r.jsxs)("button",{type:"button",onClick:()=>choose(label,false),children:[(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon)),(0,r.jsx)(MemoryPicker,{kind:"video",choose}),(0,r.jsx)(MemoryPicker,{kind:"cheki",choose})]})]});
}
const renderChatForm=expanded=>(0,r.jsxs)("form",{className:expanded?"chat-form focus-chat-form":"chat-form",onFocus:expanded?()=>{setTyping(!0),setRailOpen(!1)}:undefined,onBlur:expanded?event=>{event.currentTarget.contains(event.relatedTarget)||setTyping(!1)}:undefined,onSubmit:e=>{e.preventDefault(),W();expanded&&matchMedia("(pointer: coarse)").matches&&e.currentTarget.querySelector("input")?.blur()},children:[(0,r.jsx)("input",{value:L,onFocus:()=>setEntryStarted(true),onChange:e=>k(e.target.value),maxLength:600,placeholder:"「こんにちは」「応援して」など…","aria-label":"キャラクターへのメッセージ"}),(0,r.jsx)(T,{type:"submit",size:"icon",className:"send-button","aria-label":"メッセージを送る",onMouseDown:expanded?event=>event.preventDefault():undefined,disabled:!L.trim(),children:(0,r.jsx)(v.A,{size:19})})]});let et=I.find(t=>t.id===expressionChoiceId(e));
const mobileStage = useMobileStage();
const [turnOpen, setTurnOpen] = (0,n.useState)(false);
const [captionHidden, setCaptionHidden] = (0,n.useState)(false);
function changeCaption(hidden) {
  setCaptionHidden(hidden);
  focusRoomControl(hidden ? ".caption-restore" : ".caption-close");
}
(0,n.useLayoutEffect)(() => {
  if (mobileStage && displayMenu) return watchSceneSelection(roomNode.current);
}, [mobileStage, displayMenu, roomScene, N]);
const screenHelp = (0,n.useRef)(null);
const standalone = N && mobileStage && (navigator.standalone || window.matchMedia("(display-mode: standalone)").matches);
const needsHelp = N && mobileStage && !nativeScreen && !allowsFullscreen(roomNode.current);
(0,n.useEffect)(() => {
  if (screenMessage && mobileStage && N && !nativeScreen && screenHelp.current) {
    if (!screenHelp.current.open) screenHelp.current.showModal();
    setScreenMessage("");
  }
}, [screenMessage, mobileStage, N, nativeScreen]);
const outfitPicker=(0,r.jsx)(AppearancePicker,{kind:"outfit",caption:"衣装",value:C??"uniform",onSelect:P,choices:outfitLabels}), hairPicker=(0,r.jsx)(AppearancePicker,{kind:"hair",caption:"髪型",value:hairStyle,onSelect:setHairStyle,choices:hairLabels});
const expressionMenu=railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-expressions",ref:railNode,onKeyDown:event=>{
      if(event.key==="Escape" && railOpen){
        event.stopPropagation();setRailOpen(false);railNode.current?.firstElementChild?.focus();
      }
    },children:[(0,r.jsx)("button",{type:"button",className:"focus-expression-toggle","aria-expanded":railOpen,"aria-controls":"focus-expression-list",onClick:()=>{setRailOpen(open=>!open);setMemoryOpen(false);},"aria-label":"表情 · "+(et?.label??"いつもの"),children:mobileStage?"表情":"表情 · "+(et?.label??"いつもの")}),railOpen&&(0,r.jsx)("div",{id:"focus-expression-list",className:"focus-controls",role:"group","aria-label":"表情の選択",children:[panelHeading("表情",closeExpressionMenu),...I.map(t=>(0,r.jsx)("button",{type:"button","aria-pressed":et===t,title:t.id==="stageSmile"?"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,onClick:()=>{selectExpression(t.id);closeExpressionMenu()},children:t.label},t.id)),
      (0,r.jsx)("button",{type:"button",className:"expression-autoplay","aria-pressed":R,
      onClick:()=>{A(value=>!value);closeExpressionMenu()},children:R?"再生を止める":"おまかせ再生"})]})]});
return(0,r.jsxs)("main",{ref:roomNode,className:"room "+(N||visualOnly?"room-focus":"")+(N&&typing?" room-typing":"")+(visualOnly?" room-visual-only":"")+(meetOpen?" room-meeting":""),children:[(0,r.jsxs)("header",{className:"room-header",children:[(0,r.jsxs)("div",{className:"wordmark",children:[(0,r.jsxs)("span",{className:"logo-mark","aria-hidden":"true",children:["R",(0,r.jsx)("span",{children:"✦"})]}),(0,r.jsxs)("span",{children:["REONA ",(0,r.jsx)("b",{children:"ROOM"})]})]})]}),turnOpen&&(0,r.jsx)(TurntableDialog,{
      scene:roomScene, light:towerLight, outfit:C==="uniform"?"uniform":"tshirt", hair:hairStyle,
      dismiss:()=>{ setTurnOpen(false); focusRoomControl(".turn-launch"); }
    }),(0,r.jsxs)("div",{className:"room-layout",children:[(0,r.jsxs)("section",{className:"stage","data-full-body":fullBody||undefined,"data-lighting":roomScene==="tower-records"?towerLight:undefined,"data-room-scene":roomScene==="default"?undefined:roomScene,"aria-label":"れおなをイメージした2Dファンアート",children:[roomScene==="kyoka"&&(0,r.jsx)("span",{className:"kyoka-monitor","aria-hidden":true}),(0,r.jsx)("div",{className:"ambient-orbit orbit-one","aria-hidden":"true"}),(0,r.jsx)("div",{className:"ambient-orbit orbit-two","aria-hidden":"true"}),(0,r.jsxs)("div",{className:"stage-top",children:[!mobileStage&&outfitPicker,C&&(0,r.jsxs)("div",{className:"room-display-menu",children:[
          (0,r.jsx)("button",{type:"button",className:"room-display-trigger","aria-expanded":displayMenu,
            "aria-controls":"room-display-options",onClick:()=>setDisplayMenu(open=>!open),children:mobileStage?"見た目":"背景選択",title:mobileStage?"衣装・髪型・背景":undefined}),
          displayMenu&&(0,r.jsxs)("div",{className:"room-display-popup",id:"room-display-options",children:[
          mobileStage?(0,r.jsxs)("div",{className:"mobile-appearance",children:[
            panelClose("見た目を閉じる",closeMenu),outfitPicker,hairPicker
          ]}):panelHeading("背景選択",closeMenu),
(0,r.jsxs)("label",{children:[
  (0,r.jsx)("input",{type:"checkbox",checked:fullBody,onChange:event=>{
    setFullBody(event.target.checked);closeMenu();
  }}),"全身を表示"]}),
(0,r.jsxs)("fieldset", {className:"room-scene-picker", children:[
  (0,r.jsxs)("legend", {children:["背景",mobileStage&&(0,r.jsx)("span",{
                   className:"scene-position","aria-hidden":true,
                   children:(roomBackgroundOptions.findIndex(([key])=>key===roomScene)+1)+" / "+roomBackgroundOptions.length
                 })]}),
  (0,r.jsxs)("div", {className:"scene-strip", children:[
    mobileStage&&sceneStep(-1,roomScene,chooseRoomScene),
    (0,r.jsx)("div", {className:"room-scene-grid", children:
    roomBackgroundOptions.map(([id,label]) => (0,r.jsxs)("label", {className:"room-scene-option", children:[
      (0,r.jsx)("input", {type:"radio", name:"room-background", value:id, checked:roomScene===id,
        onChange:() => chooseRoomScene(id)}),
      (0,r.jsx)("span", {className:"room-scene-swatch", "data-sample":id,children:id==="kyoka"&&(0,r.jsx)("span",{className:"kyoka-monitor","aria-hidden":true}),"data-lighting":id==="tower-records"?towerLight:undefined, "aria-hidden":true}),
      (0,r.jsx)("span", {className:"room-scene-label", children:label})
    ]}, id))
    }),
    mobileStage&&sceneStep(1,roomScene,chooseRoomScene)
  ]})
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
              onChange:event=>setRailVisible(event.target.checked)}),"表情ボタンを表示"]}),
            (0,r.jsx)("button",{type:"button",onClick:enterVisualOnly,"aria-describedby":"room-visual-hint",
              "aria-label":"キャラクターのみ表示",children:mobileStage?"キャラのみ":"キャラクターのみ表示"}),
            (0,r.jsx)("small",{id:"room-visual-hint",children:"画面をタップするか、Esc で戻れます。"})
          ]})
        ]}),mobileStage&&expressionMenu,(0,r.jsxs)("button",{
  type:"button",className:"stage-screen stage-voice",disabled:!u,"aria-pressed":d,
  "aria-label":d?"音声をオフにする":"音声をオンにする",
  title:d?"音声をオフにする":"音声をオンにする",onClick:()=>changeVoice(!d),children:[
    (0,r.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:[
        (0,r.jsx)("path",{d:"M11 5 6 9H3v6h3l5 4z"}),
        (0,r.jsx)("path",{d:d?"M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14":"m16 9 5 6m0-6-5 6"})
      ]})
  ]}),y&&(0,r.jsx)("p",{className:"voice-note",role:"status",children:y}),N&&mobileStage&&(0,r.jsx)(ScreenHelp,{dialogRef:screenHelp}),!(needsHelp&&standalone)&&N&&(0,r.jsxs)("button",{
          type:"button",className:"stage-screen","aria-pressed":nativeScreen,
          "aria-label":needsHelp?"全画面表示の方法":nativeScreen?"全画面表示を終了":"全画面表示にする",
          onClick:()=>needsHelp?screenHelp.current.showModal():changeNativeScreen(),children:[
            nativeScreen?(0,r.jsx)(m.A,{"aria-hidden":true}):(0,r.jsx)(g.A,{"aria-hidden":true}),
            (0,r.jsx)("span",{className:"screen-label",children:nativeScreen?"全画面を終了":"全画面"})
          ]
        }),N&&(!mobileStage||nativeScreen)&&screenMessage&&(0,r.jsx)("span",{className:"screen-status",role:"status",children:screenMessage}),(0,r.jsx)(T,{variant:"ghost",size:"icon",className:"stage-expand","aria-label":N?"通常表示に戻す":"キャラクターを大きく表示",onClick:()=>{if(N)changeNativeScreen(true);else M(true)},children:N?(0,r.jsx)(m.A,{}):(0,r.jsx)(g.A,{})})]}),!mobileStage&&hairPicker,(0,r.jsxs)("div",{className:"stage-caption","aria-hidden":"true",children:[(0,r.jsx)("span",{children:"Reona"}),(0,r.jsx)("span",{children:"A LITTLE MOMENT"})]}),(0,r.jsx)(K,{outfit:C,hairStyle,emotion:e,speaking:o,reactionId:D,photoLean:activeQuote?.lean??0,fullBody,speechClock,onReady:G,onTouch:()=>{A(false);q(e)}}),(0,r.jsxs)("div",{"data-caption-hidden":captionHidden||undefined,className:"dialogue-bubble "+(o?"is-speaking":""),"data-greeting":!N&&!visualOnly&&!meetOpen&&!conversationActive?"":undefined,"aria-live":"polite",children:[C&&panelClose("メッセージを隠す",()=>changeCaption(true),"caption-close"),(0,r.jsxs)("div",{className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"れおな"}),H.current.support&&(0,r.jsx)("a",{href:"https://www.mhlw.go.jp/mamorouyokokoro/",target:"_blank",rel:"noopener noreferrer",children:"相談先を探す（厚生労働省）"}),activeQuote&&(0,r.jsx)("small",{className:"quote-source",children:quoteCaption(activeQuote)}),messagePlaying&&(0,r.jsxs)("span",{className:"waveform","aria-hidden":"true",children:[(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{})]})]}),(0,r.jsx)("p",{"aria-label":memoryExcerpt?"「"+memoryExcerpt+"」 "+a:a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[renderExcerpt(memoryExcerpt),mobileStage?phoneText(s):s,(0,r.jsx)("span",{className:o?"text-caret":"text-caret hidden-caret"})]})})]}),captionHidden&&!visualOnly&&restoreCaption(()=>changeCaption(false)),!mobileStage&&expressionMenu,(0,r.jsxs)("div",{className:"stage-bottom",children:[(0,r.jsx)("span",{children:"キャラクターをタッチしてみて"})]})]}),(0,r.jsxs)("aside",{className:"control-panel",children:[(0,r.jsxs)("section",{className:"conversation-section","aria-labelledby":"conversation-heading","data-starters-open":entryStarted&&!U.length&&!L?"true":undefined,children:[(0,r.jsxs)("div",{className:"conversation-heading",children:[(0,r.jsx)("h1",{id:"conversation-heading",tabIndex:-1,children:"ひとこと会話"}),conversationActive&&(0,r.jsx)("button",{type:"button",className:"conversation-finish",onClick:finishPersonalConversation,children:"会話を終える"})]}),H.current.momentText&&(0,r.jsx)("p",{className:"conversation-memory-note",children:"思い出と履歴は「会話を終える」で消えます。"}),(0,r.jsx)("div",{className:"suggestions",children:(followUpPrompts[H.current.lastTurn] ?? ["思い出をひとつ話したい","会えなくてさみしい","今日はちょっと聞いて"]).map(choice=>(0,r.jsx)("button",{type:"button","aria-label":mobileStage?choice:undefined,onClick:()=>W(choice),children:mobileStage&&!conversationActive?phoneText(choice):choice},choice))}),U.length>0&&(0,r.jsxs)("div",{className:"chat-history","aria-label":"会話履歴",children:[U.map((e,t)=>(0,r.jsxs)("div",{className:"chat-message "+e.role,children:[(0,r.jsx)("small",{children:"user"===e.role?"あなた":e.quote?quoteCaption(e.quote):"れおな · 創作"}),(0,r.jsxs)("p",{children:[renderExcerpt(e.excerpt),e.content]})]},t)),(0,r.jsx)("div",{ref:X})]}),!N&&renderChatForm(false),(0,r.jsxs)("details",{className:"chat-more",children:[(0,r.jsx)("summary",{children:"気分に合わせて、ひとこと"}),(0,r.jsx)("div",{className:"suggestions",children:["話を聞いて","ちょっと不安","手を振って","お腹すいた","チェキ撮ろう"].map(choice=>(0,r.jsx)("button",{type:"button","aria-label":mobileStage?choice:undefined,onClick:()=>W(choice),children:choice},choice))}),(0,r.jsx)("div",{className:"quote-buttons",children:J.map((e,t)=>{let a=Z[t];return(0,r.jsxs)("button",{onClick:()=>{A(!1);
const topic = e.id === "encourage" ? "cheer" : e.id === "tea" ? "rest" : null;
const line = topic && careTopics.find(item=>item.id===topic);
q(e.emotion,line ? chooseCareLine(H.current,"button-"+topic,[e.text,...line.lines]) : e.text)},children:[(0,r.jsx)(a,{size:14}),e.title]},e.id)})})]})]}),(0,r.jsxs)("section",{className:"memory-section","aria-labelledby":"memory-heading",children:[(0,r.jsx)("h2",{id:"memory-heading",children:"特典会でもらった言葉"}),(0,r.jsx)("p",{className:"memory-guide",children:"動画かチェキを選ぶと、メッセージが表示されます。音声がオンのときは、れおなが読み上げます。"}),linkedQuote&&(0,r.jsxs)("button",{type:"button",className:"linked-quote",
        onClick:()=>W(linkedQuote.kind==="cheki" ? "チェキ "+linkedQuote.source : linkedQuote.scene,undefined,false),
        children:[(0,r.jsx)("small",{children:"今の話にまつわる言葉"}),(0,r.jsx)("span",{children:quoteCaption(linkedQuote)})]}),(0,r.jsx)("div",{className:"memory-choices",children:[["video","動画メッセージ"],["cheki","チェキメッセージ"]].map(([icon,label])=>(0,r.jsxs)("button",{type:"button",onClick:()=>W(label,undefined,false),children:[(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon))}),activeQuote&&(0,r.jsxs)("div",{className:"memory-reading",children:[(0,r.jsx)("small",{children:quoteCaption(activeQuote)}),(0,r.jsx)("p",{children:activeQuote.text}),(0,r.jsx)(MemoryPicker,{kind:activeQuote.kind,current:activeQuote,choose:(text,label,id)=>W(text,undefined,label,id)})]})]}),(0,r.jsxs)("section",{className:"turn-entry","aria-labelledby":"turn-entry-title",children:[
      (0,r.jsx)("h2",{id:"turn-entry-title",children:(0,r.jsxs)("button",{
        type:"button",className:"turn-launch","aria-haspopup":"dialog","aria-describedby":"turn-guide",
        onClick:()=>setTurnOpen(true),children:[
          (0,r.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":true,children:(0,r.jsx)("path",{d:"M8 17C4 16 2 14 2 12c0-3 4.5-5.5 10-5.5S22 9 22 12c0 3-4 5.5-10 5.5m3-3-3 3 3 3"})}),
          "360°回転"]})}),
      (0,r.jsx)("p",{id:"turn-guide",children:"※ Tシャツとブレザーのみ"})
    ]}),(0,r.jsx)("ul",{className:"connection-note",children:["「動画メッセージ」は制作者が特典会で受け取った動画の書き起こしです。","「チェキメッセージ」はチェキに書かれた言葉を読みやすく整えたものです。","ひとこと会話や表情のセリフは、SNSや特典会での言葉を参考に創作したものです。","読み上げには本人の声をベースに作った合成音声を使用しています。"].map(note=>(0,r.jsx)("li",{children:note},note))})]})]}),N&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-interactions",children:[renderFocusMemories(),renderChatForm(true),conversationActive&&!meetOpen&&(0,r.jsx)("button",{type:"button",className:"conversation-finish","aria-label":"会話を終える",title:"会話を終える",onClick:finishPersonalConversation,children:"終了"})]}),visualOnly&&(0,r.jsx)("button",{type:"button",className:"room-visual-return","aria-label":"キャラクターのみの表示を終了",onClick:exitVisualOnly})]})}}},e=>{e.O(0,[718,441,794,358],()=>e(e.s=1613)),_N_E=e.O()}]);