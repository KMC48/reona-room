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
let u=0;for(let e=0;e<=82;e++)for(let t=0;t<=64;t++){let a=t/64,sourceY=e<=80?1536*e/80:e===81?1550:portraitHeight,r=sourceY/portraitHeight,[s,l]=function(e,t,a){if(a.reduced)return[e,t];let r=1-H(1080,1550,t),n=1-H(505,990,t);let i=e-530,s=t-610,l=(1-H(25,88,Math.min(Math.abs(e-347),Math.abs(e-723))))*(a.shortHair ? .5*H(330,475,t)*(1-H(490,555,t)) : H(505,930,t)*(1-H(1010,1135,t)));
if(a.arm){
  const shoulder=H(635,738,e)*H(465,572,t);
  n*=1-Math.max(H(754,830,e)*H(385,455,t),shoulder);
  l*=1-shoulder*H(714,768,e);
}return[e-(t-1190)*a.bodyRoll*r+(-s*a.headRoll+a.turn)*n+l*a.hair,t+(e-520)*a.bodyRoll*r+(i*a.headRoll+a.nod)*n-a.breath*r]}(1024*a,sourceY,i);m[u++]=(n.x+s*n.scale)/n.width*2-1,m[u++]=1-(n.y+l*n.scale)/n.height*2,m[u++]=a,m[u++]=r}return r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferSubData(r.ARRAY_BUFFER,0,m),r.drawElements(r.TRIANGLES,g.length,r.UNSIGNED_SHORT,0),e},dispose:c}}catch(e){return c(),console.warn("Portrait mesh unavailable; using the Canvas renderer.",e),null}}const outfitRig=Object.fromEntries(Object.entries({"uniform":{"base":"uniform"},"stage":{"base":"stage"},"sailor":{"base":"uniform","edge":[[562,799],[579,812],[592,818],[600,819.5],[610,820.5],[620,820.7],[632,822.8],[642,825],[653,828.6],[662,833],[674,838],[688,844],[700,848],[716,848],[729,860],[747,879]],"registration":[1.12,16.9]},"maid":{"base":"uniform","wrist":[882,703],"edge":[[518,804],[529,808],[539,812],[551,814],[562,816],[575,817],[589,821],[600,822],[620,822],[630,823],[640,825],[650,829],[660,834],[670,837],[680,843],[690,846],[700,847],[710,846],[720,845],[730,843],[747,840]],"ruffleTransform":[0.8,0,-0.26,1.075,38.66,-28.575]}}).map(([key,{base,...overrides}])=>[key,Object.keys(overrides).length?{...F[base],...overrides}:F[base]]));let V={"uniform":{"label":"ブレザー","shortHair":{"portrait":"/reona-room/wardrobe/short/uniform.webp?v=4c62cfb370","wave":"/reona-room/wardrobe/short/uniform-wave.webp?v=709acb8ff1","shy":"/reona-room/wardrobe/short/uniform-shy.webp?v=acd3c860e2","stageSmile":"/reona-room/wardrobe/short/uniform-stage-smile.webp?v=f9845b2eeb"},"portrait":"/reona-room/wardrobe/uniform.webp?v=6eb46dd093","wave":"/reona-room/wardrobe/uniform-wave.webp?v=db527665cf","shy":"/reona-room/wardrobe/uniform-shy.webp?v=c09da0ce11","stageSmile":"/reona-room/wardrobe/uniform-stage-smile.webp?v=d0f8a52d32"},"stage":{"label":"ステージ衣装","shortHair":{"portrait":"/reona-room/wardrobe/short/stage.webp?v=5e67939648","wave":"/reona-room/wardrobe/short/stage-wave.webp?v=40c90ce7dc","shy":"/reona-room/wardrobe/short/stage-shy.webp?v=6600e7d478","stageSmile":"/reona-room/wardrobe/short/stage-stage-smile.webp?v=eb89925319"},"portrait":"/reona-room/wardrobe/stage.webp?v=7196ed27d1","wave":"/reona-room/wardrobe/stage-wave.webp?v=5fb5b29a6e","shy":"/reona-room/wardrobe/stage-shy.webp?v=f9687ad9e2","stageSmile":"/reona-room/wardrobe/stage-stage-smile.webp?v=05cfc0b8f6"},"sailor":{"label":"セーラー服","shortHair":{"portrait":"/reona-room/wardrobe/short/sailor.webp?v=8927e8ee2c","wave":"/reona-room/wardrobe/short/sailor-wave.webp?v=0eb3fcc827","shy":"/reona-room/wardrobe/short/sailor-shy.webp?v=f71d508cf8","stageSmile":"/reona-room/wardrobe/short/sailor-stage-smile.webp?v=c99a090f12"},"portrait":"/reona-room/wardrobe/sailor.webp?v=5f50501c7c","wave":"/reona-room/wardrobe/sailor-wave.webp?v=13329d71c5","shy":"/reona-room/wardrobe/sailor-shy.webp?v=eb716da29d","stageSmile":"/reona-room/wardrobe/sailor-stage-smile.webp?v=8997246a52"},"maid":{"label":"メイド服","shortHair":{"portrait":"/reona-room/wardrobe/short/maid.webp?v=effc23631d","wave":"/reona-room/wardrobe/short/maid-wave.webp?v=88d93c8d13","shy":"/reona-room/wardrobe/short/maid-shy.webp?v=73e977a8e6","stageSmile":"/reona-room/wardrobe/short/maid-stage-smile.webp?v=22d243d4e7"},"portrait":"/reona-room/wardrobe/maid.webp?v=cfa6aa0aec","wave":"/reona-room/wardrobe/maid-wave.webp?v=654b81091c","shy":"/reona-room/wardrobe/maid-shy.webp?v=71039d1e61","stageSmile":"/reona-room/wardrobe/maid-stage-smile.webp?v=27ee5040f0"}},Y="reona-room.outfit",$=new Map;function q(e){let t=$.get(e);if(t)return t;let a=new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(`画像を読み込めませんでした (${e})`)),r.src=e}).catch(t=>{throw $.delete(e),t});return $.set(e,a),a}async function loadBody(outfit, pose, hairStyle) {
  if (hairStyle !== "short") return q(outfit[pose]);
  const [body, crop] = await Promise.all([q(outfit[pose]), q(outfit.shortHair[pose])]);
  // Poses share the registered full-length painting below the hair and shoulders.
  const {canvas, context} = D(body.width, body.height);
  context.drawImage(body, 0, 0);
  const left = 205, top = 288;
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
  if (key === "stage") {
    q(outfit.stageSmile).catch(() => {});
    if (hairStyle === "short") q(outfit.shortHair.stageSmile).catch(() => {});
  }
  return {outfit: key, hairStyle, portrait, wave, faces, retryAfter: {}};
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

const outfitLabels={"uniform":"ブレザー","stage":"ステージ衣装","sailor":"セーラー服","maid":"メイド服"};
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

const roomBackgroundOptions = [["default", "標準"], ["tower-records", "タワレコ"], ["tif", "TIF"], ["budokan", "武道館"], ["christmas-live", "クリスマスライブ"], ["rui", "月夜の部屋"], ["kanon", "ピンクのドレッサー"], ["iroha", "夕暮れの部屋"], ["rena", "ライブハウスの舞台裏"]];
function K({outfit:e,hairStyle,emotion:t,speaking:a,reactionId:i,photoLean=0,fullBody,speechClock:clock,onReady:s,onTouch:l}){let o=(0,n.useRef)(null),c=(0,n.useRef)({emotion:t,speaking:a,reactionId:i});c.current={emotion:t,speaking:a,reactionId:i,photoLean,clock,fullBody};let d=(0,n.useRef)(null),[h,u]=(0,n.useState)(null),[m,g]=(0,n.useState)(!1),[p,x]=(0,n.useState)(0);(0,n.useEffect)(()=>()=>{d.current?.dispose(),d.current=null},[]),(0,n.useEffect)(()=>{if(!e)return;let t=!0;return g(!1),W(e,hairStyle).then(a=>{t&&o.current&&(d.current?d.current.setOutfit(a):d.current=function(e,t,a){let r=e.getContext("2d",{alpha:!0});if(!r)throw Error("キャラクターを表示できませんでした。");let n=t,i=function(e,t){let{canvas:a,context:r}=D(1024,portraitHeight),n=D(L.width,L.height),i=t.naturalWidth/4,s=t.naturalHeight/2;function l(e,a){let{rx:n,ry:o}=a,c=a.x-n,d=a.y-o,{canvas:h,context:u}=D(2*n,2*o),[m,g,p,x,f,v]=U[e],b=m*x-g*p;u.save(),u.translate(530-c,325-d),u.transform(x/b,-p/b,-g/b,m/b,0,0),u.translate(-f-e%4*i,-v-Math.floor(e/4)*s),u.drawImage(t,0,0),u.restore();let w=u.getImageData(0,0,h.width,h.height);for(let e=3;e<w.data.length;e+=4)w.data[e]>240&&(w.data[e]=255);u.putImageData(w,0,0);u.globalCompositeOperation="destination-in",u.translate(n,o),u.scale(n,o);let E=u.createRadialGradient(0,0,0,0,0,1);return E.addColorStop(.8,"#fff"),E.addColorStop(1,"#fff0"),u.fillStyle=E,u.fillRect(-1,-1,2,2),{tile:h,x:c-L.x,y:d-L.y}}let o=e=>k.map(t=>l(e,t)),c={blink:o(1),happy:o(3),angry:o(4),cry:o(7)},d=C.map(e=>l(2,e)),h=U.map((e,t)=>l(t,P)),cryPortraits=new WeakMap,cryMouth=softenCryMouth(h[7]),stageEyes=c.happy.map(liftStageSmileEye),smilingEyes=new WeakMap,shyPortraits=new WeakMap,speakingPoses=new WeakMap,m=e=>n.context.drawImage(e.tile,e.x,e.y),g=null,p="",previousEmotion=null,transitionStart=null,transitionFace=null,motionPreference=matchMedia("(prefers-reduced-motion: reduce)");return{canvas:a,face:n.canvas,paint(t,i,s,l=i,o=e){let x=o!==g,f=[i>=.35,l>=.35],v=Math.round(14*Math.min(1,Math.max(0,s))),b=`${t}/${f[0]}/${f[1]}/${v}`;const now=performance.now();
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
g!==ee.reactionId&&(g=ee.reactionId,w=b),ea&&!x&&(p=b),x=ea;let er=1-Math.exp(-(7*K));S+=(T-S)*er,I+=(M-I)*er,_+=(S-_)*(1-Math.exp(-(2.6*K))),!et&&b>=y&&(j=b,R++,y=b+(R%7==0?.39:3.4+(1+Math.sin(1.71*R))*.88));let en=e=>{let t=(b-j-e)/.18;return!et&&t>0&&t<1?Math.sin(Math.PI*t):0};let ei=ee.speaking?speechAperture(ee.clock.current,t):0;N+=(ei-N)*(1-Math.exp(-K*(ei>N?29:23)));let es=bodyForEmotion(n,ee.emotion),el=i.paint(ee.emotion,en(0),N,en(.018),es),eo=Math.min(window.devicePixelRatio||1,2),ec=Math.round(J*eo),ed=Math.round(Z*eo),eh=e.width!==ec||e.height!==ed;if(previousFullBody!==ee.fullBody){V=true;previousFullBody=ee.fullBody;}if(et&&!V&&!eh&&"none"===el&&!(ea&&waveLayer&&waveLayer.angle!==0))return;V=!1,!m||es===m||eh||et||(l.width=e.width,l.height=e.height,l.getContext("2d")?.drawImage(e,0,0),E=b),m=es,eh&&(e.width=ec,e.height=ed,E=-1/0);let eu=et?1:H(0,.19,b-E),em=(G=Math.max(0,Math.min(J/1100,ee.fullBody?(Z-12)/portraitHeight:(Z-40)/1120)),{width:J,height:Z,scale:G,x:J/2-512*G,y:ee.fullBody?6:24}),eg=(s=b,k=b-w,C=ee.emotion,P=S,U=I,O=_,D=ea?outfitRig[n.outfit]:null,X=b-p,Y=H(0,.35,k),$="shy"===C?Y:0,q="happy"===C?Math.sin(9*k)*Math.exp(-(2.2*k)):0,W="angry"===C?Math.sin(12*k)*Math.exp(-(3*k)):0,{reduced:et,arm:D,angles:function(e,t=!1){if(t)return[0,0];let a=z(0,.75,e),r=2.8*e;return[.012*Math.sin(r)*a,.036*Math.sin(r-.38)*a]}(X,et),headRoll:.009*Math.sin(.59*s)+.022*P-.014*$+photoRoll,bodyRoll:.0023*Math.sin(.46*s)+.002*P,turn:5*P+2*W,nod:4*U+4*$-3*q,breath:3.2*Math.sin(1.4*s),shortHair:n.hairStyle==="short",hair:1.9*Math.sin(.96*s-.7)+(O-P)*7}),ep=null,handFrame=null;
if(ea){
  if(!waveLayer||waveLayer.pose!==es)waveLayer=makeWaveLayer(es,n.portrait,eg.arm);
  handFrame=waveLayer.paint(eg.angles[1]+2.25*eg.angles[0],i.canvas);
}else if(waveLayer){
  waveLayer=null;
}
try{ep=c?.draw(em,eg,el,handFrame)??null}catch{c?.dispose(),c=null}r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,ec,ed),r.globalAlpha=eu,ep?r.drawImage(ep,0,0):function(e,t,a,n,s){let l=i.canvas;r.save(),r.scale(s,s),r.translate(e.x,e.y),r.scale(e.scale,e.scale),t.reduced||(t.arm
  ? (r.translate(520,1190-t.breath),r.rotate(t.bodyRoll),r.translate(-520,-1190))
  : (r.translate(530+.65*t.turn,610+.65*t.nod-t.breath),r.rotate(.55*t.headRoll+t.bodyRoll),r.translate(-530,-610))),r.drawImage(l,0,0),r.restore()}(em,eg,es,el,eo),eu<1&&(r.globalCompositeOperation="lighter",r.globalAlpha=1-eu,r.drawImage(l,0,0),r.globalCompositeOperation="source-over"),r.globalAlpha=1}let Z=()=>{cancelAnimationFrame(f),v=-1/0,document.hidden||(V=!0,f=requestAnimationFrame(Q))};return e.addEventListener("pointerdown",Y),e.addEventListener("pointermove",Y),e.addEventListener("pointerup",q),e.addEventListener("pointerleave",$),e.addEventListener("pointercancel",$),s.addEventListener("webglcontextlost",K),s.addEventListener("webglcontextrestored",J),o.addEventListener("change",W),document.addEventListener("visibilitychange",Z),document.hidden||Q(performance.now()),{setOutfit(e){n=e,V=!0},dispose(){cancelAnimationFrame(f),e.removeEventListener("pointerdown",Y),e.removeEventListener("pointermove",Y),e.removeEventListener("pointerup",q),e.removeEventListener("pointerleave",$),e.removeEventListener("pointercancel",$),o.removeEventListener("change",W),document.removeEventListener("visibilitychange",Z),s.removeEventListener("webglcontextlost",K),s.removeEventListener("webglcontextrestored",J),c?.dispose()}}}(o.current,a,()=>c.current),u({outfit:e,hairStyle}),s(e,hairStyle))}).catch(()=>{t&&g(!0)}),()=>{t=!1}},[e,hairStyle,p,s]);let f=!m&&(!h||h.outfit!==e||h.hairStyle!==hairStyle),v=h?`${h.hairStyle==="short"?"ショート":"ロング"}ヘア、${V[h.outfit].label}のれおな・${expressionFaceLabel(t)}`:"れおな";return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("div",{className:"portrait-window","aria-busy":f,children:(0,r.jsx)("canvas",{ref:o,className:"character-canvas",role:"img","aria-label":v,onClick:l})}),(m||f)&&(0,r.jsxs)("div",{className:h?"wardrobe-status":"character-loading",role:"status",children:[!h&&!m&&(0,r.jsx)("span",{className:"loading-ring"}),m?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{children:"衣装を読み込めませんでした。"}),(0,r.jsx)("button",{type:"button",onClick:()=>x(e=>e+1),children:"もう一度読み込む"})]}):(0,r.jsx)("span",{children:h?"着替え中…":"れおなに会う準備をしています…"})]})]})}let J=[{id:"encourage",title:"応援して",text:"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。",emotion:"happy"},{id:"tea",title:"ひと休み",text:"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。",emotion:"neutral"},{id:"meet",title:"またね",text:"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。",emotion:"wave"}],Q=[i.A,s.A,l.A,o.A,c.A,d.A,p.A],Z=[h.A,u.A,c.A],ee="来てくれてありがとう。今日はどんな話しよっか？";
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

const recordedReadings=new Map([["来てくれてありがとう。今日はどんな話しよっか？","来てくれてありがとう。今日はどんなはなし、しよっか？"]]);
const recordedReonaLines={"こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？":["line-decf889470165c64.mp3","AAAAABE6VVtcXEYHACFQXFRcXFMqAAAAAAAAAAAAAAAAAAALDhMAABVDRx8jIxo4LyEAAAAKEwoABkpcXEYIAB5AAwAOR1AvABtKQxsADTxDTE9aXFIuCgAAAAAAAAAAAAAAAAAAAAAAEx1UXFxcWkwvACZWWVdSS1FRVVAPBCNaXFxcQgQiKC4aKB0AAAACQUwzAA=="],"急がなくて大丈夫。のんびり話せる時間って、いいね。":["line-d8bfb790712aa676.mp3","AAAfJSU8WiUzV1xXTC8DFA8AACYwDwAmQkJKVjEZRlxcTisAEiocAAAAAAAAAAAAAAAAAAAATFxcXFxLXFxCXE0kHClHUUxFLhwaVFwyW1wcHD4tAAAWNzg8QjcTAAAAQUtHQjAFAAAAAAYsRlpbWVpSS0tFREVGPzMgAAAAAA=="],"窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。":["line-c9e6ce6ef7f0d194.mp3","AAAtUU1ELFxcVVpYVkYkACk9CAtJTU1VVB8EKDM3Ozw6PlNcXFxcXFw7GAQAAAAACUVcNFxcXFRcXFlMHhUADkVNGx4oAAoVNTBIEQs8V1tRT1FVLwggREJBRU1NSEdAOz5MS0QgAAAAAAAAAAAAAEJQTxkSOVZUUD0mKy8kWVRTOAIZRh8ACR1VXFE1ISUmKT9RVlYqAQAA"],"えっ、ちょっと照れちゃうね。……でも、ありがとう。":["line-f5e652045e6259d3.mp3","AAArTlxcRAgAAAAAAAAAAAAAAAAAABwsXFw4AgAAIBgABg8bJj8wABJcXFxZR0hOVFVGGwAAAAAAAAAAAAAAAAAAACA5PDIzMTAqJB8bGBUVGxkgPR8FXFwzAAVcW1tZSiYOAAAAAA=="],"ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。":["line-8e60b74099cdbe38.mp3","AAAsUSg2XFwSAAAAAAAAAAAAAAAAAAAAAAAAAAAAGT04LzE5TFxcXFwZBCMxEg4YLjczMjUaK0NDQTFBRRlcXFxPTBNSQSQAAABQRCMAAAAAAAAAAAAAAAAAAAAdQUJLXFw/IRspUVFCABpKKApHRhVcXD5BTTs2OD1FPRgAAAAA"],"急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。":["line-9db4f64ff0ee13ab.mp3","AAAAAAAAAAAAAAAAAAAQFkdcWFNaW1lFSVtYXFxaQ1xcVENcXBpXTAYAF0FcXFxZNxkAAAAAAAAAAAAAAAAADRMYG1xcEkxYTURNRBdOXA81OAAFKT43NC4oJycsNEZKSDQVAAAAAAAAAAAAAAAAAAAAAAAXNkwbACZcR1ZWHRBMT1BSTCUAABUuOD1BPzceAA=="],"ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。":["line-30ef10401db979d1.mp3","AAAQSlw/IFM8CgAAAAAAAAACBwsJBQAAAAAABxEOHxsfJy0XFylRVlpcXFxcXDoDAAAAAAAAAAAAAAAADCglQ1E9CxBDOjUwLS8tNUhVUSEAITglAABcXFwTAQAAAAAHAABcXE4JCjxERT8tCgsWACRbQ1xcU1U1ACkoCg4YVTs1XFdBGQAAAAA="],"それ、いいね！　なんだか次の一歩が楽しみになってきた。":["line-75f79f9985bf15c4.mp3","AAAJFCUkRlZcXFwuBgAAAAAAAAAAADNcXFxcXFhQVlRYWFJAGQEAAAAAAAAAAAAAAAAAIE1VXFVaRlMrAyZHGgAPIk4xNVxXV1hbWUcSAAAUXEhQVw8SO0xWXFgtMzZUVlNSWVpKRkVDJwAAEVQaAB8AAC5MSEU4KRAEAAAA"],"笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。":["line-c10a38edf91380f3.mp3","AAAfVlw8I0RGTEM+KQAAAAw5JgAACyU4SVBcXFdcPwclLzg6NztGTEhBKwQAAAAAAAAAAAAAAAAAAAAWUFxcXFxcUEwXHz1bKgAUT1NKSThPTCpKV1BSUCU7SDEODVxcVjcAIS8rNDYqBQ0tKR8WAAAA"],"もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。":["line-56d686da53490dab.mp3","AAA3XFxUTklDPioXAQAAIx9BQ01UNwEdSVxcXEkfGBo7GghZXA5UXFlZVVFYW0IPAAAAAAAAAAAAAAAASFhVVEgcABVMSktWWlxWTDcLAAAAAAEiTkUGAClTW1xcPwYUXElcXBQASFlbWE0ZAAxOIA=="],"むう。おやつの最後のひとつ、どうやって分けようかな。":["line-f8882f86dd8682f9.mp3","AAAAAAAAAAAAAFlcXFxcXFxcXFpcSSwRAAAAAAAAAAAAAAAAAAAACERQVFxUHwANE09ZU0QvFR1JU1xIDk1UUUxIMA8AACNOMwAIFzJEU1IzJAAAAAAAAAA5SlhcXFYrAA5ZUkE7OQkAF0JFRUQpAAYvNDw/PD1BPz40HwAAAAA="],"休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。":["line-5cdf8c469ab427f3.mp3","AAANHVFcXCkHB0pcXFxcXFxZDVxcXFwtHUY6KUkxLCYvMzpQShsAAAAAAAAAAAAAAAAAAAAAAAAAGDBASEEySkg1Sj0XDC5HCzNKSkxKRj00PUxPVEULAAAAAAAAAAURMgIAC0QvIjsjAB87DwAePkpHQDgyHwIyMi8rHQcDAgAAAA=="],"やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。":["line-06b6b3546a6034b0.mp3","AAAbKzw+QC4NBgUAAklcXFxcXFxcXEoPABkPR0EJAAACFzs9HENUUEVDRU9PVlxcWiUDCAgCAgAAABQUABREUC8bMDQ+XEYKAC1TTjUeIkBBLQcADjRaO0BZSh4NAA84Q0g4CQAAMUFEQkNNQzcaAQAAAA=="],"おかえり。今日もおつかれさま。ひと息つくところから始めよっか。":["line-f0fac7f73d12baea.mp3","AAAHIAAAGhsjGBQTGhQTHxkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMEBQEAAAAAABZcXFxcXFxcXFxcNAcTIwAAKVxcSlxZHhJEUVNcXEoUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFDxQFABJcXFxLCQ8nIwASIQAHOTIAIysADCs6KywfAA8RGBgYFBQZHhQdKT9DQUJDQzcEAAAAHT09EwAAAA=="],"またね。残りの時間も、穏やかに過ごせますように。":["line-0b9136c301b50853.mp3","AAAAAAAAAAAAAAAAAENFQAoAJD5CTk5PS1JNNQYAAAAAAAAAAAAAAAAAAAAAAEdcPQgCIVxcXFxcXFxbTiMcXDMGAB5GRkpISkpPVFxcSTQWAAAAAAAAAAAAAAAAAAAAAAAAACJbOQpMVFtQRzgFAA8jN0FHQScRFShIFR9XRRMSOE1QUU1ELBIVIFRaVVBLSlNcXFxcQxIAAAAAAAAAAA=="],"あれ、ちょっとうるうる。優しい言葉って、じんわりするね。":["line-dcf656d091006693.mp3","AAAAAAAAABZJPDBDXFxcTigDAAAAAAAAAAAAAAAAAAAAAAAAAAw5HlxRAwAAABtAPiEAO1xcP1xcXFxcTVxZNgIAAAAAAAAAAAAAAAAAAAAABD8yISZTSS0yLUFcXBMAJEICGVEnAUFMNAAAAAAZPi8YAAAAAAAAAAAAAAAAAAUmGUtVT01QWlFFVyonJDsiSUpPWVxcQQsAAAAAAAAAAAAAAAA="],"ほっとしたら、目がうるんじゃった。……ありがとう。":["line-b0a49cb34b49e298.mp3","AAUVCQAAADdcSjQQABVcXDtQRj4qAwAAAAAAAAAAPlxNM1lSOyITRDlYXFVMPSdNNAAAAA5AOSEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXIUJJQxtcWg4APFxcXFxQOBYAAAAAAAA="],"ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。":["line-0a6d03ef222c82a1.mp3","AgMAAAACAAAAAAAhLRMAABxbPkBVXDhcXFxcJgApVxEAEBVOV0w/IAgBAAAAAAAAAAECAAEAAgAAAAAAAAAAAAAAAAAATFxSRS4UAAgLOT5HEjVcXE0KXFxcLgAAAAAAAAAABDkqAAAAACNcXCZcXEYFAAADIEYvBkZPTEpIQTk4PDIYQUJLPwMbSDEvMjpASE5PUVZaVTcXAAAAAAAAAA=="],"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。":["line-dc327b9b090fdbf2.mp3","AAAZJVVcXEQLCklcXFdTTjw6Py8AAAAAGksvC0pMQURATVdcXFxUQy0RDQ4WFAwNP0hJSUMzAQAyOjgtLSkfCwMVSVRMPREADiYkFwAAAAAAAAAAAAAAAAAACw9cXFxcWk4+JAANMVtTUU9PSyoAAD5QUUoaDAoAHz84FQAAABdRTkIlAAAAAAAsVFxcWlhaXEkjGgATXFw1U0lRWUwbAAAA"],"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。":["line-af9d467a58cb5edc.mp3","AAApUS4EHElcMghWXDVaXCQAABBGXFxXFwAADDsxJD1KXFxcPSAAAAAAAAAAAAAAFCYACDNERUI/QTsSHBwAAAAhNTk1MBcPAAAAAAAAAAAAAAAAAA4AC000BxJZOwgAADBcXFxFDwAVOiIAAAAABEtCQkZCSFNUQgkAAAAAUVxbNggAAAAAAAAABQ4SAAAuSkEvMTdTW1hVUlJcXDNcXEJcXEczMy46WlVJJQIAAAAALT5ESUpJQDkbAAAA"],"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。":["line-f4a6f8b80fdf2a49.mp3","AAAlIxoxODU+QjIUHDckAA1GFQ9CQFVNGwNNXFsSAAAAAAAAAAAiIydONztUOwcTXEcLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxNzAGAEVcXFxcXFw2CQAAAAAAAAAAAAAAAAAAAAAAFk5cXFJBSD44PUBLWlxSJgoAT1wmBA4TUEQIAAAAAAAAAAASP01BFAEdOyYCOzcSMzYsLS4sSE5VXFYRBjJcXFxcVk5OUldcTxcAAAA="],"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。":["line-eb99e45aa6576f7b.mp3","AAA5XFxcXFxcWEk3L0NcTz1PS0tCNBcrVFNPRykTEUVANAkzKhMORElRXCoPCgA2NDAtJzFDTU9GRk5UXFwwAwAAAAAAAAAAAAAAAAAAADs2CUJYJkxcKgBKXFxURUlLRUBFSkxMQjlCUUxBQCZLVTAEAAAAAAAAAAAICxoAI1xNJCwySDopIBASMkNPXFxXGQAAAA=="],"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。":["line-81a7ca5be55e449b.mp3","AAANH1xcXFxNPjwzMy4tIQADH1pcXFxCAB04UD88MQIGFwkhXFxUXDURN0tLUVxUFgAAAAAAAAAAAAAAAAABAwIAAAAAP1o6ABFcVk1IOz1GUSUAAAAUV0dUW1xGOTANERFLT1pNMUs4PEFLUk40BwAAAAAAAAAAAAAAAAAAAAAAAAAAACRNSktFNBMVMk1ORUJOVToDDlNcXFAqAAAAAA=="],"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。":["line-d3303c7bc5281bc1.mp3","AAAfLQADDgAmOCY5LhAuRkhcXC8LAAAAAAAAAAAAAAAAAAAAAAAZOCVAUjg+OQ4pGSBAVlxcXFo2FTlUAAAAEUU+QUNQUDwLAD5cUS8CAAAAAAAAAAAAAAAAAAAAAAAAAAAOEwdLVlFPRyUQLUZFNi0ZClEsHD9LR01BJAAAAAAAAAAABhZYM1NRVlwfClopN1xcXBQkTFxJQj9cXFxcXFxLBAAAKUk3Jw4AAAA="],"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。":["line-9adac75a8ff008f9.mp3","AAACPVlSRDksKxwAAAAAAAAAAAxPUVRVUkhHNh4ZAAZLSChOS1xcXFxcQhQAAAAAAAkhNlxcKgwNLjs7NzI0REcQAAAAHDgfLj5JXFxaWzkEAgAAAAAAAAAABxAbKhEPKkJJRjsSABcnKig0Mg4PHTlJU1Y0GkVcXEYdAAAAAAAAAAAAAAAAAAAADSRFLTtTXFxcWVY/CQA7TVVLLA0NEik4OTQFABooPEIwCg1FIgALMFFZWlxQJR0AAD1cXFpcXFQ9FgAAAA=="],"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。":["line-0cae72a1d0105494.mp3","AAAAAAAAAAAAAAAAAEpZWE5HKTwxAAASNSQAAAAAAA5RVFlVTUg6JhMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcNFwzDVlcXFRNSUEfABgyPENLMQAMQwYRQD9GU08aT1JINiwxO01XVlZPRTMOAAAAAAAAAAAAAAAAAAAABgAAFRJQWVJLRjhAQUJBOjIqIh8AABE6WVpcXFxcXFw/XFxcXFxcXEYKAAAAEktACgNCPy5cXFU/GgoAAAAAAAAAAAAAAAAAAAAAAAAABAAAEVxcW1xTGgAONBkACR5AUEQUAAlCSE5NS05YXFxbW1M9KB0AAAAA"],"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。":["line-50c18e6058e8dae2.mp3","AAAsXFxcNFFcVFRXUzQAACI+XFxcW1hcV0k7LwAAADJRNwkAAAAAAAAAAAAAACswEgAADTxHS05QUEc8IgAAAAAAMkQoAAAAAAAAAAAAAAAAAAAAECw/XFszB0BICQg3PgAHC0s/EkVcTlxZCwBPXFktBQAAAAAAAAASKkJJSQsPRDkDFEhRL0xFUVdGHwYKAApAR0tQUk1NXFJcXFxXKQAAAAA="],"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。":["line-17331e6bda05be96.mp3","AAACTVxcXFxcV0hASlNVT0U0IxMAJT8cAB1DSU9WVFc9HjJEBwAhOkdOVVZcXD43QTwyT1xZWVJVSz0qGAIAAAAAAAAAAAAAAAAAARsMACBcRAQAFg4AAA4XKRkXXE0MAAcqKzAcAAAAAAAAAAAkR09UVFdTO1NUOywyEgAAAAAAAAMDAAAJSVlcXFxJXFxYWVxbV1xcXFxJIhxDXFxcTSkxNkBYVks6GBMgOk9YWk0xNjcxLCojREdDQDEfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"],"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。":["line-a4a30bbb979bd84c.mp3","AABCXFxcXFxcXFw0AhM0PCcoKFFWXFxTMAkAKDchDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKGhIAO1xVMUE9RVxXR0k3CgAaOUcHU1xaSD0rNy0kABhEV1RSDhZJPz1cUiQAAAdPTz8HE0RBPEE0IwAAAAAAAAAAAAAAADM6SUZDJBMeMlRWTEJEQjg+SE4/HQMAAAA="],"れおなをイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。":["line-81a2642087b32820.mp3","AABPXFxUTUdBPTg/PjAWACtASFFUWlk+DScyJBUAHDMjBgkKAgAHDQAAIUdcXFxFIioEDUhPDRVJTUZBORgqRlBSOQAsLwk0Nj5KXFwrAgAAAAAAAAAAAAAAAAAAAAAAEzcZFVpcJVxcV1xbIRM4IwBMQjlcVkdGMhsKCjklW0sJFUUkDA02QTweCysrAAczRSIAAAUKCgQAAAoQXFxcXCEqXFxcJw1NRSAMAEc3Dkg8BEdJQCwBHyswQEc5KihTWFFLTU5KU1VVOwkAAAA="],"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。":["line-d1df3dd34080ea99.mp3","AAAkUVxcXFxcXFxZXFxcXFxcXFgyChJGOEBEJgA5LAAbPQoSQi8XRT0RLiEADhMjKyokDgoPI0VQQy4MAAAAAAAAAAAAAAAABAANQicAHz8hACoxAxEqO0RGRkFFPRUoQkRLR09KSkIaAAAAAAAAAAAAAAAAAAADAD5YXFxcXFxaU1VVPy0WAARDTExKSkxPVE1BMAoAAAApMB8sKSdGUVFUU1NIPzoMAiY9OCcxLDQ7UVxcXFwjAAAAAAAzRDUdAAAAAAAAAAAAAAMyQzwzMiU9HAglLhcLOigBBzdHVVZBCgI3OD1BRVFNPxwAAAA="],"話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。":["line-b463c01fc11f2cea.mp3","AAAACQsIAAEZMUNKTUUrHgAGMhkAHzg2QiAAIjk0NjVcXCdcXCIAEVxcUCkAAAAAAAAAAAAAAAAAAAROXFxcS0VCNA8AKD9NVFYqXFxcXFxcWzVcXC8iTllbXFxcTkVcVRwAAAAAAAAAAAAAAAAAAAAAGhYALlY4ABFISUY+KhIAACU0NDo9Pz0gAAAAAAAAAAAAEEhcXFxcWUxPOhsYAgBTXDVbWlxYTCIgEDhISVJaWUQTOyIGAAAIHhQADQkAFTIuLBcAFzE0QEc/LQYAAAAAAAAAAAAAAAAAAAAAAAAAJEpSVE1AEA04PABDLAAMCgAPTkhISEJEUFNRN0pCRz01MDlQTzAAAAAAAAAABxcxSjAADys+OjMlAAofRkdGHAxGXFwqABg5XFxKKS9CR0M2CAYQAC48HgAAKTdETk1DKgAAAAA="],"うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。":["line-d8b7ef66690db2e6.mp3","AAAAAAAiT1lJPDEgAAwVEgAAABhcXFxcXFxcXFxcXFEsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABITwkfXFwXCyxMPzo1MSAbL0ZSSkM3ERU2UU9IMAAAJjA2NTo8P0dJSks5BgAAABsoLRNBR0lGOywOAAAAAAAAAAAcShkGNVw9I1xcW08+EzhcJAAaXFxcWlJSV1ZUU1BPMQQTSVQsBwAIPj8dRzwRKk9JTFJKQzw0KAAdPjc2OTIMIEY4BwAjT1tXSj89UFlXV1xFGwAAAA=="],"もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。":["line-f457eb05cf2af8b1.mp3","AAAAAAAAAAAAIjMFCzAtGRoDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAABdUXFxcXFxcXFxcXFxcPg8AAAAAAAAOQ1xcXEgODh0OAA8oOAAXQyccQUZERT4yFSU8BwAQNz1OTktGMQI0LgEHJDkuNiooJxkACyskGjg0KRoSAAAiKRwBNj9BNC4yLzI0NCcMAAAA"],"ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。":["line-b984beca1715f905.mp3","AAATKRsACD9cQCJcXEkRAwAAAAAADh0AAFxcXFwtCAAbRRYAARtSDAAhUD8AAAAAABlXXBgCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGVJcXFxSQyIgEwAWXFxcMwUAHD8LABVaVlAuCAAAAAUJABVUWQgRNUIUPD4GACtRFDRcW1FHOBALGwMCHD0oCA1EKQAADVxQLQIAAAA="],"うん。言葉はあとでいいよ。少し静かにしてようか。":["line-6ca30f2cfa19091b.mp3","AAAMVFxcXFxZQSscAAAAAAAAAAAAAAAAAAAAHiBVDABVXEM4XFxaTEhDQ0slACFcRgxIXFtWU05IRkU3Nzc0IgEAAAAAAAAAAAAAAAAAAAAPGRkAFThcOiocMSIlKzlZLxMkUwcVLjc4OjYpJRMAAD5XVlxcUE1EIQAAABAqOTkwAAAA"],"わかった。今日はここで、ひと息つくだけにしよっか。":["line-7cd6b189e13dd1a8.mp3","AAAbP0cKHUZcRAYAAAAATT0cAAAAAAAAAAAAAAAAAAAABgAMEUNSXFxcXFxcXEEFACJDOQIADxZQV1MzMlxcWkcdAAAAAAAAAAALAgAAU1xcU1dACgAiSjICBhdXGQMWXEoVVkM2CwAyT01PU1A7GyEiHktJT00cAAAAADNDPTYAAAAA"],"そっか。話したくなったところからでいいよ。":["line-fbaada3ff1d06c56.mp3","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUXIRsRAAAAACEZFwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMoSllcV1EmIAAARVwKAB9aXFxcWUcKAABBOwEAPyIADE1YWFw+Ah5KSj5EPBQXS0pHT1xcXFxcXFZSQBMAAAAA"],"そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。":["line-76aedbab4bce91df.mp3","AAAAAAAAAAAAAAAAABESGlJcIQIAAAAAKzguKRsFBQ4PFgAAHSxMNiUnNTQWFBtWNAAAAAAQRSQAKy0DABQJAAAlLCgqKBUpLyw1OklRV1ZcXFwkAgAEAwMAAAEAAAAAAAAAAAkuP1xcVkwTABU+VlZXXFxLH0BcXFxcQioYABQ7XFxcUA0eVFwZAAA0WEcoMSIOHlBQUVxNCwAAEEZOORIAAAUiUFhbW0seAAAAAA=="],"よかった。今は次にやること、急いで決めなくていいね。":["line-5a7bd4f5d8c89da8.mp3","AAATTzkARFZEAAAAACs5MisQAAAAAAAAAAAAAAAAAAAAL1xcXFxcXFZJJQAWMDQpVVxbWVxZTDlHGg4jMwANNTsyIQcAAAAtIR5DXFxcQE5YBxclR1FMS1JTMgASAAw7NztKU1FGQD1ETE0sAAAAAA=="],"教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。":["line-2e0dd98eb15c151b.mp3","AQAoPyIjJVZcXB0AR0IHD1xJXFYRABZUUlNXOFZWNCIoLEVcSBoAAAAAAAAAAAAAAAAAAAARWVxcXFxcWEQfGTRVT1ZbWjUFEyhZXFw1ICZZUktGMhUSABJcXFhBCAIOEz5GREtQPREAAAAAAAAAADhQWVhQWVpVNwxVWFlXSSkuMSdEXFxNLRYNAAAA"],"おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。":["line-46e8d8d5326ef017.mp3","AAAgEgAHGSYAACBSRz5ZQxUZQ0ZNW1lJIwYAAAAAAAAAAAAAAAAAEhsmABVcXFxcXEsZVlJAMi8eAAATRhIIEwAuPkAZJDkEABZRVldcXFxcXFxcXEwtAwAAAAAeF0dSW1cZAk5NJB1TLAAVUEMoJB5LOB4tGgAAQkhLVlNWWlJSUVBKPR4AAAAAAAAAAA=="],"それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？":["line-aa2ad2ab3c63a42c.mp3","AAAAAAAHDhgbRU46W1pWVFVTKgAAEyUcABRLSAQHQk9IQ0IsRUpHJSYoJ0tcUTUXAAAAAAAAAAAAAAAAAAAAABIwPy5DXFxcXEJcNQAVIhAACyhLVldPMBk4TVNVXFw1VVMPAAALT1RFDQAAABE7OjY1NDtEUlxcXFxcXFVCOTtHUFNOR0A0JBUAAA04R1FbXFpcWVtIBgAvNjc2Q01USyIAAAAA"],"今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。":["line-50f1f39a8f720c0c.mp3","AAAAAAAAAA0bXFxcXFxMQTsyNy0uM0hOS1JcXFxcSVo4DDAvLzI6RElKSUY/KQoAAAIBAAAAAAAQKFIuAwAANj8uAAAeUlxcXFxTUFBTXFtaWlxcWUxJRkVHPys9U1hXUjYHAAoJBgAAABYtAwEtGgAqU1ZNW08iFjZBTFFSUEUSAAAAAAAAO0pLRisCCyMxPjEtT1dGGwAAAAAAFDxBKwAAAAA="],"眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。":["line-70a988994aeae1d4.mp3","AAAYTFxcXFxcXE1ZWFBRSE9QVFNITlhYJ1VQFwAAAAAAGT1SVU48IwAAAAAAAAAAAAAAAjEyAAAZV1tYUy4KQFJVVVVNLgAWTlxTXFQ2AgsnUk1OUEZISEtKSkxHRUVPUU04BQAAAAAAAAAAAAAAAAAAAAAAAABGXFxcXFJMT1ZaXFlOPysRAAAAAAAAACZRXFxcXFtcTEo8IhEOS01RU1lXQVw9DFg/ABJOVxhBVk1TT0NDSkxPTklNUldNNRQAAAA="],"明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？":["line-d462e78307c1b499.mp3","AAAbITUkAEZcXFxcFyFcJiBcOTJCQDUIEztCT0dKVVBNWFNNJwQmQTo5QD4+Ozk4P0RBKUNJRE5LSCRJSjsnBwAAAAAAAAAAAAAAAAAAAAAAMFxRXFxOOy82Qk5SUkoqAwAAAAAAAAAAAAAAAAAAAAAKFTVcXFxcXFxcSQoAADlcPlwxBBkzJQIAIkpFPj4/OhEALyQBCSRGPhgvWlFKRh8tPjADABZLQiUAAAAAAAAACxY2SlpcXFxbUD86PzAVLywYPz4JEEBESUU/MjdPT1AwBAAAAAAAAAA="],"まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。":["line-747268f540bd9edb.mp3","AABOXFxOXFdcXEQMEwwAClEvAik4NisiGycsP1FSNAcAAAAAAAAAAAAAAAAzNRQUAwBDXFxTU1JSUlNYVEkdFCM7Nys8Tk5HPR0AAAAAGCsAEE9LM1xcXFlWVlxRCwo8U1xUU1FbVkUNDy1YVk1HIg4qRTI5TUcaDwAOUFRcXFxcV0sdAAAAABonHw4AAAAA"],"うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。":["line-11d1ec9d4f24e66a.mp3","AAArVVVcWEkgBAQfQ0UoBgAtPz9GQjEIDC87HgAAIC0XAT0+OEFDPT4yNCQGAAAASlVcXFZIOiQBAAAAAAAAAAAAAAAAAAAxTVVcXFxJXFxWVFVRQzs/ODpGUlZaQVFcRhsYBwA1XFpUT1JOUVRcXFxcXEcbCAAAAAAAAAAAAAAAAAAAAAAAAAAAAEJJU00+Pjo3ODMwLSodDRESMjY6PDgwJjE9REg8IQwZVVBPNQUILT9BPzcjEQAAAAAAAAAADAoADUJGGRcvF1xXFgM+XFkxAwA1R09TRCQQEUxcXFlVXFxcIxofNlxcWz4FAAAFHzMxKSUKAAAA"],"悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。":["line-ee20891117e89523.mp3","AAAYHjhcUEY2NQAST0wPABE8PENcXFlBAwADBAIAAAAAAAAjXFxcXFxYPkZIP0QlBSREIABDTFVWLhcwRgcAElEcEExcTQUAEllEWVxcSwcAAAAAAAAAAAAZHC0ACFxWJltEAhZUQwQcFAAPTkoTDFgpDVxWXFxYTUxMPAEAKFxGUFBJTVJXWlxLQT9MU0MlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],"今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。":["line-398f203f00c6df15.mp3","AAASRVxcXFxcUTUWABNcQgwOM0E9QkAoKCwCCiw+EDU1BQYtNRs0OysABQcHBAAAQVxcXFxcWk8qTUsOI0lJTlpOV1YOARZYOihQU1BSSEIzKjgECA8xTk84BzNTPkM+KiUaRkc9PEFKTUtBP0UwBQAAAA=="],"そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？":["line-1deb737928036cba.mp3","AAAJEhMOBAAAAAAAABQZIRAAAAAAAAYPIUM0XFwrLgMAPFA3BAAAGztASkhBMistQFFUTBoAAAAAAAAAAAAAAAAXFFxcXFtDEVJcXFxcXFw+Clg4CBVNXFxOPSgIAAAAAAA2UkVcPQUSTToFDSotIhocPFBTRysaACxCCgw8UFI3Lh8AAAAMNDg0NjIbAAAAAA=="],"来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？":["line-9ea102113d970efc.mp3","AAALEQAAXFQNABURPlJTNAIAP01OT1QrTkw4KzEpKVBPU01RVFhcUSwHAAAAAAAAAAAAAAAAAAAABh5ZXFxcXEQ4KlBcXFxNDw0VOQgAABpIMwAAFVxcRhkAAAAAAAAAAAAAAAAAAAATOzkDAAkfJgAfVFZXXFERTE9LPjxGV1xcVU9QVkkgAAAAAAAAAAAAAAAAAAAAAAAAAAocQ1xcUkg7PTs7QEVLUFVcXFxaTxQNKjchLDoOAA4vNTlAQi8EAAAA"],"ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。":["line-78b014096475c6be.mp3","AAAAAAAAAAEDBAAAAAQSAAAuXFxcXFwRXFokABYoGQASOUtJSkMEADdcU0daMwUAQlxEGQADAAAAAAAAAAA/XFxcXFwgXFxUWVlQPFlaGxY+KgAZOUZLSyxITzdICxVDNAIQT0dPUUc/QjU6MTI6RktQNgYAAAAAAAAAAAAAAAAAADBXT1xcUAYUTllWVFMgAChaXAoAAFRHIzNMUEgrDjhWPlxcOwMAAAAAAAAAAAAAAD5LOSEyFAAVQQ8AACZJQk5cVFlTVEQ4NDEvLjhARUtGQD46QEIsAgAAAA=="],"いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？":["line-f19df477de598ede.mp3","AAAnRFBcXFxMXCYhIy4cK1ZUXFEIACBcSlxTR0NVP0hNT1pcW0AMAAAAAAAAAAAAAAAAAAAAABtFXFxcT0Y5NUI1RUw/AxUAADVcV05FQkJKTzoCEzQ3AABIVj8RAAIAAAAAAAAAFRUAP1w8BitMIlxbDhFcP0Q5FQAhVU9OTEs4BxQ4IxkfTlNRJwAAAAA="],"頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。":["line-da1b3ab57f111c5d.mp3","Bw4PCwcAAAs4HgAmR0RVWlpXV1JRU1ZECRUuPC0mOD46ODgsBQAqQUJCNAhTUVZRQwgAAAAALUQ/RUdITU1NUU1NR0BGGQAAWVxcXE4qAgAKCw0NCQAAAAAcVlxcXEAWKVxTWFRSVVVMFwAAACtRSEhISU9LJAIAKzdAOT41BgAsPT03My0tKCozQlBTT0QyCwABAgMHBQAAACRcXFwnDVxcWFlTRy4ZAAIuTQYKMFtcXFZPNRQMGEZKS0tIVFkSDlA/BhVcXE1cPgkSRVE9XFxcUiIAMEpaSykvKzdUXFw7AwAAACpRVEw1AwAAAA=="],"いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？":["line-b042c26420f8464c.mp3","AAASNSIAAAAAAFlYUVJGQUZEHgMQJjxBMTE1Jk1NSkZCJjQ4OEJDQklPU087EQAAGggAJUtAN0lFM1BSSzouLDE8S1xcWlVKPB0AAAAAAAAAAAAAAAAAABBLXFxcXFxcGgkoQ1JFXFxcV00KE1JNWVw4DzxCCBBXXDEDAAA4Tj1JU0xGSEg+OC4RPEVISVVcXFg0DQAAAA=="],"気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？":["line-c1facaf56c95a55a.mp3","AAAAAAAAAAAAAAAAAAAAAAAfMVIiWVwlAD5UQylYVUg/NjY4NR8oJDtKXFxYQCwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9cXEpJTlFKSEZHPzQiAAcGAAAAAAAAACVQXFxcSkBGOlxcXFwjAhceN05EAxJcQRdQVDA8OVdcMwQAHD05ERVQXFxcQTQNAAAAAAAAAAAAAAAAAAAAAAAAAAAOFUtBV00DAFxcXFhYXFRNRTskAAAAAAAAAAAAAClcRjw2N01cXFxPDRUdP1VPUzpRWVxXXFwhDB9MSCsANDY5OEAzFB9GOBYZOVRSVFJFQEFGST8uBwAAAAAAAAAAAAAAAAAAAAAAAAA="],"緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。":["line-266594324cf81af8.mp3","AAAOFk1cXFwqAgAmW1tSNS4RAAxNXDY2LgUAAAArPTo3MywXFQAAAAAAGhM+HgBcXFxcXFIYCygAHztWQVRUREk6LygwSk9WUC07Pzk2MzQ+REtQUEg7HQAAAAAAAAAAAAAAAABDXBkdR1xIBwAAM0Q3Oz88NyYSBQAAAAAAAAAtSREAAAAAIlxcXFlDXEUEGlwpHThVFwJPW1pLOyMdFAAAAEdcXFxcVw8AAAAAO0lNRTIfAC5ITVtbQScNA0dMS09TVlFJJQAAAAAaMzInGwoAAAA="],"先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？":["line-baf530a8404648fd.mp3","AAAABU05AyhcXFxSDlxcDExcXFUYGShCQ0FCL0VWWEo1Py0XNEAgOkEyFQAAAAAAAAAADh4kPFxcVBoEUFNUTDZQTjoTBwAQQz9KVExRSzoKFk9cXExEPzgxMzAzNjQsGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAALJggAGUsoRlxXUlQwESlbXFxcXFtSTVFMJjZWUFRVQkA+OjUvHjI4BgAbOj5HRCYAAAAA"],"誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？":["line-baadbea9302ef9c2.mp3","AAAAKFZQTEdCDhEqOAkINxoAFSE5QUAxBjU4EAAAEFVcXFw6HgAAAAAAAAAAAAAAAAQWLSg5Qj5AOjE+TjI8NSk4JgInPSkAAA4wLi4tKjEwNEFMWEgxBAAAAAAAAAAAAwUEAAAAAAAiTVtXTUVEOyoXHgANTVxcXFxcXFxcXFxcXFxaW1pYQQhBSA0SQFQ/SUY4PE40BUFFTlZaV1xXCQBcUhUNSj0BEExRSDIUAAAAG1EyCAAAADlLRlJJOBEAAAAA"],"人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。":["line-3b90ebf67762e5f6.mp3","AAANBwAVWVxcXFxcXFdWWjgGNjMCDSM+NT0pGDQ3BhEiLiEwPEJLUU1LRjgiITVESD80Ox8RESkeAAAAMTdMSUBJMjcuKi45Q0E5JAUAAAAAAAAAAAAAAAAAAAANHT5cXFxcXFxcXFsiGDZcV0wwGh8SACNIJiMdPQ43UFBcW1pRS0QxABRCPiRKVkRNS0s/NTUzLjQ+LkIuDCAbHCUnIxwVBwAAAA=="],"自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。":["line-299ea5278da58d73.mp3","AAANLD00NDYyQ1hcXFpNXFxZLTc5K0cwU1xcXE5QRVxRHRc3QDdcXFxEBwQIBwMAAAAAAAAAAEFAP1xcXEMHAA06OzkxJiIjLCAADB49HxI3VFxcS1dYNSxAO0FBQkJLRhQQBAAaPDY1PkFLSEZMS1Q3AwAAAAAAAAAAAAAAAAAAAA41UlVbXFw3AxAuNQcRRz1DWVQcTTUNEQAgTDghOzozMCwmKQ0IFiAiDgk7REQ3BAcyNDAkCCMxLC8yMjEuIg8AAAA="],"今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？":["line-8885d92e442ff79b.mp3","AAATGVVbXFVPQDUkAAArQk9KTEEFAE1QUFM5FhcsP087BAAAODQ6Qi8xMz5OUVxcUy0CAAAAAAAAAAAAAAAAAAAACRhEXEpcXFxcXFxWTlFBOQUAQktaVlxcXFI3BRYIAAlGTU5LUFJTTllKUlQtAQAAAAAAAAAAAAAFJ1BcXFpcXFxaLQIVPVlcVk5HDgAhO1lRKxcWBAA0OQESVy4FF0AVJjwtAAwoOjo8QUAAAC5PTjEEABNRXFAbAAAA"],"無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。":["line-138a01284eec4082.mp3","AAA4XFxcXFxcXFxcXFU1AhZBTD1GV1pQPiw+U1xUTB8TFEJYTkAdGhNLVEY3AAoMAAAbQ0dQUUtPQT5JTEtKFwAAAAAAAAAAAAAAAAAAACAmAAlcXBNRXFlRUk1MPx8AAAAAAAAACCpCWFtUWVkzBA4FAA43PDY0IyAvLhUTSVZSRx0BSFBcTkc7JB0wMzg8Oh0SQEM/OicNEzopFAkAAAA="],"気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？":["line-273363eb56779806.mp3","AAAAAAAAAAQZHlFXVkcEN0g6MlxTUFxcXCgGLyMAJVFaXFpZWlcoERpQVFZQSElITUVERD1DQ1VcXEgTAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABseRlhaS0lDPT0IHFxcXFxcXFxHEEJPTVVcWFRPS0k/Kzc9RjgFCDpcFkFTR0I8CxgUHwASLisuIwwAADlUVUIPAAA="],"おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？":["line-6fba5975405f9510.mp3","AAAXPj8GCh4KCjU/MDc4IA8gOTg6NSwiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1XFxYPVxWMRNFUk5QWlVYXFxbXFQlOFRZXFhULB8bQ1xKS0JEQDcoEgAAAAAAAAAAGzpcMgcAJFM5NzwOAE1bXFtTNSUuJilOSTw5KAAAAAAAAAAAAAAAAAAAAC5JCzNJEUBOExEqXFxcXFxXQQwjQBgCGA9CU084AwpXXFdZVVpUSEZCMgYAAAAAAAAAB0pcXFxcXFZQRB1FXEYLAB5ATzJUTk1HSlNUOAQMRERDOx4AAAA="],"今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？":["line-5674c901955cb3c9.mp3","AAALG0VcXFxXVVhcV1xcW0UKAhlTXFxWMQJFXFxcXCwZLgwAEDpIQU9RU1NFFgAjCAAWNicAAAAkRURIRC88NUNEREc/Kw0AAAAAAAAAAAAAAAAAAABMXFxcWE0UAA4aVEE8NTQ3ODg4FwAAAA1LWVpSQC8RAAAAAAAAAAITEVpcXFxSNwMLRT07QUhKTlAvHh0AADdPLycdAAAOFzs+Qh8LQkpLTlBOUCMYKwAvXBcAIEBITE9SME5MSz0LAAAA"],"休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。":["line-080860a5124ae579.mp3","AAArWFxQJBITQFxcXFxDDBcaFwAAABU2OA8AFTRRTUlDNggAGixcXElFXA8VUi8HL1xbW1pcXFYkAgAAOE9JUVZWWEw+IwAAAAAAAAAAAAAAAAAAAA8AAFxcFRJcXA4JEVRYVkcOBhFLSklPUlZXVlNcWExIR0xQVDAOT1BIMRwAAAAqUFchBy1SUlNPRE1NS09TXFdKLg4JCEFNU05GGwAAAAA="],"うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？":["line-2bd93d92d6fbae1c.mp3","AAAJUFxcXFxcPCYPAAAAAAAAAAAAAAAmXEdCQTMwXFxcXFxLJSJcXFxcSlxVJiwnPUpHPy4DAAAAABErMjkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABNXFxMDhY/RjgkEBAAACJIXFxcXFxKKxgAJDYLABMRAAA0NxYAAA86JAAADDU7Nw8AAAAaNCYYAAAAAAAAAAAAAAAEAis6RksxAAszRkFMRCcyOypWXFg6CAAhPkBHTVVXTj8SAClTFwAAMEY3IhIAAAAARVMoAAALKkkTMFJQSUlFPBgAAAANJDk7NT9ETTsaAAAA"],"いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？":["line-bb7acc594f7eb46c.mp3","AAMtIAAAFk9HFVpcXFg9AxMjTFVKJAkRXCgACBsjABEzRFJPSygPP1McFEJUVlRVUDwKCTAsABA+FAAXMi8zJwIAFSlARUZFJTo9RUhFREA/SVdaVVRKMRUAAAMEBAUDAAAAABdVXFxcT0A2JxQRQFwlL1xcXFw8XBsAF1BcXFlXOVlbRlxNGhRKWFZcTzkDDTgMAC1EQT88NTtDNDdHSkk5GAAAAA=="],"まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。":["line-b229d0deda48e175.mp3","AAAAJENVIRFWT0hANzw4UVxcXFxSST8IFjQ9PkI4CAANPSMzIAANKzYsHAABAAAADDAQGENVHjlZVVVFQD0iEwAIRklaXFxcXDAGAAARRTQaAAACBAQEAAAATFxMMk0ZGk48BA8IABZXRU1TUlVSRyEFBQAACjo2AR1RXFxcWk4xT1kiS0VJRkRITlFcW1xcTklFPRwAAAAAAAAAAAAAAA=="],"うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。":["line-4ce8650b781fc0b3.mp3","AAAuW1xcXFo6EQADAE5YXFxcXFxcPBkDCVxcOFxcW1xKNx8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgsLUVhQMxofUlVXU1FRS0lHUQoAAAAaWEs3PEhRWlZMOSITAAAADBQHAAAUPVhVS0ArHC82AQUaIgAACkNGR05MQTgVAAALH09YQRETMC4BBgoHAAIxLiI+XFxaVkUvLSsoLgc="],"よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。":["line-7c27c138fe82c212.mp3","AAAlWFtUU1tWLSkWAA9ILxRJVltEQTE9PTo/S1VaXFdTUk9CGQAAAAAAAAAAABRCXFxcNgAAHTdCXFROXCwOXDNcXBMLAFxcV1ZXNhIlSVxcXCwBQU5EPR4AACJBPzw4NTc5QEZAOy4eCQoAClZcChcfABARSUpKNwAQU05ABQAQTUAAAAAAERUUBwAAAA=="],"緊張したまま始めてもいいよ。ここから小さく拍手してるね。":["line-b80e7a9f83f15fdb.mp3","AAALFEtcXFEoBBNBXFhTOxoAFElIU1BQUFZSRTAxVioTVFxcVi4GD1FQW1xQR0ZHS1RcWFxTV1xZOggAAAAAAAAAAAAAAAAAAAAAAAwcKQEGKQwAGjxBQEk+AQAcJVxcQhUiVDgEGUI5K0Q8DRZQNR4rVzkiBwA+SilAQkZQXFxcNQcAAAA="],"うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？":["line-88767d4ea9e29b7a.mp3","AAAyXFxcXEomHCVATlNRUCUbADYzAwpELEIrAB08PDk9SStHRSEAGzQzLh0AAAQAAAAAAAAABAxcXFxTFVZZCwAIM0tPUk5GJAItMgopXDdcXFxZXC4MXFwSAD86Ijs2KAgISjYGDEA0OTQvLyYPSEtKSz0aAx8VACs3ORwAAAAA"],"そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。":["line-78e84e2f2afed3f9.mp3","AAAMHCFJMgQAAAAAGiQVAAAAAAAAAAAAAAAAAAAAAAwlUVxcXEAdJFZMIkNcW1xcXFw6Aio8BQAhPDk3MjMvEgAYJwwjODgjFRoMAAAMTU5PQzkfAAApNDI7SEAYEjRMRT0ZABsOESEiIyQnKyofAgAAAAAAAAAAAAAAAE1cXFwlGhYAB1NcKCAyMygzNjg3MxUKDQYpLS4wKQwAAAAAAAAAAAAABhBHSlxZFwAuXFxcXFZUUU5DMhkCAAAACAsAFlxcXFwSAAcfKgADEiYAAA8uOQ8AAAAAABQqJBMA"],"聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。":["line-8f57f5d3ede64c9d.mp3","AAAOGx4AHEBPQQkzXC4CK1wpBBRSPVxcKwAARVxcUQUAL0ouWlYYG0g7AwAPNjguIxoAAAAAAAAAAAAAAAAAAAAAAAAAPlxcXFRXTEVANAMAGT0ZACpaXFxXVyxHW1hYUEQhHQABMkNQTktJQBkDBQAAAAAAAERcXFxSIx4AADVcSx8bMz8KABQmNhY+SAU0VCQAP1VZXFNPRU1QT1NVWFVTUUMLAAAAAAAAAAAA"],"アンコール、ありがとう！　じゃあ、もう一回いくよ！":["line-89394e9d2e24d494.mp3","AAAzVFJIPgwAFD1cXFxUQ1hPIwQAAAAANT5JSDVbRQUARVxcXFxUPB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAFDNcTElCSE1cXD0JABM6TUYmAhQ7VU1HPkVBJwAAAAA="],"楽しんでくれたんだね。わたしも、すっごく楽しかった！":["line-ea9f11139cac0d14.mp3","AAASQ1xcXFxcXCooLk1UW1lHTR4HHTpJTFQ2BABLSz06Qy1CQkJKTEtRUkw+DAAAAAAAAQAAAAAAAAAAEj02AgBJXEMjGh05SU5bXFxcRxkREUs7BgAAAAAyVlwLFlw1AyI/SUVSVkcaKRUAOUtEBgAAAA5KRSoPAAAA"],"声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！":["line-5203126711e7f3cb.mp3","AAAAAAAAAB8uQ1xcXEUsFgAAAAAAAAAAAAAIEj88EktcXFU2CQ06NBwqKSkpLDVCTjgQAAAAAAAAAAAAO0Y3HxwbKTlAQE1QUldVRz83QURNSDYGPktBBQAgNgQFNT45QyQCAENWVD8NAAECAwQCAAASWVhcURxcXBkATlxcXFxcUw8AAAA="],"来てくれてありがとう！　今日は何を話そっか？":["line-9efc0b323c48b974.mp3","AAAAAAAAAAAAEQcgXA0SM05QERJFPkJNQFtcHFxcXFxSPSgXAAAAAAAAAAAAAAALGlJWU0s3LSg2REFJREtAJTo2OTcVCzwcAAATLjQ3QVxcJgEAAAA="],"はじめまして！　れおなだよ。会えてうれしいな。":["line-fb1d2857c97e105b.mp3","AAADEisqBAYUMj1MRD88RE9PIhoHBlxMEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmS1xcXFxPREQ5JBUtKzA7WFxYFQAAAAAAAAAAAAAAAAAAAEtcTlhRJwAVNi4mLDVUXDIRH1JcXFxQSFFFNA8AAAA="],"じゃあ、一緒にハート作ろっか。せーの！":["line-274822da5b148f3a.mp3","AAAIKVxcXFxcOgUAAAAAAAAAAABIPiUhIUFLU1VKLSE2Q0YmAAdPNQceIAAUTEFcSAoAAAAAD0RcWC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABQcOJURWWE1OTz9IXFxcXDcOAAAA"],"おかえり！　また会えたね。今日はどんな一日だった？":["line-6357f197d423e161.mp3","AAAQEAQAAB4yODw6Oz05DFxcURcCAAAAAAAAAAAACicAFlxPCQ8/U1xaRgcAWVVOW1JMT1UtCgAAAAAAAAAAAAAAAAAAEA9XXFxcWVRIEilWVlNcXFdWWFYoFDlQU1NGCR5KJE5NPgQAAD9cXFlAFAAAAA=="],"うんうん。もう少し聞かせて？":["line-230662ad1873d639.mp3","AAAAAQAAAwQAAAAACwAAXFxcXDUnAAEACk9cTzgYAAAAAAQDAAIEBAoFAAAGAAAAAAAAAAAAAAAEBAIDAAAAAAAkXFxcXFwtFiIEEyRIKCQqRBEAHRQAGygtDRYXOAcAAEhUXEILAAAAAAEAAAA="],"やっほー。ねえねえ、今日なにしてたの？":["line-9798338de2ff9e09.mp3","AAAoOywTCwgLDCVNWFhZSzg2EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwYHBQAAAABQXFxcXFxcWlxcVAsaIVtcXE5MVVlIUFEsHwENPjcBKTEyOEFARUczDgAAAA=="],"来てくれたんだ。ふふ、ちょっとおしゃべりしよ。":["line-255ed4d9d41f2d8c.mp3","AAAUFkAZXFoND1VASTMEKlBJREk5QlJTTVZJJQMAAAAAAAAAAAAAAABXXCsaXDUEAAAAAAwbIycfEgIAACRcRwoAEFRLUVEyJVxcM1haPVVTJigmQk1ST1NcXFxaXFIXBwAAAAA="],"おはよー。もう朝ごはん食べた？":["line-18b4d8f09b324788.mp3","AAAnPjgzMjpESVhTUVNWWFVXUEQ2GgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMXFxRSUUqGlBWPVxcPTxcWlEiFzlMIkVHIAALLz9cXFwnBwAAAA=="],"おはよう！　朝から会えると、なんかいいね。":["line-17383e41a2d95abb.mp3","AAArRTA0Sk1JUVJcXBIDAAAAAAAAAAAAAC1cLyBcXA0XXFxUWFZbXFZYWVxEXFwaAwAzSlJVXFxbRTAWAAAAAAAAAAAAAAAAACE0MQMAOk8kAjtQW1xXWk1OVE9AIwIAAAA="],"おかえり！　ね、今日のおみやげ話ある？":["line-36217817cb914aec.mp3","AAAuJAAAFjNRWlZUW1xcLFxcXFxJLRYAAAAAAAAAAAAAAEVSRh8AAAAAABdcXFxcUkFEQSwdNDc5Oz9JVFI/DDVQNxwtPio1RD0fGxQxPTw3JRM1P0ZONxAAAAA="],"あ、また会えた。おかえりー！":["line-a3e2d281d0e2ce56.mp3","AAA0XDslAAcFAQAAHEQ3DAA1R01WXFxaEQI/VEAmAQAAAAAAAAAAADoSAAAkNTtAQD1CN1xcXFk/FAAAAAA="],"おなかすいたね。今なら、北極何杯いけるかな？":["line-6c631ef2560d8dea.mp3","AAAiQT07QEMlABI1UkoUEhA3XFxcTxkCEEtLR05PUFNYVFNXVlZDEQMAAAAAAAAAAAAAAAAAAAAAAAAASlxcXFxRTVNaUFRCU1xbNhIvUi0DAAANXE0IABlbVFRXVldcXFxcV1hcVzgEBi1NQENCBwAoNzU7PkFDREpRV0gfBQAAAAAAAAAAAAAA"],"パンとごはん、今の気分はどっち？":["line-3a8a9dbbb3c24425.mp3","AAANV1xcXE0NOU0fOFpOREQ4MSQSAAAAAAAAEVlcXFxNTUkQGB1ROk9DOzQ1JBI1PgUAAAAdM1ZPFQAAAAA="],"パンいいねえ。ちぎったときの、ふわってする感じ、好き。":["line-f0e5f8bdc474012d.mp3","AAAbOVNaXFxZSDwSADdRXFxcXFxRUFRRTElIRzMaAAAAAAAAAAAAAAAACCIwSg5ZXBcBEFw1BiQwBQgLKjQ4MyUUAAAACRtOSVxcNAIADzQcEBAjGikjABokKzEyLQ0KMCkYAAABCQoUOAUAHlFBDwAAAA=="],"パンかあ。焼きたてだったら、ひと口ちょうだい。":["line-968431e9c1df4a70.mp3","AAAOI0VSU0dRKQoADyk/QkRARUlOWFxcXCECAAAAAAAAAAAAAAAAAAAADC4sEwAYEQApUT0JKFxUVlxcTQ0AAAAtQkI4T1xcXFwaAAAAAAAAAAYAADlWKAURAAAUMBoAFzxDQUE4FEdNWlxSLQAAAAA="],"ごはんかあ。おにぎりにするなら、具はなににする？":["line-3f38682bcd84ce39.mp3","AAAGUlw4KTBXWE01DAgdPzUuU1xcXCkBAAAAAAAAAAAAAAAAAAAAAAAAAAA0R1hcWz1cXENcXFxcSxMMKjdJTEdFPjo6PEZJGwAAAAAAAAAABz9WW1dHPENGR1JZWFhXVUYPCiUyRlNSTSUAAAAA"],"いいね！　炊きたてだと、おかわりしたくなるよね。":["line-f67ee6eef412839c.mp3","AAApRFxcXFxcVk9SU1JOKQEcMR0NDgRAXDgYXEdAXE8PE1JTNgoVMQUAJFNYTFdcTURWRSMWBEVIEhE4OjtAQjxFRkRDPTkzO0NJUVFQTEcxDgAAAA=="],"いってらっしゃい！　あっ、忘れもの大丈夫？":["line-8652b9f1072a094c.mp3","AAABAAAAAAAJRT88SDMmGRQSEj48OzctFwAAAAAAAAAAAFVGMgsAAAAAAAAALDgkKCQoPEhcTlRXXFRcXFw+W1xcTyI4XFwwKkA+OicEAAA="],"気をつけてね。帰ったら、どんな日だったか聞かせて。":["line-b3f69c4b25664ced.mp3","AAAMEklcWFQXBA4IE1FGDgtIQ0JLSkpOSUpGPR8AAAAAAAAAAAAAAAAZUFxcTQYACFVSQ1BcXFxDEQAAAAAAAAAAABNcXFxcVlRLLRIRLS9cTQoAHDkDEzgXEhwLCEVADxBHIAAPU1dTTTIKAAAA"],"小さいハートにしよっか。指、こうやって。せーのっ！":["line-53477a56905c6678.mp3","AAAOHlxZWz8PIFxcXEwzNltcRgsRU09PSUsnKSs0V1xTQBIAAAAfXFxEAQAAAAAAAAAAAAYMUTAHST8oBQAAAAAAAAAAABpDUFRXXFksAAAAB1xcNwAAAAAAAAAAAQQLRlBTUkRQVE5NMQAAAAA="],"じゃあピース！　あ、そっちの手？　ふふ、一緒になった。":["line-d86b20a3a4509faf.mp3","AAARQEE0CgAVXFxUTR0OCS1OSkdTV0klBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH0FHNhMSLVwbFjNcXFstE00+IwMAAAAAAAAAAAAAKFtPEiNcWkIXAABBUTIzJ1dcXFxcXFxNDgMAWj0IAAIHCQsAAAA="],"えー、ほんと？　もう一回言って。ふふ。":["line-4e567f7fa6fc1d05.mp3","AAADAAAAAAAAAAAAAB5KSUtXW1pTMB4bSVxZXFwoAxVXXFxcGgYAAAAAAAAAAAAAAAAzUVpcXEYIAAAZWVxcVlxXFwAAAD9cRy8eDgIAAAAAAAALElw8G0NcQgsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="],"ちょっと待って、今のは照れるって。ありがと。":["line-e3b5958c0f014d0f.mp3","AAAAAgIAAAABAAARIkIIAz9SWlFADgQADjMiDgAAAAAATlxcXFxcXFxUUVBEDBQ1XElcXEI8UzEEAAAAKTQXAgAAAAAAAAAAAAAAAAAAAAAAACxAMVw4DUo+BgIcOxoAAAAAAAAAAAA="],"雨なんだ。傘に当たる音って、ちょっと聞いちゃわない？":["line-26d56f86826d239a.mp3","AAAeP1xcWFxcXFxcXFNJREZDQi5DXFxIGwUODAUAAAAAJDs9FhJQU1dVWFpXMgQhWVZCWVZOSyQCElFOFwAAAAAAAEBcXDoEDAgDAAAAJC9NKgAAABZCLgAPHxQ2SiYADylMSElLRUBCQTk8QUM/HAAAAA=="],"そっちは雨？　帰ったら、あったかいの飲も。":["line-e49a525fa5b5f843.mp3","AQAIEU1QCgcLM1xYV1lOCwcHWlxcXFtbWllVLwwDAgMAAwQFEyBcXFwuBwQCEUdOO1lbXFw3CkZRDgUCUTYIFUNPS01NTkdCS0pIS0xPWVIwCAYFAA=="],"お誕生日おめでとう！　ね、ケーキの最初のひと口はどこにする？":["line-dfcc422f2951d99f.mp3","AAApOQcASVpcWFw0SFxcXD0sU0M6O0BJQ0MhVFQzBwBXXFlPST8nAAAAAAAAAAAAAAAAAAAAAAAAAAA2XFxHCgAAAAAAEklcXDICF0RYS0IpERlWWFdDIjlQQ0xJHBkAO0gFK0kJByY/ODswEkg5BRJcWFxcPRISMD87R0xFFwA="],"今日は主役だね。せーの、おめでとー！":["line-e3346cd4e03e462f.mp3","AAANHlxcXEw8IDA6KU9VXEAFJEg7XFNGQVBNRTofBAAAAAAAAAAAAAAAAAAAAAwVGVJZUU1TT0tDOj5NXFhJST0nAQAAAAA5TkVBSz0cRkYLAAtVWVxcXFxUIAAAAA=="],"気づいてくれたの？　えへへ、どこが好き？":["line-f5415f12d87fed7e.mp3","AAAMFVFIFTBcXFwiQlESG1xKVBUSRDw1QEtcSBEAAAAAAAAAAAAAAAAAAAAAAAAAAFJFHCBXWTwyUFxcXFdGHS9XFxhCPQ04VjUUDw0ABxBcT0IVAAAAAA=="],"ありがと。そう言われると、くるって回りたくなるね。":["line-89bc6e35fa92e13b.mp3","AAAcXFxcQh5WThAAIzwnAAAAAAAAAAAAAAAIBxNDXFtcWVw2XFw0TlM4SkgLAAAIVVxcW0cpBAAAAAAAABhZUVxRCAAISUZMQztBREJNPAQrQxgALD9APTxBLDIxNDY9Qj4sCQAAAA=="],"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。":["line-a8f97ea4949eb5b9.mp3","AAAZEjoEAA1GUEdFVFxcXFxcRSEAAAAAAAAAAD5cXFxcXFxYTElEQEFEQyEOO1JSTUxQVFdOFR1EMSAXACk5LjAzEQw7QDo2JRExJyUqLzg/Qi8HAQAAAAAAAAAQLFxcXFRNVVxcN1xKHBE4VD1OWVERMFIjQlBQWTsCAAAyRTc+SExJRTomDxInTFJPOR4gBwtKNwk9RgYmS0lORhkHPDczMjEyNTk6MycIAAAA"],"今日は来てくれてありがとう。":["line-b214cde16eba6755.mp3","AAAOD1NcXFlYPAASFQAOUhkKOUMxQSQAAD1APTc1XD0zXFgSAA5cWlJFPi4SAAAA"],"すごく嬉しいです。":["line-a34473ac0e3c5bbe.mp3","AAAGDRM+HRBcXBMHG0RTWVxcNk9TUCcmH0xaWzU3UFNPSC0WDwgAAAA="],"遊びにおいでね。":["line-d23daca78457054d.mp3","AAAdLh0ZGUclNFlcXFtcWVZZXDJUWE9UUj4VAAAAAA=="],"元気出して！ 頑張るの！":["line-05ac70881daf0032.mp3","AAAUN0hHOhoAFycyH086KiQQAC9GOz06MyMKAAAAAAAAAAAAAAAAAAAAABRFSU5cXFxcXFxcNlBHSUE6QkNGPCIAAAAA"],"頑張って、頑張って！":["line-5a108e6c60c6876f.mp3","AAAAAAAAAEFcXFNKPSxcXE8SAAAMWlY/HQQAECJPSTc5UVxJCAAAN1NJPSMAAAAAAAAA"],"じゃあね、頑張ってね。":["line-8b2955eb77c616d5.mp3","AAAJLlFMS01KTFRbShxDXFxcXFBbXE4IAAAWQUFLT1ZaUjoQAAAAAAAA"],"いつもありがとう。":["line-f6b6fcf5c664a752.mp3","AAAAAAAAHRMAAAMkSkpHRUE8Njg6PFxKHFhaEAIJXFxcXFFCMRQHAAAA"],"そういうところがすごい好き。":["line-613edd27958cf1b2.mp3","AAACBgtCSlFZWVxcXDsJOFQWAE1YUlRKKj9LPDokDw8NRycFTFxcXFofFRcQAAcgPDAGAAAA"],"普通に好き。":["line-6a4fabf5b217e927.mp3","AAAAAAAAAAAEF1wgBQ0eQVxcXFxcWlxUJhwcAQAPQEoeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="],"どこが好きですか？":["line-07166c00e658c972.mp3","AAAhXEIIE1xcFDhcSTEVDxEAEChDGVU+FQsKABElMjpMMgYAAAA="],"いいの？":["line-5987de777cfc3919.mp3","AAAjSlxcWlNINzhASkARAAAAAAAAAA=="],"分かった？":["line-81a961f422f6f4be.mp3","AAAAAAAAABxcFAAgXDIFAAAAMCQ1XFoRAAAAAA=="],"まず花粉をどうにかした方がいいと思う。":["line-2d3a5fde693ab417.mp3","AAAfMkJOMAwaNiwAHzA/KBANXFxcXFhXW08wQ1lcXFxcWRoXMDgiGwAGOS4TJjEzKQkjKi42OkNCEAc4PTw6Ojk7PDkuHQAAAAA="],"これは重大なことですよ。":["line-04f5d661953efa8c.mp3","AAAbGU5YM1dTR0ZSU0EhAg0kSFxcXE0cXFxTSURHSiMIOUALAD5cOUtcShIKDDxUTT4/OTIpEgAAAA=="],"ありがとう。":["line-1371acaabfe8836d.mp3","AAAGN0FMVVI4Wk9KLwhcXFw1CgBBVVlcW1hZWEIrCgIAAAAA"],"すごい真面目で、すごいなって思います。":["line-b9f548fa4f9f6744.mp3","AAAJDhVAJxdcXFxcUFJWVDkXQ09VTk1KNydcXFsxBAAAAAAAAAAAAAMHNiEKVFxWTUtLTUw9CQAAB0IcADc1Oz8/Ozo4Oz5VXFxHFRYQCgAAAAA="],"超長く来てくれるし、たまに関係者席にいたりもするし、なんかずっと変わらない愛をくれるので、すごい嬉しいです。いつもありがとう。":["line-2aa86e1b604456b2.mp3","AAAaK1xcXFxcEB4+WFJcXERbXDYWWkwbHxINWyUWUUNcXE9cSyAgGVFcXFs1FgIAAAAAGTVIS1RLSE42Bh5BUEg8Eg5GWUEcR1IfDkkaEz9NTEJHQBQtXE1TT0pKOxsVQjdNRR0YHStMV0ovFwAAAAAAAAAAAAAsT0ghGjNCGhE5RhkCABNJChYjR1xMXFxSXFVOU1pbW1dJBxhcXFxcXFxRLgoWQTxZW01RWUtJRUAhOEdDOCQAAAAAAAAPExlTDlxcXFxOPkFJMBwfHUZNHS81LQ4GAwAAAAAAAAAAAAAAAAAAAAAAAAAAODoAAAEOLEFBMi0nJScmEEVBCzxILAEAAEE/NzYtGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAUKCwwOFhcqLiorISMbDgwDBAMCAAAA"],"ちゃんと推してくれるところとか、褒めてくれるところとか、そういうところがすごい好き。普通に好き。いつもありがとう。":["line-99072fdc2ef9fb2c.mp3","AAAeL1JKWFYhABBSUi4FAFVPOyUARjMFEUk9TEczTx8PRyYAF1xQWEoAIkkaABgzRUdNUEEtDAAAAAAAAAADXFxcXFwQDVEvABBcSlxcV1wpEEYyAC9cQVhIBg4/IAANM0xNTE4+FgAAAAAAChU2XFxcXFxcGhNcIRpBXEtbPSJPQh4fHFxNRVxcXFMmIx0KABhcWD0XAAYEAAAAAAAAAAAAAAAAAAAAAAAACUUPAAQXLUlHSU1LUDgSEiMkAAAKLFFZXEYGAAAAAAAAAAAAAAAAAAAAAAAAAEk5AwUURU9IPDk7PDRMNkRHLQEARU9MRj4fDQMAAAA="],"たまに好きかどうか心配になるけど、でもたくさん会えるから好きなのかなって思った。でも好き、好きだよ。":["line-ae8ea414b82c1dd5.mp3","AAAAAAAAACNPT1xcW1dRQCwhARdOKwAiXFwRWFxZMAQrRS89MlRSSA8uXFNMUFRTUk9KOE4YCzZDIho7OzQcAAAAAAAAAAdJUFxaUEYbDjctEiMbEVxbT1FUUlxWR0QFGks7Tj4mFBwADkw+SEo6QCUNOUNJTkc2CQAATFZXUlBJQxsAAAAzKw4AAAAAAAAAAAAAAAAARVxcXFxcWTwYGBIAGUlcLgAAAAAAAAAGFh0XU1weWllXXFxcUy0AAAA="],"勉強とか、お仕事とか、なんかいろいろ大変なこととかあると思うけど、見て！ このニキビみたいなのが両方左右対称にできた私を見て！ 元気出して！ 頑張るの！":["line-40a76bd0f3e69eeb.mp3","AABLXFxMXCsRTFxcWhIBVzQCEUNCQh4AADxJOjhNE1RRDzUxBCIwBgATOERGPSwVLzUvDx8pOCxLXFwsUUIHGkpcUERBQjE9LxlQLxM8GAw2ABc2PDIWPA4hNic1NTooABgnCVxcQxcAAAAAAAAlS1wPAFxcXFxNMAMAAAAAAAAAAAAAAAAACBYxRklMSUNQVVxYEAAEVFxSNVVYUkZGPiwHCTk6PT5AQkQ/NzEzMSsZIUBRUVJNORdGTE5STzgOF1xcWDwSETNaXFpcXFE7BwksOUlESSUkIlROS09USyNCTgQQAABAOiQyLgkOPjIYIx5QXFNHVFA9CgBXU0IUAAAAAAAAAAAAR1xaViIKTkFBXEAfKhcATVAmBAAAAAAAAAAAAC9CS0pWUEdcXFZcVFRcXFxbEwAAAA=="],"いろいろ解決しなくてはいけないことはたくさんあるけど、まず花粉をどうにかした方がいいと思う。":["line-e286d26d362cdabe.mp3","AABEUVVcXFxcXFxcSwgdIFlcTAwaVikNKVEvKBlGSVEoDgkACkVDPT04KQMLMUg8PkhGLgI1RwcgXFVcUCYFGB4HDxAHBSdFQ0A8Tlw1SAgROT4MQ1dbUiAAAAAAAQEAAAAAP01JEkhABhwgMDIXDUFbWFlcXFgwRFxcXFxZUhcVSUEeEQBJQjYoTFNMKSVAPjg+UT4KGUxLRkNLTVBWUS8GAAAA"],"いいの？ 嫌だったらずっと好きでいて。分かった？":["line-901f8774782e543d.mp3","AAAAAAAmNjxASFhXXFJMRTENAAAAGExcXFxaIVxcPQsADVxWP1NDGChcRwkAAA1QTi8WFAANMUEZTkZNTBUAN1ZZWTcIAAAAAAAAAAAAAAAAAAAAAAAITkoKFVxcGQMAAB9KUlxcMwUAAAA="],"これはね、これは重大なことですよ。あなたは今、なんでこんなに追い詰められてると思いますか？":["line-2efa217c745240b1.mp3","AAAXFCBBPD1BRU5RTEtLUVlaW00jAAAAAAAAAAAAAAAAAAAAACQTMEBISkdGT0gcESJXXFxcMlxcXFNLWzIhTDYRXFpMXFoUDyFRXFxcPwUAAAAAAAAAAAAAAAAAAAAoRT8/TEwmADtUTD1LUEVLST9EREc8JAUAAAADOUpTXFpcXEdcOgkUN1dRUE5VUkxQQhUAPFBcUxQFDThLSVJHVFxWU1s2AkVcOUtACw9CRj5AQ0RDSUhNSktDFwUEABQoGw=="],"すごい真面目で、すごいなって思います。これからも、この健気さ、いい感じなところを大事にしてね。":["line-fd64c80ae2280456.mp3","AAAAAAAAAAAAAAAAAAAAAAAGCBEaPhwLQ1xcXFxbVVBMSTUQHkJPUU9KJ0dVV1xYTzggAAAAAAAAAAAAAAAAAAAAAAANFks4ClxcXFtRXFxYSAsAAAs6NjY7PTo6NzU6Ni4uJQwDAQAAAAAAAAAAAAAAAAAAAAAAACQ7XFxXCwA+WFBTTFRbW1xcXFxJIgIAAAAAAAAAAA4lQEJER0RHRzYEAAAAAAAAAAAAAAAAABI0V1xcVE0oRFxcFg4qR1BXUDUIAAAAAAAAAAAAAA86M1JcIwAgNkZIUlIkKD5WTUUrADY2AQAWU0lYV1RcXFxLFUNFQEVJExU4VlxRQSIZAAAjNzVBU1RQNAAAAA=="],"今日は来てくれてありがとう。今日ね、なんかライブとかチェキ会とかね、なかなか、あの、来てくれないから、今日、今日会えたっていう日で、今日会えたっていう感じでね、すごく嬉しいです。ありがとう。またね、チェキ遊びにおいでね。":["line-c6c7799bf66a1a79.mp3","AAANGk5cXFxcSDQFABYAAlc+CRpSU1w5AgBPVjYHDkY+UDwYWkkHAA5LT1taTi0DAAAAAAAAAAAAAAAAAAAABhdHXFxcWVhcV0hCVVhHCipKRVtcXFwnXFkYXEYhRk0HFT5ACB8VAAAjXFxcTQVYXAcbTE5KTFJWUU1CQEs0AB5NS1FUNgYXR0xJNAEACQgHCAcBAAAOOUhMRkU8JQAcJBE/XBYXXFxcXFpcXFlcRwIRPUI3UVRXVVZFJQICAAACAAAAAAAAAAAAAAAAAAAAAAAdNFxcXFxUSzcpCgIAAAAAAAAAABdDXFVLDj9cXFxcVBAFSFk1CwAAPU5JT0tAGRFLLzo/OjQtIgIAAAAAAAAAAAAAAAAAAAAGEVlcXFEzVVxcXEANOE0oAQAiQjwnABQ2QkY8ESwyQD5MTDwrFBMQVhRcVRQWVFw5Tj4gIEVVNyc2NCoQDAgEAAAAIDtRV01UKwIVRjwzKh0AAAAAAAAAAAAAAAAAAAAAAAAAAAAADjs3BwAwQT9FUVBWRicAAAAAAAAdLUYPAA8mPT86ChE6Jgk+PT9DQjw8PTw9IzU+QVJSV1hHEAAAAA=="],"頑張って、頑張って！ 頑張ったら私のとこに会いに来てね。じゃあね、頑張ってね。":["line-a6a69071eed56fd0.mp3","AAAAAAAAAEVcXFxcXFxcOFxcXFwRBAAAAABZXFc8BwAAAAAAAAAAAAAAAAAAAAAAAAApXFxbVFJQTEcmK1xUPAUAAAAAAD9cVy4DAAAAAAAAAAAAAAAAACM9REVTUSdIPwoAAAAqOzpAT1NUU05OXDgIL1cwRzY+SE9ICC5SCgFFW0VHSk9JUldQSk5KRx0DFQYANVJFRExWVEkpBgAAAAAAAQAAAAAAFVZXVVNGSVFUVzseVVxWSkgzV1w7BQAnT0lNT1VTPA8BAAA="],"めっちゃびっくりしたけど、でも、なんか私のことを好きでいてくれるから、お金払って来てくれたりとかするんじゃない？ そういうのとか、すごいって思う。":["line-833f745a34e366d2.mp3","AAAXLzkhAAAAJDMgFVw7BgAAGUNQSVtOKQcVRTUGHEdDOVxcXFxcSikGABlIQktMSE1TU1BEMRoAAAAeRERDMxEvQUBBJQBCTy4zK1BVXEgHDlxcEA5PVlNLNBkbDwARSk8XW1lVQgo8MwkUPC1OTz5HUCESJUI1SFxcXFxcXFszBAIBAAAAAAAAAAAAAAAAAAA1LwAnXFlWWlFFQlxPXFxNEAAALFwpExMAJ00NF0xKSiYFMks6RDUHRDASND0UDx1cSFxXWEZIVklEREZIQz0dDg0+Q0VKVFZWWU9JR0VJSCcBCTYgAAAhQ1BaTigAAwAAAAAAAAwTGE9CIVxcXFw2AwAAClhWTEhETlRTV1RVPQwAAAA="],"早くバーチャルれおなつくって！":["line-cc5e64bec6352687.mp3","AAALHUJcWk0jAAATNiIAAAAAAEhcXFxcPQcaN1M0QFNQN1ZUUU9EOjAwLR8NAAAAAAAAFh0AAEhcQwkAAAANP0tcUxsAAAA="],"ずーっと私だけ（グループ内）みててくれてありがとね!!":["line-e9d30d1ae094878c.mp3","AAAKI1VcXFwgAAAAAABcXDxDWBAAQzwfGS0tRUUhAB1HRy4AAAAAAAAACFtcXFxcHQgqOj0xIR4UEixGIkRUHSo4AxM3JCsnDAAZDhImMEU2BVlLCQM8MTM4R01PVVxbNgwAAAA="],"いっつも変なことして笑わしてくれて、ありがと♥":["line-825d1b1dc093c8d1.mp3","AAIjPSMAAAAAAAsqWVJcXFxVOi9DUUJEQ0ZMLwkoSAsBN0Q9JycMAABGXFxcW084PTs7O0lSU1FcTy4kAA9ONQAbS0BXTRwAAEtcXFIkBwkIBwAABxsdS1woDD8+EgBGVkszFQAAAA=="],"ちゃんとかってきてくれたやん。えらい♡":["line-6356c35e45fa4553.mp3","AAAPK1tSNxAfWBIQVFstBwVDWxIUFQY6XBYRP0RJSRYGOEpEOjcyMSgdEwYAAAAAAD1XVlxcXFxcU0IlDAAEAA=="],"なんか忙しそうで、スケジュール合わんねぇ…（><）":["line-912035059d3d8a0b.mp3","AAAtQT0mESAkKhoONz8cNjEeHx4xGg05SEI8FzU0KwwAAAAAAAAMFQASVlw4L1JZWEtCXFxcXFxCXFxcTUo9PjUzMjM0MzEsIhMAAAAA"],"あつくてへばってしまうね〜":["line-a2235076981fe08a.mp3","AAAoTUgKAAkZKwAAG1wlBgA9TUElF0pcI01cWBABAEZLMj9ANkBNXFxcTk9LT1FVV1lZTyoLAAAA"],"っしゃー!! 私の方がぶす〜!!!":["line-0a6f8d55a7df2cde.mp3","AAAABhgoMD5DXFxcXFxcRR0HAAAAAAAYJQ8AKU8wLS88SVNbQitAXFxDDE1bKAIAN0s5Fw0IDDJAREpPUVFQU1FLQC8gDgAAAAAAAAAAAAAAAAAAAAAA"],"なんか男らしくなったね!!":["line-2298ca34c8201c09.mp3","AAA+WFxNGxomLh4AJSUBKEUEDltcXFxcKi0vACpNSz9CIgAAHjI0RkdHR1BCHQAAAAA="],"最近パスつけて物販来んねー（笑）":["line-f04ff358c5637667.mp3","AAAEDBxBXFxcGQMNLFxcXFscSFREGj5PKgQLFgAWXEsFAABQWlhRRhsMTjgBAAAARFBJOykCJlhPR0Q+Q0JER0RCQ0U4FQcAAAA="],"おめでと♡ 誕生日おいわいできてよかったよ〜♡":["line-545cffd18d8c42c7.mp3","AAAOMTZDTkpIGUhcTAsANlZcVDICAAAAAAAAAAAAAAAAACwxS1pcXEwuXFxcUR1AUzAAAAAAEUhJTFJZT09cXFZQFlxFChQUAAAQQ0E7PEFBCxU8SioAAARSQz9DREVMSU5UWTcJAAAA"],"ドスコイ!!とか言ったけど…会社名か!?":["line-2425ae429682713a.mp3","AAAqXFw7ER0PACERJComGAAAAAAAAAAAAAAAAAAAACE7AxsvMigFAAA5MQIXOScVXFxcPBsAAAAAAAAAAAAAAAAAAAAAABYvXFxcRyEfXFxbXFE4MSAMAwAAAB0rNTQnAAAAAAAAAAAAAAAAAAAAAAAAAAAA"],"めっちゃいつか会えそうじゃん!!!":["line-cd193e28d5aa6041.mp3","AAAsVlxcRwQAAAAGOlxcXFYKChcEABZaW1dGCSFOTVJUQB0cRFBSSBdUW1dOQCwXCQAAAA=="],"ワンチャン今日もパスで入れそうwww":["line-a4cefbdea384996e.mp3","AAAcOUlHOwogS1VOQg8aP1xcWTdHXFsPABM3QxISDAs1XEw1QDMyNCE3VjoMTlxKFwAAAA=="],"このポーズ、ユリヤンレトリーバー!!（笑）":["line-b264a80a99eab204.mp3","AAAHDjA4QEY4AwAMCUFITk05DhEsQDokAhEjP1xZH1BcU1dWU0lLSTgOAAAAAAAAAAAAFCdEMQglTFFDXFdTQBBcXFxcVlpcXBwAAAAA"],"いろいろとおえらい方なんだね…!!!":["line-e83449494c72c19f.mp3","AAAaQ0hVXFtWXERVXDkGClxcXDEGAAAAAAAAAAAnO0NKS0dTXFxRHwAyRwgHSkY2OTw9ODUdQEkxLjpJRzUUAAAAAA=="],"本当にだれか分からんクオリティw":["line-56564d3a86810a30.mp3","AQUJF1xcTzcICAYUTkZGQ0BITT8uCjoxLzwwCQsbITgzMi4LBwMoNjkyQT5BREIqHAxGXFxcR0ZNGwwICVxcXFIeBwcA"],"私の論文、たのしみすぎる!!":["line-aa0faa6efb54b661.mp3","AAAAAAAAJCAADUMzIBkeS1RVUVM/SlxZU1lVQTRVXFxVUTgFECZNRUZQPCMkRVNWWlEfECVLPllcXEdcXFwXAAAAAAAAAAAAAAAAAAAAAA=="],"名古屋までうれしすぎるのに、この表情…":["line-f876bbaf03d47cba.mp3","AAApTFxbLyhcXFxYSUVKT0grMkJHRkhEP1xTMzNCWSYVE00cQVdGRFhJTUZEPkxWTy0GAAAMDTlGTlBDFRBWV1hYJzJcXFxHAwAAAA=="],"CD買いながらも、もらってたんやw":["line-1ad31df0a71581fe.mp3","AAAPISkoVFpVT0csS1tYWUIJEBw9RklNTVFQNTJaV1xaUFxcXFxcMgcAAAAAADZIUVFcShUACE02Ay9NS0lJVFtVRycAAAA="],"いつもナゾの立ち位置だよねw 話しやすいけどさ!!":["line-62be6b04e58dbfab.mp3","AAAvTRUABT1cXFxcVEIQBwkDAAA/XFxcJUJcU0ZNOQYQJSgABhs+QTkIEDUpPE4+ODMvLjQ3PTwwGgEIAAAPJkdSUFA1ERg5TFxcOg0NOUZFFgk/Qx4mOikKCTxRVD8gAAgEAA=="],"アップルウォッチ？ めちゃうらやましい…":["line-e530749d1c6a4f5a.mp3","AAATMC4EAAAAJUMrSkc+QlhcVAUAAAACHy5PU0VIKAAAAAAAAAAAAAAAAAA2QjgNAAYiV1hcXFxcSVxcXFlbWElDQT8lHh0VPD0/QT84LSsjFQAAAAA="],"なんのガッツポーズなの（笑）おもろい":["line-93ad97f4990f024b.mp3","AAAwSU9RTVNSWFwuLFxNCAAKIj0PAAZWWVVDEjhBPTY0MTU+QCUAAAAAAAAAAAAAGUVIVlxVXEhcXFxXSy4AAAAA"],"（笑）私、いつもたのしそうすぎるw":["line-ee15c66f1fe61ab6.mp3","AAAaPwgAL0YtGBwmWVhUJgIJXFxcXFwrBjpLTVNXVy4iT0UaLlhcXEYOD0syDktZTzlGPjw9P0lUSBgAAAAAAAAAAAA="],"オールスターズ めちゃきんちょーした…":["line-489a2d082d66aa3e.mp3","AAAAAAAAAAAAEVxcXFtcW1xcLiUeAQxESUlIMQchNTQ7PjgLAAsyWFgdAhBIXFlXTwwkOFBLTUQhNCMAHktFRjABAAA="],"このTシャツ、しゃべるな！って意味？":["line-0876859a4b5d1890.mp3","AAAVJVxYU1FaSQ4AChdQUlBKKyg8XEoSAAgTS1RKMzEiUlYnTVxcO1dKTU9cXFwwAgAAC1ZOTElCPkA/SkY4LAAAAAA="],"いつもおもしろい動画作ってくれてありがとよ!!":["line-ea499429b721e3b2.mp3","AABEXBIFC0ZVU0hPTUU+REhPJh4eT0tVXFxWSxdBWlxcVyVLPwcGGAANREwTAAAwMgAALjU6RCwCAERSMQEAEjk3NkYpIE1DAw1EQUJNXFxcIwAAAA=="],"本当仕事できそうな感じ、ズルいw":["line-03758e551bb2b785.mp3","AAADMVxcXFYZClxcXD0qK003O1wXMk8mQ0MRCBUbIB5AQ0E0NjAZAAodJCclJhAQKi4fAAdAUTJOVFM/KA4AAAA="],"早くおしごとで一緒になりたいなあ…":["line-2251b3292b7d969e.mp3","AAAAAAANKERcXFxcNQUHPlxPUEAqOVA9XFw2CllcSihKRUFALSkxOlBSU0tHQ0lHRFEtACNDPz87Pj5KSElHSkhIRUlNSEEhFAYAAAAAAA=="],"動画つくるのうますぎて見習いたいw":["line-28dc84e2cee7871e.mp3","AAAvXFxcXFwgLVxDCQAQIAIAFUNcQldSQUBEPy8OM0hbVUUuFgwhSRQ1PgIAL0pCREdKRUNAOj88Pz8qAAAAHklFQz07KAQABgcLBQAA"],"チョコたべてね♡":["line-6676a82925e2be7f.mp3","AAMGAAIAAAAAAAAWRVgsACRcSQkaSVgpS1xICgBCSERSXFxHCQAAAA=="],"そのまがおぐあい！！（笑）":["line-dd32536a19e0f490.mp3","AAAHFSpGRExaWE4sAAAAAAAAAC9FUEIDMlpRXFxcXDoHFFJLLQAAKkdZXFY0IwcAAAA="],"めっちゃ上手だったー!!":["line-005ee11329db7b5c.mp3","ACVcW0cQCgkLCjJcXEkqNlxcWFxVIDJaNkU9MwYLDwotLCUmJiQiJCQmIyEfIR0dHxcTDgsEBgQGCQIA"],"私の可愛さ分析した？w":["line-abc2c8dbd9ad0f38.mp3","AAAtRQYQW00WDR5JVVZcUBcAHCFROVBcXFxJHQovTiELRVxcTSEOSiwCHko7FAAAUVlUGQAAAA=="],"わたしめっちゃ悪いかおｗ":["line-f3a314d3868ad8a5.mp3","AAATEAAOMCcQDxI9R01NTSMAAAdGXFxcXFxLT0k0AwgVRU5aWFBGQ0A0EgAAAAA="],"私の前説どうだった？":["line-f6d40ab4030a199f.mp3","AAAEAAAAAAAAAC8bHUg1MylMXFxPUVRUTEoeGEY1Cy5CHVxcXDNcUAsAAB5DPkY+KwgAAAA="],"今年は私の夏になったー？":["line-2b9d741411cb119d.mp3","AAAdNkgAW1w5JSBHQ1lcXEUIEA0JCAYBAChcIx1cVTgtTFtcXFJVUUxCCQwbVlxbT0hIREc2AwAAKFRRVlhWRg4IDAA="],"怖い話はすごくキライ！":["line-d6ff552ae5f0a02d.mp3","AAAAAAACKTxRQklcXFhJQjsrREtLSEhIOhsfJFVGXFxMGQsOOkQeOFFAEgAZRU44AgANEUNQXFxcU0pDQjQeAgAAAA=="],"お金はらって来たwww":["line-88cdbfae8b1666a2.mp3","AAAAAAAAAEY9AgBDT0xcXFdHM0RcPVxcPgcATkMcGwAASko7GgAAAA=="],"一緒におしごとしたいな！":["line-5028f00b7c401ca7.mp3","AAAST1QvKilSXFhSUllcXEw3UElSXEkMPk4wGwA+VU1JWVxWXFZUVlpbVU9IQDUaBgAEAA=="],"HAPPY BIRTH DAY〜！ 当日にあえてうれちい♡":["line-b79eca6a7fc61fee.mp3","AAANT1wpCAIAAA1OXFxaRFhcXFhUNAgGIRZcXFxVQSoaAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAk2XFxZIh5DDQcsTVhRSEU/PTgoAAAuQT0jAwAAAAAAACZGNlBZQQcAFBhJQzQhBwAAAA=="],"私のうで？ なんでスキなのwww":["line-7e476fe3ad0e16c9.mp3","AAAQKQA7TjEpPklcW1xcXFxaJlpVTlRXSRcAAAAAAAAAE1RQRywhXEYgGBEVKz83Ki4wMCkgEAAAAAA="],"あの人と話、合いそう（笑）":["line-69cc7165437ff2d3.mp3","AAAAAAAAAAAAAAAAAAAAABtAS1RcWi8jAFJcEgJcXD87TU1OVE8yKzEqPkxKSkVEQCYDAAABAAAAAAAAAAAAAAAAAAAKXFZXUDUuMlxcXDMMAAAA"],"体こわしすぎ！ 大事にしてっ！":["line-1b665d3264127ec8.mp3","AQAyR1VOVlhFH1xaFwQWPlxcWlVOJy1cWiAYWlxHVFwzEwMCAAgqT0lMVTsTIlVKOUdMPzEpBgg7PysGAAIA"],"頭がいい人の方がスキ！":["line-ed4ff03bdaf04519.mp3","AAAAAAAAAAAAAAAAAAAAAAAAAAAAMTsaAEZcXFxcXFxCLVJQSVNQVlxSIRwAAFNbVVlNRjkuRE5MORAgMycVFxsAABlBUUobAgAAAA=="],"お金はらって来てエライぞっ!!":["line-c6f2cc061afda84b.mp3","AAAUBAAdMDw/P0RCOSElR0ZFWlsnBgAgRBwDGQsAABBRTlBLSzcVAAAAAAAAAAAAAAAAAAAAAAAAACo/QlVcXFxcRhFcXFwKAAAAAA=="],"肉離れまでして…よくがんばってくれたね!! 泣":["line-321b0ea6616ea7b6.mp3","AABBXEcIADtaJlxbXFxcWlxcUktMTTcqSD0aGgwAIVJDIQIAAAAAAAAAAAAAVFwxCCBcTAgZREVDSVhBRlM1AgA2SgYAEz8fRjcBDzU9QUQ9QDkQAAAA"],"ぐれんげうたうのムズいけど、たのしかった♡":["line-5f6f417d3831c853.mp3","AAASP1NUXFxZVE0eS1NWTEENACRcXFxRSVxcVVRcVUslEz9ZTRARNSglTlhJIwAEBAMAAAAAByM/TVJZOSwsAAsqKw8AAAAmIxYBAAAA"],"このピッタマスク 私らも愛用!!":["line-4c4b98cbf04b9bd4.mp3","AAAAAAAWEDc/RFdcTRYFAAAqNxEAAAAAVFxXVlZZUDEWFwsAACg8EwAAAAAAAAAAAAAAAAAAACcpEgA+XEwyOSs7VFZUWFpWQwgHOkFOXFtaXFxcXFxADwAAAA=="],"きいろはあんまりにあわない…":["line-c736aade59ab2c33.mp3","AAAPJzxcXFxcPlxLPDQ5NDAAADpJQ0lLTk5VTEtRWVhRUUxKR0xFQEM+QkI1HgMAAAA="],"フードかぶり珍しいスタイル":["line-16bd74f81a6cb2c0.mp3","AAAAMVxcXFxXEVxcHAIZM0wtJ0xQLjlBNDAyMy0LLD40RjgsChApOy85JBACADQzMjI/LFBLOh0AAAA="],"まさか過去問もってくるとはw":["line-dc14c28ab187cd6f.mp3","AAAlXEwgJVxICi40OR0AAAAAAAAAAAAAPjsbBRU6XFxcXFxRRzgjFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBbVA8AAFpRDQVNXE1cFAlEQDY4OT9MSywDAAAAAAAAAAAA"],"アベノマスクつけても小顔!!":["line-c12fb4dc8ecf58d2.mp3","AAA6MysHVFxcXFxcT1VXSCMODBAAEEwQBRUiABtcQwsLXE5ORD4bAhc8QxQlODQzMjU8RlhKKQAAAAA="],"メンバー生誕 全通めざそー！":["line-c1abf159c20fc140.mp3","AAAeSlpcXFxVTFVPOhUTEEtESjoADEE+OD08IkdUSj8yBw4yUkY8Q0xYOhVbWD8SDjFVUk5QU1NYXFxcXFhNKAwBAAA="],"今年なぜか日焼けしちゃった…":["line-cb03fe90ae81b24d.mp3","AAAcEj8HF1tcNysoMVBcVVxBHFxIERtKRRsWRlxbVyEFP1w/HAAXUFsqDAAAQktGLgAAAA=="],"なんかこの写真、おめめぱっちし（笑）":["line-5f489f69f8385b94.mp3","AAA1XEUVKSkBDA0rS0pFJyRFRCIlHkRPT0o5EAAAAAAAAAAAAAAAAAAqSFlcW1FaXFxEDQ1BTiMBAAsyUTovLCpWXFxcOAQA"],"新年のライブは毎年きてね！":["line-7a2a4674da0fd1d3.mp3","AAAOJSstXFxcXFxaUk1MR0pJQ1xXVU9CDS5EP0g7PD5GPj1IOwouRycQGTIHCwwAAD5PSFBRUlpSNA4AAAA="],"本当に1番か〜?! だとしたらうれしい♡":["line-4172a223c7e2fc87.mp3","AAAAADFBR0pJQA4ARlFNSUVRWlxcV0ITCyFAVTY6XFxbRz8gACM/QUdMTk1QVVVcXFxKGAAAAAAAAAAAAAAAAAAAAAANOkESAD9TNysKCz0/H0NEPj1COVxcUyotLklcW0o0HwAAAA=="],"こまちもりあがりをしたよ!! うける!!":["line-6e0424e19897c6b4.mp3","AAAZDzpWWVxRTjMBAxtAU1dZWFNRP1xYSAYAADVMRg82UllCTVFPXFlLGxMGACo9PD9FT1xcTAsAAAAAAAAAAAAAAD4tAgAWXFpYMlxcXEYGAAAA"],"生誕全通?! えらいね うれしいよ!!♡":["line-b7cbb3261074527f.mp3","AAAIDRQrSlJVMgEPUktPUVw8FVxaVVIuABQeQ1hcXFwOAAAAAAAAAAAAAAAAABJCT1BYVVxYSVBcXFhUSj4fMUMrWFZDKjQsS1xSR01USE1ZOAoAAAA="],"そんな顔してないw ふつうにびっくり顔！w":["line-1fba94ef01654192.mp3","AAAIEiRTVVBPTUpONAYXKExZWz8iEwE8UFZXUkUtDgAAAAAAAAAAAAAAAAAANEEEChdVXFpcXEELSDsGAAAeXFdcUAwbN1lcXFw1BAAAAA=="],"生誕は全員分ちゃんときてよ？♡":["line-01f4d9f31709b163.mp3","AAAAAAAAAAAAAwcfQEJJTBcARFxcWkpCR0gqBDpWU1dcWlxcXFQeMVRZXFwRFFNSTU0oEj8hAA0bAAAsST86OUFCNCcAAAAAAAAAAAAA"],"けいおんはやっぱ神だよね〜♡":["line-edd39114146405fb.mp3","AAAHMVxcXFxcVEpRR0NAQT0/QjEHAAAqIwANFj9TUlxZSEFYUUtAPT1EQT9APz5APz5AQj87OCUDAAAA"],"え！ 全部変だよ!!":["line-9974c381a26d810a.mp3","AABbXFsdAAAAAAAAAAAAAAAABFxcXD0xUkwpJkNXT0s6RTYwLS8tJh0EAAAA"],"ゲームとかするのいがい!!":["line-3a3f527c59f02b75.mp3","AAAGKVRcXFtcTkhKQTUKAA87HQAAKzgkFhQSN1A/Vk5ET0tAOD5HMQ43XFxcVUQiAAAAAAAAAAA="],"卒業ってやっぱりさみしいよねー…":["line-dcdb027e38367d1d.mp3","AAAAAAAQGCYiAAAJEzcPACZHPERILAQAACxaVEM6MxsAAANJQS1GLxMUGjg/SFNKPi0tSFlcXFxcW09bXFpZWlpcXFxXJRAAAAAAAAAAAAAAAAAAAAA4WlxYNB0MAAAA"],"変なとこ、よさでもあるよ！♡":["line-b5151b189cc01563.mp3","AAAAE0VcXFhcXFxHHgAoMgYAFzgvBwAAAAAAAAAGXFMtFDs6Ey45OD01Li85MUBJREtAQEA7JgAAAAA="],"虫事件なつかしいw 今日はおらんかった":["line-204bc52b02d11d07.mp3","AAAxXFwwKDdaQx1TWQwAFVxaUEJGRkk0AxIOAC5SQB4lHUVSU041GgAAAAAAAQAAAAAAAAASQ1xcW1RaXFxWUFNWXFxYTDcTKj4xAQAAHEIzAAA="],"TIFには色んな思い出あるよね〜…":["line-760ce88139158227.mp3","AAAPOFw+GxRcXFxRVFJPUFtLRj5FPzVVWFJUUVxcTjFMQTYlPFZYNjg8Pz0+R0M/Pjk3NDIxMzM2NS4TAAAA"],"（昨日）おたん生日おめでとー！ 幸せな1年にしてね♡":["line-e6662b3176742655.mp3","AAAUIUdcVVxcXFxXMwMEIywAI1NNSk1CFUJcW1k9IDMyGAYhLTEzNCwsTzABAEdcXFZUWVxIIRwiFz07PDk9RDIMDz9BRD8/QUQ0Bh43RkhISUVER0VCMicVAC82Nj5EU1xZJwAAAA=="],"ちゃんとふつうに来ててえらいねぇ♡":["line-334869acdd60709f.mp3","AAAQNVBMQBomTCEVHQUAEC1aWlVLTk8oBhQLAERcMQk+VygCHVJVRVxcXFxcT0lHU1ZYVVNEMhEAAAA="],"真実の愛、もっと伝えてください（笑）":["line-022298f87c1ed843.mp3","AAAGEikjTlxcXFxcNU9UFQUYRk9UUEUvEwAxSk1ITks6EQAAAAAAADFUXEAGABZcQQwJGQ8AEE9QUE4lATxHGRdMN0VXOhsVF1FXXFElAAA="],"昔からたーくさんかわいがってくれてありがとう！":["line-879e751b24748621.mp3","AAwKLFweAD9cXCMjFAAWTldTWzcCDyBBVlw0BBcRBCJPSEwkFzVJTFBSUzQiTjwEAAxLEQ9IOlo/AiJMTEktNx42XE0HACdUU1xcXDgHAAAA"],"次の道進んでてえらい！":["line-10b4832ddef904ed.mp3","AAALFkpYGlBcXFZcXFRXV00aABAsTisYFC4XDyhQWVFRQ1JQFQANW0ATAClAPD9cW1tcRRkAAAA="],"勉強えらすぎ！合格？しますように！":["line-05c798b0e002f9a4.mp3","AAAAKlxbVVo1BBtbXFlWU1M+XE0oHhxYJhdSVUQpBAAAAAAAABhFXFYtH082BRxKSzwrAgAAAAAAAAAAAAAACiAtKFxcXFxIGRYmV1xbXFtZWlhYTy4JAAAA"],"卒業しても応援しててね!!":["line-1ceb3dbe757a1037.mp3","AAAOISRCJgAHGCtXQx5cXFxcWTUxGAAsV05IQkNARDwxHxgqRkhQWFxcXFZTPDEtBShZKgIMQjAsKTg9QjMNAAAA"],"うーん…健気でがんばりやさんかな":["line-6ffda998fe80eb41.mp3","AAATO05RUVFSUlRVVVJSUU9KRTswCwAAAAAAAAAAAAAAAAAAABUlTFZcXFhNOFxcNE1cRQlXV0lJT1E8T1xcQltcXFA4GhU7R0lIJg0zQ0ZNTlBQRz4uEQAAAA=="],"6年ってあっというま…ありがとうね、沢山！":["line-a3338d6f09cabfd2.mp3","AAAmVFo+AAAZXFxcXFxcXFxcUk4cAAA1RzUbADdQPQQAAAAAMlhWVlRMTk1KREpJQzQ0LxcAAAAAAAAQLTtOPyNNRwoNT0k/QUNCHhJGKQcXECxbRCQMAAAA"],"卒論たのしみにしてるけど…かんたん？":["line-08f2e92763817efc.mp3","AAAPGSozQQcKITRaUVxcXFw6FE5cWFROOy8wOVNZWlhbXFcqKQApXFxATy0AFU8+H0lFRkZENQoAAB4ZPkZHLgIALUA8My4hDwAAAA=="],"もしもソロイベする時はぜったいきてね♡":["line-0c4e412999a5ed43.mp3","AAAtU1xKIiYuOjo8Oh8iM1dIXFxbXFcQT1xPGxkbXD1cPAZBSQYaRU81QDkLDUBaIgAAAA5RTVFTHQEWDAAlPjQ0QkhPRiUBAAAA"],"あ、来た！　ねえ、今日はどんな話持ってきてくれたの？":["line-27c06b35069a24e3.mp3","AABAXFwqDQQDAwMAAAEACiogAFhcIQkEAgEAAAMAAAwyVVxcXFxcSjgkFQsAARk8XFxSV1AzBzJTRkhOTkIwJEJGQDwsHB8pODgwJgUBAD8qERUAFT0OAyArKTAPACQpIi03PSoHAAAA"],"おはよー。まだちょっと、ねむたみ。そっちはもう起きてる？":["line-6cbda8ed663c7784.mp3","AAAKOzYqQ1xcXFxcXFxcV1VaXFpROA0AAAAAAAAAAAAAAAAAAAAAAAAAADJQVyVWXCQRIk0XAwAAQVNPQj45MB8WEQAAAAACOFBTWkoZEDkzODc9REZHSzkTAAAAAAAAAAAAAAAAAA4cSzMGCjVcXFxWXFREQThBLQMWAApXQRVBPk1KGAAAAA=="],"おかえりー。ね、今日おもしろかったこと、一個ずつ言わん？":["line-2058196a65bc7a4c.mp3","AABCNwMAKltcWFdcSkZcXFs6HQAAAAAAAAAAAB1FWFUnBgAAG1lcWFdQPkFPRycnM1JcXDYSQ1wvBwA5OAYZPx0AEVFJMRUAAAAAJ0ELAAAAET1cLiBIJgULHlFSUVtSXFBKRjMWAAAAAA=="],"今日はふたりでグーしよ。なんのガッツポーズかは、撮ってから決めよ！":["line-5b7de6e466b11dcf.mp3","AAAJFCtcXFxcTko/LSoTEA0AKFxcP1xcUzZPSiwNRU9OSkdKJSsrGkZFQEBDSEMyDAAAAAAAAAAAAAAAAAAADFRcVVFPUUVGQzIVMUEoAAABGDYbAAlOUU9ILBwwIQ4pODczNDIXDAAAAAAAC0hcMAAAABFbMQg1XE5MSC0OGkFcXFxbUUhIS0gzBQAAAA=="],"え、ほんと？　どこがかわいいのか、ちょっと詳しく聞きたいんだけど。":["line-bd2b3efd92f5d5d7.mp3","AAAaTkIkDTRcXFwhAwBJXFw/DQAAAAAAABVcXA4UXFxVXEsMMx45Tz9NWllZWFxYTUwiACZHU044Bw4fUSwAHjwDGhFBUlhNNDEhABo9DBkXABAZAAA3RUdKSTo3MAEbMBcuQVBUT0Y0GwQAAAA="],"おめでとー！　今日、直接お祝いできてうれしい。ケーキはもう食べた？":["line-b7effddb62791057.mp3","AAAZPUdWXFcqXFQPCFxcXFxcQgQAAAARIVxcW1A5IQAADSQ3AB0gKVITAAlRUUxLVFBJXFtYNEEsBxIAJT82Pi87RichLD1USCQAAAAAAAAAAAAAAAAAAAAOMVxcQwkQIk49NTI2OT9ARUEqCCVITA0+OwQGKy41OzAJAAAA"],"いってらっしゃい。終わったらまたおいで。あとで続き聞きたい！":["line-75463b80490d9eb8.mp3","AAAdPy0EAAAADUdUS1ZbWTkkIyUlKDxMSVNcVzUAAAAAAAAAABo/R1xcRwgAAlxcTFlITUpGIQAyXFxWWVdSTBBNXFopAQAAAAAmO1MLEFxcPDpGLQYYPDgYTFchABlINQINNzsFCjFPGgBGXFtZUyoCAAAA"],"お手紙って、紙のすみっこに書いてあるひとことまで読んじゃう。交換日記みたいで好き。":["line-093eab0964b323df.mp3","AAAxTwsAXFwlTVRQXFxcXCsLAAAAAAAJW1xSOAgAAAAAAAAWGz1XXFxcXFZRTzUeHzZGRERFFwAADEJSXFNBDAAfM0lIRxUAACpOSkE+MjtDLRoMACJQHgIHSyYFEExOU1FBOTAiPDc7PUVNVVtRGkJKR0NAJwQAAAAAAAAAAAAAABwZXFxGBxZKWlZOS09QQAcAE0JcXFxcOg9OUUchUE4dEg4AFzhJKQIAAAA="],"ね、今日のこと一行ずつ書いてみよっか。そっちのページ、何から始まる？":["line-95069a563cc187be.mp3","AAAaQk1BKgcAAAAAHFxcXFxXVFw+EC5IDgxBQz47Bw8iPCk0VVxcRhExMAMNNAUSLENDRRELSDczNzc6PDENAAAAADVJFQAGAAAAAAAVKkgdAA4sSVVcVgsBVFxcXFwvG0ZURx4AAAAfR1xSPD8NDzNYUVw5KTo+Fxk/RkI7PjJPXEQlAAAAAA=="],"北極も食べたいし、つけ麺も捨てがたい。ねえ、今日どっちにする？":["line-09a3049899b0ee39.mp3","AAAKXFoMABRQTQgcXFxcXC0JQlc0QFwiD1JPUlRDKSIoMFZcVzoKCBgMACVcXFZYUFJTUlFKRScgCgA9TBs/SjECADpCQT8/NycGAAAAAAAAAAAAAAAAAAAAAAAAAAAANktRTUhANiUOAAAAABNEXFxYG1xcFQAdOlVbUDgPCz8VTE48GAAAAAA="],"辛いの好き？　わたし、ラーメンだといけるのに、カレーだと急に弱いんだよね。":["line-2f6995025f41bee9.mp3","AAAlJFZcSFtcVVJRUExNLxALDgAADiA6REpFAwAAAAAAAAAAAAAAAAAdSRAAUkwpEREoW0kRAAIDAAAAAAAAIlFSXFxcXFxaWU9DLEQjAStBQjAADUZSLUlLT0lBPEBHQhAAAAAAFBw4P1FcXFwUXFwOA0ArAgAAAAAbOVxcVVRcXDYBAAAAADg/Njw/SFNbRT08OzYxNkJLTCsCAAAA"],"いちご！　あまいのに当たったとき、もう一個だけってなっちゃう。":["line-566bd7cdbbf3a1ae.mp3","AAAzSyAABB87TyUAKFxcXFxcSyQAAAAAAAAAAAAAAAAAAAAAAABAXFVcU1xcXFlPSlBGOz49QDw2NBMAHD8+FwEANEIjARs+JQAAEjBJSTUiEQAAAAAAADZTXFxcXFtJFwIdRVsZVU4rABxbUQsAAzA6REE7NxgAAAgbMSwrJR8VFQIAAAA="],"いちごのショートケーキって、上のいちごいつ食べる？　それ、ちょっと聞きたい。":["line-507a79ace30bdb1b.mp3","AAA2NAMAEjxcRUJcXFtVXFxRNTJIWFw8BSdRIAALRU9JJAANMh4AAAAARVxcXFM1BgsHAgAAT1xcWE1OS0shDD8aCS1NFy9cXD8KLzoFABY3HRRATSFGRCQ4R0NVRxoAAAAAAAAAAAAAAAAAAAAAAAAABxweSjlWW1hIDAkrUxgAJDIDGhAAEDcBDVlYTyI="],"わたしはストレートが好き。たまに三つ編みすると、なんかそわそわする。":["line-17b427e8a0a8531e.mp3","AAAVIwAALEMmHiMiU0A/QDIfEQAMXFxcV1xcXCUEHzwpHjEiCggMAAAQI01RKwQAAAAAAAAAAAAAAAAAAA06TlRRUk1RUVNQUEYiAwAAAjJcXFJKR05HKhoXV0lUThAADFxcXFxTLQAAAAAAAAAAAAAADFBVQA0iOCQiIlxbXE8oJh5AOjcxHRkYKDEkT00vAAAAAA=="],"髪って、切ると長かったときが恋しくなるんだよね。そういうのない？":["line-4c2a7fa7f12357ed.mp3","AAATJ0ZFXFxMKQgAAAAAAChcXFxcUjoTAAAAAAAAAAAAAA8QUEg2XFYQAAAYXFxZVU5OSk9QIEdcJwJCXD0GAFNcFxRaRAUTV0UuWUYPBBxPXFBGLDcZAEdPS1BTUktYVlNUT1FLRkRGTlVcW0kaAAAAAAAAAAAAAAACDBZPVU5YXFVRUFdRUElPUVBQS0dIP047BQAAAA=="],"え、受かったの？　やったー！　今日それを言いに来てくれたの、うれしい。":["line-50c785449402706f.mp3","AAApWVJCJxMJAwAAAB5ICScoMyQAAAAhNzlDREAvBwAAAAAAAAAAAAAAAAAAAAAWOVRJDAEAAABcXFxJKw8AAAAAAAAAFj1cXFIqJhVUVz9cXFxcWlxcW1xbQxQZAARNHhNBTUNDKgUtQUVOSUxRVUVTRhwcGRE8S0ElAAAAAA=="],"おめでとー！　いちばん最初に何した？　合格ってわかったときの話、聞きたい。":["line-bba0083e3b7ebc1b.mp3","AAA4TU1ZXFojXFwxB0RcXFxcXCYFBQAAAAAAAABGIwQjSVIuXFxTVEwkExE8Sk9BIyQ6Pz5CQ0VMSUlISEQ+JiUAEDE8R0U5GgAAAAAAAAAAAAAAF0VcXEYHOFItACNcWB8AAAAwNyM4OyUAJU4/AgApRigPQCYCMElMRDYkOD9APj4iHBxNW0kZAAAAAAAAHC0IHDoFEVxcXEw7IAEAAAA="],"勉強してるとこ、ちょっと想像しちゃった。まじめな顔してそう。えらいねえ。":["line-2c52804d17169728.mp3","AAA1XFxcSyUAL1xcXFwfAABLXEpcIQhTKwUnXFs1BAgpTyQDABNBJw8WLEpKTEATGltXUzseFQ0vPSUCAAAbXFAOAAAAAAAAAAAAAAAAADBJRysQM1VcW05QUkQXFBcjSktLPBwAADxTJxIMHVxcQxQAAAAAAAAAAAAAJD1IN1BQTU5OXFZMRkEvEgAAAA=="],"どの科目がいちばん得意？　わたしにも一問、かんたんなの出して！":["line-638699388bccf6a3.mp3","AAAYXFJJTUw2ByNHV1xSPAQUSCgZQz5FOQoGHkJFSVxSUUghTTgAABdbXFxcXEIIAAAAAAAAAAAONQ8fWks0L0pbV1VQV05LV1MZDClLUFFUUFZQOh4AAAAAACI3XEwwBhBcU0tPS0ZHUE1KOlFcNiwrAQBNWVxcWUIXAAAA"],"おやすみー。言いに来てくれたのうれしい。わたしもおふとん入ろ。":["line-a14101432bcafeca.mp3","AAAkRk1VXFc2FxcqT0dITUhKT09CPDIWAAAAAAAAAABJXFxcU1JYXE8fABoVABhcTQ0cSDdXTA0bQkBBR0FFRUBJTkIjHSg2V1YsBAAAAAAALkESOFxILTNEU1pcXFxMFBAAAE1cXEVIUE5NT0stUT8dAAAA"],"もうねむたい？　じゃあ、おしゃべりの続きはまた今度ね。おやすみ。":["line-18e90fbcf1516088.mp3","AAAdNUVbUUI8PDpDR05QUS4JEFJPTkxLQkE8QTkQAwAAAAAAAAAAAAAAAAAAAAAAAAAABR5cXFxcXFxcXFxcXE4/UDwdPVQTR1k9SFxcVUs6EhZJLC9VLwANREhFRkA3PDs9PjcFAAVJSEtILwwGEk1OS0krQjo6PEBIQh0AAAAAAAAAAAAAAAAAAAAAKlRcWFZSMhUMO1ZXVFpcTRoAAAA="],"サイリウム、ちょっと高くしてみて。あ、そこ！　振ってくれたの見えたよ。":["line-f5099210f4a6bdff.mp3","AAAICAgrPjQ8SFBXQStcW1pcXFxcP0tMUkQwDQATL1pNEgAAAzw5CQAtLw4APVQeABQ7MhgKAAs+Pjo/Qz8WAA1AOCQCAABTUB4AAAAEDxlcUwkXXFxcHAsHAAAAAARcTw0ARFwWEkFRXFwsAlJcWFpYW1pHU1RTVFEQADJNPz1AQUdKTTcGAAA="],"ね、せーので一緒に振ってみよ！　せーのっ。ふふ、今のそろったね。":["line-f7b65b851706bd78.mp3","AAAuW1xcDQAAAAAABAs4V1hRUlNBPh8tMSMCAC4cGRYaOj9FSDEURjEDAABJTFxHRUNPTkNEMQoAAAAAAAAAAAADCQ5TXFxcXFxVTlFPU1laIQEAAAAAAAAAAAAAAAAAAEVcTDdcXFxcWFBJPSpKV1dYVlROSS8WTUxIVEocAAAMS0lKSllDCwAAAA=="],"ちょっと、こっちまで笑っちゃったやん。もう一回その顔して！":["line-f62a42ba5ac20914.mp3","AAAQOC8CAAA3W1M+FAMCAAAAFyxLEAAVQVVcV0NJSkBOT0JLRB8ADUUmAABDR0E0Mj02GQIAAAIDAwAAMlxcXDIIACNcUyIOKlVSUUYMF09aXFxTNSUaAA1cXDkABwUA"],"笑うのがまんしようとすると、余計だめ。ね、今の顔、写真に残したかった。":["line-0612c59a7daa1e20.mp3","AAAAAAAAABk9SEg4VFxcXFxRW1xIHTUwLTAuMDo7IyIhMFVcXEAFBTQqDQ0vNjI6JQAACVlcUSoFAAAAAAAAAAAAAAAAADo8EwAXLjk9QCkLSEdDTE1USCUAAAAAAAAAAAAAAAAAACZMW0YcAAAAAAAAAAAAGVBcXFxcSU1JHgASNlNWXFxcKwAAAAUgHjIvLDEvVVdZXFxXUkkYABVPQCUOAApGDAA/UCMAAAAAOz0XAAAA"],"今日の話、途中で笑っちゃったね。また続き聞かせてよ。ばいばーい！":["line-2f349e52f7447582.mp3","AAAKGzVVXFVZTkYvLzw7QUcpHhpDQSIADyo1AwgmSUw8L1JOTVpcQ1xcNQcGKlc2AgAwQUlMTFAgCwAAAAAAAAAAAAAAAAAAACgrBRFcXDsHGjg4KERCDA4+MAQKDQAUXFwuEjo1AhdNSkZMXFxcSBQAAAAAAApDQkQ8CUxXUFBcXEw2BgAAAA=="],"会いに来てくれてありがと。次はそっちから手振ってね。わたしが見つける！":["line-8f25ffafb41e942d.mp3","AAAAAAANXFFYXFxcXFxEECMEEFFBCSFIKkhEDwAqODMyMDlOK0JTOhAADEtUWlxbNhAAAAAAAAAAAAAAAAAAAAAAAAAAAhdNQ1xcXFxcTykcMk9AEgcsFAAsU08/SDEEEjpTMhAdSyUIAAAiJSg2PURDGwEAAAAAAAAAAAAAAAAAAAAAAC0tAjpGMxkcXCpSUk5UUjMODh4AI1xcVFxQJAAAAA=="],"ね、今日のことひとつ教えて。こうやって交代で話すの、ちょっと交換日記っぽい。":["line-b112a8e7ed44458f.mp3","AAAlRlVPLAMACUJcXFxcXE8dE0g/CBlSRxsPAEtcPQURQ1xZXEQWFBdSUFE2DAAPWlo3FgAAAAAaMlxRU0gsAABILgQQN1VSOAgAOEZIUB5NTy83WlpcWFgwEgxAS0FJRy4GAAUHCAUAAAAIHkJRFwAXXC8HJB5cXEgLFUpVUEZQVFU9CwAWSFxIEQcAAFhcUEkoBAAAAA=="],"えー、そんな顔で見られたら照れるやん。……でも、うれしい。":["line-88fdd17b7c619c83.mp3","AAAAAAAWP0lVXFxcXFtZWlVXUlRYVVFQSSMODBdAT0hFPz9PQQwAIVJbXFw/EVJHPzxBPjxcXEdKXD0AADtCPzlAQ0NDJQAAFDhMQ1xcP1xbVFRLRDosHgAAAAAAAAAAAAAAAAAAABJLSExLSUE8PDgpIztHQlJKJScmTVxcPR4AAAAAAAA="],"待って、わたし今めっちゃ楽しそうな顔してたよね。自分でもわかった！":["line-3006e5802077c469.mp3","AAAmSk4dAwAAAB8/RU9bXFxcQAUwWlAhIi1cXFxZT01EQjU3P0lNQwsAAAAAAAAAGj81ChRLWVFaW0okJSQVFEFcXFpTVUlDFgAVMFRPTk44IAwAO00RGUhFQDgwKzZESlJJIAAHDA4PDAEAABQ2XD4fXFxWW1xcXFxYWFFJPhgADz9PRgUAAAAAVk84CQAAAA=="],"むーん。今の顔、写真に撮ったでしょ。もう一回するから、今度はかわいく撮って？":["line-3b62426381c3a569.mp3","AAAAKztDR0dETE1QVFA4DAAAAwAAAAAAAAARRE1cXFxWVVw3AwouQktUU1JbXFw3EgAADhgiOjIdIB86TU9PT0w9DCtWSQsAKUo1GT0tHikkVFtcVy0DAAAAAAAAAAAAAAAfS1FWOwQAF1xcXEAbG1xLXDUGR1xRXFxcSwUAAAAAAAAKEEpLTURHTEM6IA8OLD5ETVNPSxAAFTsEDzMwGQAAAAAyOzk7KQIAAAA="],"あ、目が合った！　そうそう、そっちに振ってるよ。やっほー！":["line-643ab233ee8766cc.mp3","AAAAAABVXFk2EQAAAAAAJj5VXC8qWkxQTicAAAAAVVo/HgEDAAAAAAARI1lcQxovXFE7FyJPKQAAFzhFQTgoIzcQAAAuNy81MTlHTCoFAAAAAAAAAAAAJUpcXFxUGRILUlxcXFxWPiMEAAAA"],"なんか、うれしいのに泣けてきた。ちょっとだけ待って。ちゃんと、ありがとって言いたい。":["line-b13d6352662cd9a7.mp3","BAABAAAAAAABAAAAAAAAAAAAAAIAAAIAAAAAAAAAAAQDHTMuMzwlAgAzKyEdFwUAAAAAAAAAQEdSRTc1OFxcXFxcWVBQR0NJREAbA0Y9ADU6CRcTAABAXDsVAAABAAMAAAAAAAAAAgAkIUgNAAAYVFRJXD4ES1xZW1xcPQgAAChcXFEkAAAAAAAAAAAAAAAAIB5MTkVHMwBAXFM8BwAAAAAACkNEXFwdV1wmAlFcOgAAAABTWUIcAAFNXEoWAQA9XFVCHwMAAAAAAAAAAA=="],"後ろまで見えてるよー！　ね、もう一回いこ。せーのっ！":["line-132153218e56bd5b.mp3","AAAmLB8kI1dcSVxZUVpcXDhOV1JVWlZQV1pNKwI5VlVBXFdTTkpQV1ZcXFxcXEsjBAAAAAAAAAAAAAAAFkdNSjs+QkNDLwAAAAATXFxURDwYAAAZRls5AwAAAAAAAAAHBwsSOVFUU1RSUlNRS1RWUEpBFAAAAA=="],"話してくれてありがとう。そんなにしんどかったんだね。今、自分を傷つけてしまいそう？　ひとりでいるのが危ないと感じたら、近くの人に「そばにいて」と伝えてね。":["line-b89980aa102b6c3b.mp3","AAAQOUNNUk0wJRMAGDwEAA8lPi07NREAAAA3R1BTUVE4VD4nNjcmBAATNzYyIg0AAAAAAAAAAAAADQ45R01VVktESExTUiwkI0RcW1RHWygQQ1w+CAALR0RFRTQyNDo+RUEzGgAAAAAAAAAAAAAiUVpZVUpIRkdANB0AABVHThk0WVxcXFopCBYsWDlLRw8FDAAhVSgGPzwiITBMTEE2PjoXEi1APDM1MSMAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBIAAEZcXE1cXC0YXFxcXEBcXFxcXFwoMURESE8uAE5cXFxcXFxOBjk8AB4zQ0VHUD0gMAcAKjk6LjYrKx8dAAAAAAAAAAAAAAUxGgAaWzcHABdcXFxXTicHAAY9UlJVVlpcTRMAAAADExZcRAhRTUpaXFxbW00OAABTXEcPAAA3RxYAEhcAACo5OjkpAgAQNTM/S1RORCYAAAAA"],"言葉にしてくれてありがとう。今はうまく説明できなくてもいいよ。今、自分を傷つけそうな気持ちはある？　できれば、信頼できる人にも今の気持ちを伝えてほしい。":["line-9acbd868a91b011b.mp3","AAATIVwYHFxcRVxcXFxcXFwzMBMAMT8ICydHO0dGFgALXFxcRScAAAAjNC5aXFtLS0EjAAArPDMxKCAQAAAAAAAAAAAAAAAAH1xcXFxcXFNQT0YpASZQXFxcPQIUPDAPETIYAA8/WFtRT085GFIZCydVV1FLNwYVBgASPjs8NzYxMjxNVFNOQEBNWllEFQAAAAAAAAAAAAAAAAAACTVRXFxcUU1OPBABGhhMPhIrWVxcXFxcORAMGi8jEVc+EQkXABhXPiAaN1BJREUzKAANEShFSUQ8DgMWGj8/PzYkAAAWM0ZCNUU+OCgTAAAAAAAAAAAAAAAAAAAAAAAAAAdKRwgUFkwzWFxPFwYvUkxLQDUlEgAAAAkaJidDXFxcWFlUV0gcRksNBA9OR05cSBsDAA5LSU9LTUtPWlpWUz0TABg/TFRRSkpMRjMCEhtJT0pGHwUXOkVCEggYBQQ7RkgrAgs/MSA8LxMaFjpGQzEaAAAA"],"今は助けを呼んでほしい。日本にいるなら119番に、海外なら現地の救急番号に電話してね。電話が難しければ、近くの人にこの画面を見せて「救急車を呼んで、そばにいて」と頼んでね。":["line-715741380f0a799f.mp3","AABBXFxcXExQQzc5NiEAGDM0DwsKAAo8XFRIR0NBPkJIUE8kRT01MjMfERoiITAfEAAAAAAAAAAAAAAAAAAAACZDRiUZSVxcXFxcXFNNTkoyUFpSWVVOS0JPTEtFQzADLCMAABRcXFxNCgY7PwMHFVZcXFxKElhaV1JOWFxcXFxcXE0VAAAAAAAAChRJW1xTGENTUU9OTUlGO0JEPhkOUlpUSB4XOVBLPxoAED9cWyICCkBZWUwlWlNKSUwiUks/PjgqDjw6ODU2OTYlGAUAJzFEVVxOIAQAAAAAAAAAAAAAAAAAAAAPQkdNTE9SW1pLQlNYW1xcViMqQwQQVkokJR4EKlxURFZEMVhMOBYABQYAAAAAFSkAO1w9BQtYXFdIOxYOADBLUltPIQ0lPUhMQRFJTVJcXFJOR0dMTlxaNQ84NwQMPzkeAAYJBQAAAAgUUlxcKwMSUVxcTCYmUEtER0tMSEVHVFFFV00nCwALEBlLPkhSTUxPTEdBLgAJWlMPElAxARwsMzs3Li0wLSMoLDZHT0s2FQAAAA=="],"ひとりでいるんだね。今、連絡できる人に「今つらい。電話で一緒にいてほしい」って送れそう？　今すぐ自分を傷つけそうなら、日本なら119番、海外なら現地の救急番号に電話してね。":["line-e298f9f50c68e57f.mp3","AAAPAABcXFxbXEAjXFxcXDhcXFlZUlBRUVRTUVZSQB8AAAAAAAAAAAAAAAAAAAAaV1xcXFxZT0EqAAAAAAAAAAAAHFRcXFxaVlwTH1Q+R1ogAB9WR1xcMwsAGlhTWVxRSkAVAAA7XFxcXE8sAAIZHEI/U01LRCgLAAAAAAAAAAAAAAAAAAAAAAAuT1VbWllbXFInW1xcXD4mKCY3WVxcXFxHDCNcPCJLSSk5NzdbXEwSAAAAOkQqDhorAA4vSjtLQBobGFRcXFxBFwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWWVNZUUEmDhEeQys7SiIAIEJPGzdYVE9PUEEQABU0JBNMMQAHGwAUQjUXFjA8PDs1MTMzNkVKSTkjDQAAAAAAAAAAAAAAADpRRyocPVFLTU9QSUQ/STMJMRoAABwjRUovBgAgKQcAGR5YXFJFFjNNSUdCLw0AAAAAAAAAAAAOFkVcXEohVE9KTE9KSkRLWVtLFgABDz1XT0tBDBgpSExLNQAIE1lcVhkRJ1tcXCJJWU5GSDU0TEtHT1tXLwxYTUE/ODMzLyccIAEAMzk4RUpLQSAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],"教えてくれてありがとう。今すぐの危険はないんだね。今日のうちに、信頼できる人や相談先にもこの気持ちを話せそう？　ここでは、いま一番しんどいことからでいいよ。":["line-cf4c076e4ef74292.mp3","AAMAAAAMKS0hHhs+Qj44BgAyOAUAGEArQzoFACgqEAAxN0AxPUcsAAA1RzsyBwAAAAAAAAAAAAAAAAAAAE5cXFxcOhsZE0QOQE5MSj8eABEIAAo6S09NTk1KT0tMS0pJT040Q0JBR0lKRTkaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAByk4XFxcXFxcSkdGQTUGABAoQkZFSFxcXDkbAAAAAAAAAxwpMlBcXFxcUlZRV1wjQlwSABJYTEtcNRQQAAApNTU2PTcyLwcAAAAAAAAAAAYWGVtcXChEXFxcVyQUTDsAC1JcXFxYU09IMAcFEj1TVE0tABBBT01LQxMAH09cUU04FxRBTElFLBI5RxsPFFJYU1xaRhoAAAAAAAAAAAAAAAAcHw8AACdZSA1OXFxOPUxYUFFXWVtXTUIcAwAAAAAAAAAAAAAAAAAADVxcXFxORUFCRioAABMgRwg2XFNPTkwwMzomUlRSUEFZXFxcXEQLCg4/GgAvKQAOKDMyPUEyCS9AMSgsP0hHPDYzMCgtMDEpCAAAAA=="],"連絡できたんだね。返事を待つあいだも、できれば誰かのいる場所で過ごしてね。来てくれた人には、さっきここで話したことをそのまま見せてもいいよ。":["line-b46d5462c1617f59.mp3","AAAlUFxcXFMtEzcvVzAWBhI2NDEvLS86Q0k+GgAAAAAACUNbXFw4KlxTT0hAPigAECw2NzYmEDYxOkhROgQDBQQBAAAMRzEAHVxcXE8GW1MtAwA7VU5cNhA2TlBHPT82Mz4HMjUfIjUuNkAbHSUkFkMxHxoAKj5DUFxQJAAAAAAAAAAPDQAgXFkPFCVcQkpFFAAfR0U9FQYAE1dXXFxVU0Y6Q0ZGR0I5LB0AAAAAAAAACQ4SVlILAAAMMSMAESsdAC1RNFxWMyJOXFxVSzAcAApIFgAzNAgAIkM/PDMQDA84Q0VHT1ZcXFxcXFVcUjcVKU0nAy5SXFlNSUdRUFRXV1BOVkUhAAA="],"うん、聞いてるよ。ひとことでいいよ。今、いちばんつらいのはどんなこと？":["line-005edc702d96367c.mp3","AAAZXFxcUxsAAAAAAAAAAAAAAAAAAAAAAAEYKkoIAE9ZPTxRQ05cXDcAAAAAAAAAAAAAAAAAAAAAAAAACBoADlwbHFxGBS1KLgsyNDUuNTo3NDQ6SEMqAAAAAAAAAAAAAAAAAAAADU9XU09HPzwyCgASRTYATlxbV1gWBA1NQlxcXFxcXFxVUUc+NRU9SUxJRDIHDBoAAB02REwvAAAA"],"話せるところだけでいいよ。ここに書いてくれた言葉、そのまま信頼できる人に送ってもいいんだよ。":["line-3a98e9d7ff10a714.mp3","AAAKKFxcXFxcHBlcXFxcGBJHNQMXTFlVWEsYU0UGFlxRGFxcWzoVJ0dcXFtcXFxYUFIsAgAAAAAAAAAAAAAAAAAAPAUERlxXVk4+ERA8XFxPHgYyHgAKKi05JAAAIBQAAx4TACAzLBUxTVBMPzctIw0JBjlBQT9ASUVFR01HPB4bHzxHQUBDRUdBOzU2Oh4ACig8PUBBHQcADDM3OzgzMRkABzInAAAAKkRIQzYyMTlAQ0RJPTg4NzU3Njc3KgMAAA=="],"楽しみにしてた日がぽっかり空いちゃうの、さみしいね。いちばん会いたくなるのって、どんなとき？":["line-2b4d829138a4256b.mp3","AAACH0VcXFhaMSMpVFxcXFxcXFxIJBUAIkgzAyc1IxUSPjUKIUNHRUE6KhkRAAAAAAAAAApDIAAAABhcXEJcXFxcVU5KCQAZPUdDPkA/SlFcXFxJMBoAAAAAAAcVLkBHTk84ICUqPlVRSENCSFBTTTcfAAAAAAAAAAAAAAAAAAAAAAAHLwUAGS0tAzpcXFNSVlpaUxIAUFMGGUlUUkhFTEtRUVNRTks1AAAAAAAAABJCPzcyKR4YBwAbUUxOTEVCPQQAIB8AAA8JBSAsO0ErBQAA"],"すぐに気持ちを切り替えなくてもいいよ。もし話したくなったら、今も覚えてる場面をひとつ聞かせて。":["line-3773061975d7c50f.mp3","AAAAAAAAAAAAAAAAAAURHVwoFFxcXFExABAST1xcVy8AFzFISTMAAw9DF1wRAA5HRUhNVlEzBgsABz1LVFBGOis4R1VPSEVAPUE5FgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlcXDUsWVooOlFJRjccEQANKg8AGkFKQzcrAAAKKTE2QUpTRS0VAAAAAAAAAAAAAAAAAAAAAAA6XFxcXFxcXFxaXFxOKS9cXFxcMAIYUkpFTCU8UExNUkxJRURDRklSV1RZTDIPFAAAPlwzABYMABYVAQcoOSEQESoMAAAxR1FCIAAAAAA="],"そこまで抱えてたんだね。ちゃんと話そうとしなくていいよ。今日いちばんこたえたのは、どんなこと？":["line-71a5a0f3feacc2c1.mp3","AAAAAAAAAAAAAAAAAAQWP0cBKk1cXFxcUyNcMBAYKRwAEUlWVEYMFFwvAkxRSVJFMDJATlFXXDICAAAAAAAAAAAAAAAAAAAAAAAAAAAAERdDT1NcRg4WTzciLkxcXFNEGhU8XFxcFBJQRSIgGVlcW08cBhIAAABUVEMgACNDVUtMRkZXXFxcWTMNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMMHFRcXFI+LyMHAAAZSFMLU1xcXFMtAiZbNQAJU1xZUjsGDDMwLjEuJSQlJiUkIiIjEwAgUFxbU0YyEgAUHAAADhkcHh0QAAA="],"何を言えばいいかわからないくらい、しんどい日もあるよね。少しだけ、話せそうなところから聞かせて。":["line-00bb124d076afd75.mp3","AAAAAAAAAAAAADdVXFxcXFxcXFxMUU5DU1xRPldRR0c/KAAPKzUyMyAAGlFNXFxbW1hNRj0LAA9DOzY2KyAAAAQFAgAAABEqOEpcXFxaXFxcXFwmET1LS0I8Rk1SXFVAMy43RklCNxUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAER8fFTUyJSUeBzQ3CgAAJzkzFgADBwoKBgAAAAAQMlBYVUc0DhZTPA4ZPkVCSlJQRiILMhoLLko2UTAGIjkqRj4NFBQADCwoDRMrMQAAHTUxFwAAAAA="],"その人のこと、心配だね。まずは「話してくれてありがとう。今、自分を傷つけそう？」って聞いてみて。今すぐ危ないときは、そばにいられる人や現地の救急に助けを求めてね。":["line-5aff16feebbdfdb7.mp3","AAAIFR5GSktPVFIxGAAAEVFPRD1EPhQGEDIIABQ1Pzw/MyMmMilDRkItAAA8QUBFMzFISUdFSUpRW1AnAAAAAAAAAAAAAAAAAAAALUZNW0oPHzpVSUhHSkMwAAAAAAAAAAAAAAIRMEFJTExLMh0ADVEaAAAUUjlNRRQAABY/QD47QTpCXCs+XEUEAA44OiwfBQAAAAAAAAAAAAAAAAAAAAAAAC1cXFxcU0xJHwAAAAAAAAANK0g4ACZcXFxcXDsGGTMoFU9EDxEdADZcSSEjOFJQUU43CQAAAAAAAAAAAAAAAAAlLQIUHjFIIQAWSUdMTkIQABU1JRoGAAAAAAAAAAAAAAAAAAAISVxcXFxcThwUGENGM0lAOEA4JVxcVlxcXFgLEEoyBBEkNiQ9TE1GNSQQAAAAAAAAAAAAAAAAAAAAAAsUKUpDBlxcWVtcW1hZU1FcXElcXExbXE8aAAA/XFxcTUVGSEZAHgASWVxcVjARKD1QUUYzAw8QXFxRDBE+VFZcW1YzBC4/NyEaADpcXFxTTEhCGwI/S1FORgoNOkBAPkNJSz0dAAAAAA=="],"うん、聞きたい。ライブでも、ふとしたひとことでも。今、いちばんに浮かんだのはどんな場面？":["line-bd922ba10b19d99d.mp3","AAAAAAAgKklQTlJRTjUGABgyIgAAFRkNAAAJOzc0JxYAAAAAAAAAAAAAAAAAAAAAAAsiQU5ZV1QhIEhbPj5cXFxcXFxcXFxFLgMAAAAAAAAAAAAAAA0MABM9QSwsIgAAKiooDxMGAAA2RRUADSU2DQAOKjIdIC8jLCgqLSkcDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApHXFxcXFBLQSwFIygACCRcRjdcXFlcW1xcV1NJCQAbPktOU05BS0RMUklBOjgiAjRaXFxcUDczGgsyLzM7OTo9Qjk3FgAAAA=="],"会えなくなってから、ふと会いたくなるときってあるよね。今、思い浮かんだ場面があったら聞かせて。":["line-09ba37b783f92159.mp3","AAAAADlLT1NcVFVSHgBAR0xPTBwAAB40AAAXNjhBUlpXTT0pHwQAAAAAAAAAAAABDQAAUVYtAAAuPUhNHwFGQgAOSUlQT0dDQwcXOBQCCCUkAQAAADAyLTU8NkI8MCYpOUJDSUVANScPAAAAAAAAAAAAAAAAAAAAAAAAAAAAXFxcXEswCQAAAAAAAAAAAAAAAAAAABRcXFxcXFxcXFxcVBIAGUlcXFxcM1cdCUpKTlxaVFBLIjc6NAAAADUxKi4iABQNABIyKA4LMSEAADFPSzQQAAA="],"うん、聞くよ。今日はどんなことがあった？　話したいところからでいいよ。":["line-b899120a63970803.mp3","AABAXFxQJAAAAAAAAAAAAAAAAAAAAAAAAAASEQAAABpcXFxcWltLGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAERhMXFxcW1xYSEQ9HgAOXFxcXFRTS0QfABQwEAAwSDQAMjMxNzwQAAAAACk+ODIXAAAAAAAAAAAAAAAAAAAAAAAAAAAKOFxcXFxQJR8AAEZcW1MNGTwPAChERlFJDAAiOTQ1NCsAJ0g+MRU9SFdUUENDQz9KTB8AAAAA"],"そっか。もう少し聞いててもいい？　いちばん心に残ってるところ、聞かせて。":["line-dd8d55a625806a68.mp3","AAAIERsTDQAAAAAAAAAAAAAsJhwAAAAAAAAAAAAAAAAAAAAAAAAALlxcXEkdIAcFGVw8NTAfABAWTFwqDFw4Ck9bXFxYUFNbXFxcWlJUW1Y1AAAAAAAAAAAAAAAAAAAAAAAAAC1WGwspVR86XFxLQRoyTQgLT1xMXFNaVVlTS0A1BxBAWioAAB5QPzVCHQAgNBIAFUJHUFxcShkDAAAAAAYTCwAqSS8YEkE8BgAaUkcaAAAAAAAAAAA="],"うん、話してくれてありがと。もう少し話したくなったら、続きも聞かせてね。":["line-ca927e9ff4c82a0b.mp3","AAARMFxcUD8oDAoUM1xcXFU/JikWBRM2CQAeTjNPTB0GAg5SRSYEBQNDTCBOMw81LwcEKTkhBwACBAMCAwAAAAIAAgACKlxcXFxcGRwNBBxFXEsfIiZINiE+WVxcXFpAIRwFE0EbBBRHVVpVTzQLBQUpNDZIWVhTQC8dDAQFBQAAAgICAgIAAAMBAgYEBQYDBAIFAAAAAhElJBwfXEEHGD9cXFxWLxQcGAQbNEEpFywwBQU2QlNYWFdEEgUAAg=="],"うん、また話したくなったときでいいよ。今日はここで、いっしょにひと息つこっか。":["line-22b38129718fba85.mp3","AAAUSlxcXFw+IQoAAAUFAAAAADFWPwkqXFxaEg0HAAAdUVxcVicQCEweEFBcXEkOODUHQR8EPiAxPjo/REA+QDw+RVM2AwAAAAAAAAAAAAAAAAA7XFxcUVVcU083FAMxNw8ERz8XTlBLIQAAAAAAAAAAL00sFxQcIlVcWVpZVi8PAABLVlxTBwMrLgcLGwsOP1QoBgAAJlYvAgAAAA=="],"卒業おめでとう！　今日までおつかれさま。いちばん思い出に残ってることって、なんだろう？":["line-e12cc88b190aad86.mp3","AAAGERdSUg8AAA8mT1xZDSpcXFxcXFxcWBcAIUc3NEdMPhVcXB0KJFxcQgUAAAAAAAAAAAAAGTlcXFxMUU9PMhQ9NzcjAgwVAAw8PERGHxEtOkNJXFo/BwAAAAAAAAAAAAAAAARAFgEcLU4fTVxcXFlLGwEAIjo+QkhFQyZKWElIUEtGQzEFFFdABQAASFE8VTMKOzoJE0VDHAQAAFJUTkEgAAAAAAAAAAAAAABCVVZTPllPQkpJTk9GGgAAAA=="],"来てくれてありがとう。今日はどんな話しよっか？":["line-5765d66f5458c821.mp3","AAAKBwAHOi4AABUuHzk6EQAFL0M4Nyk7JQlMQSwAAD1XWltcNAMAAAAAAAAAAAAAAAALH1xcXFxcXFJFDgtVXFZWXFxYRjssNkNHSElCOhUeHzRORCwCAAAABBIZIiInWlxJGgIAAAogJi45Vlw1CQAAAA=="]};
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

function et(){let[e,t]=(0,n.useState)("neutral"),[a,i]=(0,n.useState)(ee),[s,l]=(0,n.useState)(ee),[o,c]=(0,n.useState)(!1),[d,h]=(0,n.useState)(!1),[u,E]=(0,n.useState)(!1),[y,j]=(0,n.useState)(""),[R,A]=(0,n.useState)(!1),[N,M]=(0,n.useState)(!1),[L,k]=(0,n.useState)(""),[C,P]=(0,n.useState)(null),[hairStyle,setHairStyle]=(0,n.useState)("long"),[U,O]=(0,n.useState)([]),[D,F]=(0,n.useState)(0),z=(0,n.useRef)(0),B=(0,n.useRef)(null),X=(0,n.useRef)(null),H=(0,n.useRef)({}),speechClock=(0,n.useRef)(null),voiceMedia=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e="uniform";try{if(localStorage.getItem("reona-room.hair")==="short")setHairStyle("short");const saved=localStorage.getItem(Y);if(Object.hasOwn(V,saved))e=saved}catch{}P(e)},[]);const [activeQuote,setActiveQuote]=(0,n.useState)(null);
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
let G=(0,n.useCallback)((e,hair)=>{setReadyOutfit(e);try{localStorage.setItem(Y,e);localStorage.setItem("reona-room.hair",hair)}catch{}},[]);(0,n.useEffect)(()=>{let e=()=>E(typeof Audio==="function"||"speechSynthesis"in window&&window.speechSynthesis.getVoices().some(e=>e.lang.startsWith("ja")));return e(),window.speechSynthesis?.addEventListener("voiceschanged",e),()=>{window.speechSynthesis?.removeEventListener("voiceschanged",e),stopReonaAudio(voiceMedia),window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current)}},[]);let $=(0,n.useCallback)((e,t=d,emotion)=>{const teary = emotion === "cry";let a=++z.current;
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
let n=window.speechSynthesis.getVoices().filter(e=>e.lang.startsWith("ja") && (!personalCaption.current || e.localService));if(!n.length)return void j(personalCaption.current ? "この端末では、思い出を含む返事は字幕で表示します。" : "日本語音声が見つからないため、字幕でお楽しみください。");let i=new SpeechSynthesisUtterance(recordedReadings.get(e) ?? chekiLines.find(line => line.text === e)?.reading ?? e);i.lang="ja-JP",i.voice=n.find(e=>/Kyoko|O-Ren|Nanami|Haruka|Google 日本語/i.test(e.name))||n[0],i.rate = teary ? 0.90 : 0.94, i.pitch = teary ? 1.01 : 1.05, i.volume = teary ? 0.91 : 1,i.onboundary=event=>{if(z.current===a)followSpeechBoundary(clock,event)},i.onstart=()=>{
  if(z.current!==a)return;
  clock.setPlaying(true);clock.native=true;clock.started=clock.at=performance.now();clock.offset=0;
  if(B.current)clearTimeout(B.current);
  B.current=setTimeout(r,18e3)
},i.onpause=()=>clock.setPlaying(false),i.onresume=()=>clock.setPlaying(true),i.onend=r,i.onerror=e=>{r(),z.current===a&&"interrupted"!==e.error&&"canceled"!==e.error&&j("音声を再生できませんでした。字幕はそのまま楽しめます。")},j("端末の日本語音声で再生しています。");window.speechSynthesis.speak(i)};
j("");
const clip=recordedReonaLines[e];
if(clip&&typeof Audio==="function"){try{startReonaAudio(voiceMedia,clip,clock,()=>z.current===a,r,systemVoice,teary)}catch{systemVoice()}}
else systemVoice()},[d]),q=(0,n.useCallback)((e,a,r=!1,aloud,quote=null,personal=false)=>{personalCaption.current=personal;setActiveQuote(quote);autoStageSmile.current=r&&e==="stageSmile";if (!a) { H.current.support=null; H.current.listening=false; }
  const linesFor = e === "happyTeeth" ? "happy" : expressionChoiceId(e);
  let s=a||chooseCareLine(H.current,"expression-"+linesFor,expressionReplies[linesFor]);t(e),F(e=>e+1),i(s),$(s,aloud,e),r&&O(e=>[...e.slice(-15),{role:"assistant",content:s,quote}])},[$]);(0,n.useEffect)(()=>{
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

const changeVoice=enabled=>{h(enabled),j(""),enabled?$(a,true,e):stopRoomSpeech()};
(0,n.useEffect)(() => {
      if (!N && !visualOnly && !meetOpen) return mountMobileChat(roomNode.current);
    }, [N, visualOnly, meetOpen]);
    const [entryStarted,setEntryStarted]=(0,n.useState)(false);
    const conversationActive = entryStarted || U.length > 0 || L.length > 0;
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
const renderChatForm=expanded=>(0,r.jsxs)("form",{className:expanded?"chat-form focus-chat-form":"chat-form",onFocus:expanded?()=>{setTyping(!0),setRailOpen(!1)}:undefined,onBlur:expanded?event=>{event.currentTarget.contains(event.relatedTarget)||setTyping(!1)}:undefined,onSubmit:e=>{e.preventDefault(),W();expanded&&matchMedia("(pointer: coarse)").matches&&e.currentTarget.querySelector("input")?.blur()},children:[(0,r.jsx)("input",{value:L,onFocus:()=>setEntryStarted(true),onChange:e=>k(e.target.value),maxLength:600,placeholder:"「こんにちは」「応援して」など…","aria-label":"キャラクターへのメッセージ"}),(0,r.jsx)(T,{type:"submit",size:"icon",className:"send-button","aria-label":"メッセージを送る",onMouseDown:expanded?event=>event.preventDefault():undefined,disabled:!L.trim(),children:(0,r.jsx)(v.A,{size:19})})]});let et=I.find(t=>t.id===expressionChoiceId(e));return(0,r.jsxs)("main",{ref:roomNode,className:"room "+(N||visualOnly?"room-focus":"")+(N&&typing?" room-typing":"")+(visualOnly?" room-visual-only":"")+(meetOpen?" room-meeting":""),children:[(0,r.jsxs)("header",{className:"room-header",children:[(0,r.jsxs)("div",{className:"wordmark",children:[(0,r.jsxs)("span",{className:"logo-mark","aria-hidden":"true",children:["R",(0,r.jsx)("span",{children:"✦"})]}),(0,r.jsxs)("span",{children:["REONA ",(0,r.jsx)("b",{children:"ROOM"})]})]})]}),(0,r.jsxs)("div",{className:"room-layout",children:[(0,r.jsxs)("section",{className:"stage","data-full-body":fullBody||undefined,"data-lighting":roomScene==="tower-records"?towerLight:undefined,"data-room-scene":roomScene==="default"?undefined:roomScene,"aria-label":"れおなをイメージした2Dファンアート",children:[(0,r.jsx)("div",{className:"ambient-orbit orbit-one","aria-hidden":"true"}),(0,r.jsx)("div",{className:"ambient-orbit orbit-two","aria-hidden":"true"}),(0,r.jsxs)("div",{className:"stage-top",children:[(0,r.jsx)(AppearancePicker,{kind:"outfit",caption:"衣装選択",value:C??"uniform",onSelect:P,choices:outfitLabels}),C&&(0,r.jsxs)("div",{className:"room-display-menu",children:[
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
              onChange:event=>setRailVisible(event.target.checked)}),"表情ボタンを表示"]}),
            (0,r.jsx)("button",{type:"button",onClick:enterVisualOnly,"aria-describedby":"room-visual-hint",
              children:"キャラクターのみ表示"}),
            (0,r.jsx)("small",{id:"room-visual-hint",children:"画面をタップするか、Esc で戻れます。"})
          ]})
        ]}),(0,r.jsxs)("button",{
  type:"button",className:"stage-screen stage-voice",disabled:!u,"aria-pressed":d,
  "aria-label":d?"音声をオフにする":"音声をオンにする",
  title:d?"音声をオフにする":"音声をオンにする",onClick:()=>changeVoice(!d),children:[
    (0,r.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,
      strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:[
        (0,r.jsx)("path",{d:"M11 5 6 9H3v6h3l5 4z"}),
        (0,r.jsx)("path",{d:d?"M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14":"m16 9 5 6m0-6-5 6"})
      ]})
  ]}),y&&(0,r.jsx)("p",{className:"voice-note",role:"status",children:y}),N&&(0,r.jsxs)("button",{
          type:"button",className:"stage-screen","aria-pressed":nativeScreen,
          "aria-label":nativeScreen?"全画面表示を終了":"全画面表示にする",
          onClick:()=>changeNativeScreen(),children:[
            nativeScreen?(0,r.jsx)(m.A,{"aria-hidden":true}):(0,r.jsx)(g.A,{"aria-hidden":true}),
            (0,r.jsx)("span",{className:"screen-label",children:nativeScreen?"全画面を終了":"全画面"})
          ]
        }),N&&screenMessage&&(0,r.jsx)("span",{className:"screen-status",role:"status",children:screenMessage}),(0,r.jsx)(T,{variant:"ghost",size:"icon",className:"stage-expand","aria-label":N?"通常表示に戻す":"キャラクターを大きく表示",onClick:()=>{if(N)changeNativeScreen(true);else M(true)},children:N?(0,r.jsx)(m.A,{}):(0,r.jsx)(g.A,{})})]}),(0,r.jsx)(AppearancePicker,{kind:"hair",caption:"髪型選択",value:hairStyle,onSelect:setHairStyle,choices:{"long":"ロング","short":"ショート"}}),(0,r.jsxs)("div",{className:"stage-caption","aria-hidden":"true",children:[(0,r.jsx)("span",{children:"Reona"}),(0,r.jsx)("span",{children:"A LITTLE MOMENT"})]}),(0,r.jsx)(K,{outfit:C,hairStyle,emotion:e,speaking:o,reactionId:D,photoLean:activeQuote?.lean??0,fullBody,speechClock,onReady:G,onTouch:()=>{A(false);q(e)}}),(0,r.jsxs)("div",{className:"dialogue-bubble "+(o?"is-speaking":""),"data-greeting":!N&&!visualOnly&&!meetOpen&&!conversationActive?"":undefined,"aria-live":"polite",children:[(0,r.jsxs)("div",{className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"れおな"}),H.current.support&&(0,r.jsx)("a",{href:"https://www.mhlw.go.jp/mamorouyokokoro/",target:"_blank",rel:"noopener noreferrer",children:"相談先を探す（厚生労働省）"}),activeQuote&&(0,r.jsx)("small",{className:"quote-source",children:quoteCaption(activeQuote)}),messagePlaying&&(0,r.jsxs)("span",{className:"waveform","aria-hidden":"true",children:[(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{})]})]}),(0,r.jsx)("p",{"aria-label":a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[s,(0,r.jsx)("span",{className:o?"text-caret":"text-caret hidden-caret"})]})})]}),railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-expressions",ref:railNode,onKeyDown:event=>{
      if(event.key==="Escape" && railOpen){
        event.stopPropagation();setRailOpen(false);railNode.current?.firstElementChild?.focus();
      }
    },children:[(0,r.jsx)("button",{type:"button",className:"focus-expression-toggle","aria-expanded":railOpen,"aria-controls":"focus-expression-list",onClick:()=>{setRailOpen(open=>!open);setMemoryOpen(false);},children:"表情 · "+(et?.label??"いつもの")}),railOpen&&(0,r.jsx)("div",{id:"focus-expression-list",className:"focus-controls",role:"group","aria-label":"表情の選択",children:[...I.map(t=>(0,r.jsx)("button",{type:"button","aria-pressed":et===t,title:t.id==="stageSmile"?"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,onClick:()=>{selectExpression(t.id);closeExpressionMenu()},children:t.label},t.id)),
      (0,r.jsx)("button",{type:"button",className:"expression-autoplay","aria-pressed":R,
      onClick:()=>{A(value=>!value);closeExpressionMenu()},children:R?"再生を止める":"おまかせ再生"})]})]}),(0,r.jsxs)("div",{className:"stage-bottom",children:[(0,r.jsx)("span",{children:"キャラクターをタッチしてみて"})]})]}),(0,r.jsxs)("aside",{className:"control-panel",children:[(0,r.jsxs)("section",{className:"conversation-section","aria-labelledby":"conversation-heading","data-starters-open":entryStarted&&!U.length&&!L?"true":undefined,children:[(0,r.jsxs)("div",{className:"conversation-heading",children:[(0,r.jsx)("h1",{id:"conversation-heading",tabIndex:-1,children:"ひとこと会話"}),conversationActive&&(0,r.jsx)("button",{type:"button",className:"conversation-finish",onClick:finishPersonalConversation,children:"会話を終える"})]}),H.current.momentText&&(0,r.jsx)("p",{className:"conversation-memory-note",children:"思い出と履歴は「会話を終える」で消えます。"}),(0,r.jsx)("div",{className:"suggestions",children:["思い出をひとつ話したい","会えなくてさみしい","今日はちょっと聞いて"].map(choice=>(0,r.jsx)("button",{type:"button",onClick:()=>W(choice),children:choice},choice))}),U.length>0&&(0,r.jsxs)("div",{className:"chat-history","aria-label":"会話履歴",children:[U.map((e,t)=>(0,r.jsxs)("div",{className:"chat-message "+e.role,children:[(0,r.jsx)("small",{children:"user"===e.role?"あなた":e.quote?quoteCaption(e.quote):"れおな · 創作"}),(0,r.jsx)("p",{children:e.content})]},t)),(0,r.jsx)("div",{ref:X})]}),!N&&renderChatForm(false),(0,r.jsxs)("details",{className:"chat-more",children:[(0,r.jsx)("summary",{children:"気分に合わせて、ひとこと"}),(0,r.jsx)("div",{className:"suggestions",children:["話を聞いて","ちょっと不安","手を振って","お腹すいた","チェキ撮ろう"].map(choice=>(0,r.jsx)("button",{type:"button",onClick:()=>W(choice),children:choice},choice))}),(0,r.jsx)("div",{className:"quote-buttons",children:J.map((e,t)=>{let a=Z[t];return(0,r.jsxs)("button",{onClick:()=>{A(!1);
const topic = e.id === "encourage" ? "cheer" : e.id === "tea" ? "rest" : null;
const line = topic && careTopics.find(item=>item.id===topic);
q(e.emotion,line ? chooseCareLine(H.current,"button-"+topic,[e.text,...line.lines]) : e.text)},children:[(0,r.jsx)(a,{size:14}),e.title]},e.id)})})]})]}),(0,r.jsxs)("section",{className:"memory-section","aria-labelledby":"memory-heading",children:[(0,r.jsx)("h2",{id:"memory-heading",children:"特典会でもらった言葉"}),(0,r.jsx)("p",{className:"memory-guide",children:"動画かチェキを選ぶと、メッセージが表示されます。音声がオンのときは、れおなが読み上げます。"}),(0,r.jsx)("div",{className:"memory-choices",children:[["video","動画メッセージ"],["cheki","チェキメッセージ"]].map(([icon,label])=>(0,r.jsxs)("button",{type:"button",onClick:()=>W(label,undefined,false),children:[(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon))}),activeQuote&&(0,r.jsxs)("div",{className:"memory-reading",children:[(0,r.jsx)("small",{children:quoteCaption(activeQuote)}),(0,r.jsx)("p",{children:activeQuote.text}),activeQuote.kind==="cheki"&&(0,r.jsxs)("label",{className:"cheki-picker",children:[(0,r.jsx)("span",{children:"チェキを選ぶ"}),(0,r.jsx)("select",{"aria-label":"チェキを選ぶ",value:activeQuote.source,onChange:event=>{const choice=event.currentTarget.selectedOptions[0];W("チェキ "+choice.value,undefined,"チェキ · "+choice.label)},children:chekiByDate.map(card=>(0,r.jsx)("option",{value:card.source,children:card.dateLabel+"　"+card.scene},card.source))})]})]})]}),(0,r.jsx)("ul",{className:"connection-note",children:["「動画メッセージ」は制作者が特典会で受け取った動画の書き起こしです。","「チェキメッセージ」はチェキに書かれた言葉を読みやすく整えたものです。","ひとこと会話や表情のセリフは、SNSや特典会での言葉を参考に創作したものです。","読み上げには本人の声をベースに作った合成音声を使用しています。"].map(note=>(0,r.jsx)("li",{children:note},note))})]})]}),N&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-interactions",children:[renderFocusMemories(),renderChatForm(true),conversationActive&&!meetOpen&&(0,r.jsx)("button",{type:"button",className:"conversation-finish","aria-label":"会話を終える",title:"会話を終える",onClick:finishPersonalConversation,children:"終了"})]}),visualOnly&&(0,r.jsx)("button",{type:"button",className:"room-visual-return","aria-label":"キャラクターのみの表示を終了",onClick:exitVisualOnly})]})}}},e=>{e.O(0,[718,441,794,358],()=>e(e.s=1613)),_N_E=e.O()}]);