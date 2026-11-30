(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{1613:(e,t,a)=>{Promise.resolve().then(a.bind(a,3340))},3340:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>et});var r=a(5155),n=a(2115),i=a(9401),s=a(4757),l=a(6915),o=a(3068),c=a(1906),d=a(2140),h=a(7603),u=a(4893),m=a(5408),g=a(8962),p=a(6272),x=a(9267),f=a(6619),v=a(9383),b=a(4614),w=a(2298),E=a(8460),y=a(741),j=a(9722),R=a(622);function A(...e){return(0,R.QP)((0,j.$)(e))}let N=(0,E.F)("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function T({className:e,variant:t="default",size:a="default",asChild:n=!1,...i}){let s=n?y.bL:"button";return(0,r.jsx)(s,{"data-slot":"button","data-variant":t,"data-size":a,className:A(N({variant:t,size:a,className:e})),...i})}var M=a(1419);function S({className:e,size:t="default",...a}){return(0,r.jsx)(M.bL,{"data-slot":"switch","data-size":t,className:A("peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",e),...a,children:(0,r.jsx)(M.zi,{"data-slot":"switch-thumb",className:A("pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground")})})}const stageLines = {
  encore: "アンコール、ありがとう！　じゃあ、もう一回いくよ！",
  review: "楽しんでくれたんだね。わたしも、すっごく楽しかった！",
  cheer: "声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！"
};
let I=[{id:"neutral",label:"いつもの",english:"NATURAL",frame:0},{id:"shy",label:"照れる",english:"SHY",frame:2},{id:"happy",label:"笑う",english:"SMILE",frame:3},{id:"angry",label:"むくれる",english:"POUT",frame:4},{id:"wave",label:"手を振る",english:"HELLO",frame:0},{id:"cry",label:"うるうる",english:"TEARS",frame:7},{id:"stageSmile",label:"ステージ笑顔",english:"STAGE SMILE",frame:3}],_={stageSmile:[stageLines.cheer],neutral:["こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？","急がなくて大丈夫。のんびり話せる時間って、いいね。","窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。"],shy:["えっ、ちょっと照れちゃうね。……でも、ありがとう。","ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。","急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。"],happy:["ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。","それ、いいね！　なんだか次の一歩が楽しみになってきた。","笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。"],angry:["もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。","むう。おやつの最後のひとつ、どうやって分けようかな。","休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。"],wave:["やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。","おかえり。今日もおつかれさま。ひと息つくところから始めよっか。","またね。残りの時間も、穏やかに過ごせますように。"],cry:["あれ、ちょっとうるうる。優しい言葉って、じんわりするね。","ほっとしたら、目がうるんじゃった。……ありがとう。","ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。"]},L={x:392,y:223,width:280,height:238},k=[{x:459,y:287,rx:59,ry:46},{x:597,y:281,rx:57,ry:46}],C=[{x:449,y:344,rx:44,ry:31},{x:607,y:334,rx:42,ry:32}],P={x:538,y:418,rx:66,ry:37},U=[[.8461,-.0327,.0335,.822,235.71,259.47],[.8491,-.0284,.0189,.8343,236.74,257.69],[.8521,-.0282,.0281,.8239,236.41,258.32],[.8506,-.0269,.0163,.8353,236.84,257.41],[.8496,-.0272,.0215,.8393,236.68,257.61],[.8521,-.0302,.033,.8291,236.42,258.71],[.8508,-.0293,.0315,.829,236.3,258.65],[.8515,-.0272,.0219,.8395,237,257.52]],O={neutral:0,wave:0,shy:2,happy:3,angry:4,cry:7};function D(e,t){let a=document.createElement("canvas");a.width=e,a.height=t;let r=a.getContext("2d");if(!r)throw Error("表情を描画できませんでした。");return{canvas:a,context:r}}let F={uniform:{wrist:[885,723],elbow:[846,1050],palmEdge:854,elbowEdge:811},stage:{wrist:[882,704],elbow:[815,1008],palmEdge:858,elbowEdge:787}};function z(e,t,a){let r=Math.max(0,Math.min(1,(a-e)/(t-e)));return r*r*(3-2*r)}
// The raised hand overlaps the jacket seam and the gold epaulette. Follow the
// inside edge of the visible hand and forearm so the shoulder stays on the torso.
function waveInnerEdge(y, arm) {
  if (y < 594) return 779 + 46 * z(532, 594, y);
  if (y < 700) return 825 + (arm.palmEdge - 825) * z(594, 700, y);
  return arm.palmEdge + (arm.elbowEdge - arm.palmEdge) * z(706, arm.elbow[1] - 35, y);
}
function waveClip(arm) {
  const path = new Path2D();
  path.moveTo(1024,400);
  for (let y = 400; y <= 1136; y += 8) path.lineTo(waveInnerEdge(y, arm), y);
  path.lineTo(1024,1136);
  path.closePath();
  return path;
}
function B(e,t,a,r){
  if(e<=779||t<=410||t>=r.elbow[1]+66)return[e,t];
  const edge=waveInnerEdge(t,r);
  if(e<=edge)return[e,t];
  let i=z(edge,edge+34,e)*z(410,452,t),[s,l]=r.wrist,[o,c]=r.elbow,d=a[1]*i*(1-z(l-30,l+42,t)),h=a[0]*i*(1-z(c-45,c+66,t)),u=e-s,m=t-l,g=Math.cos(d),p=Math.sin(d),x=s+u*g-m*p-o,f=l+u*p+m*g-c,v=Math.cos(h),b=Math.sin(h);return[o+x*v-f*b,c+x*b+f*v]}let X=(e,t,a)=>Math.max(t,Math.min(a,e));function H(e,t,a){let r=X((a-e)/(t-e),0,1);return r*r*(3-2*r)}// Coordinates are in the 1024 × 1536 portrait, measured along each resting lip line.
const lipShapes = {
  neutral: { opening: 11, seam: [[494,412],[508,417],[522,417],[536,418],[546,417],[558,414],[570,411],[581,406]] },
  shy:     { opening: 8.5, seam: [[495,415],[506,418],[519,420],[533,420],[538,421],[547,419],[558,417],[568,414],[575,411]] },
  happy:   { opening: 12, seam: [[495,415],[506,418],[519,419],[528,420],[535,421],[544,419],[556,417],[566,415],[574,411]] },
  angry:   { opening: 6, seam: [[514,423],[521,420],[528,418],[534,419],[541,417],[546,418],[552,420],[557,422]] },
  cry:     { opening: 6.5, seam: [[510,422],[518,420],[527,418],[534,419],[540,418],[546,418],[553,419],[560,421]] }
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
function createStageSmile(portrait, happyTile, openTile) {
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
      const sx=center+(x-center)/(1+.12*xFade);
      const u=X((sx-495)/79,0,1), arch=Math.pow(Math.sin(Math.PI*u),.75);
      const lipMask=H(483,496,sx)*(1-H(573,586,sx));
      const seam=seamAt(sx);
      const smileEdge=411.7-3.9*u+5.0*(1-Math.pow(2*u-1,2));
      const upper=seam+(smileEdge-seam)*lipMask;
      const gap=(15.5+level/14*10)*arch, lower=upper+gap;
      const fixedTop=top+1,fixedBottom=top+height-2;
      const toothMask=H(.075,.32,u)*(1-H(.68,.93,u));
      const toothHeight=4.8*toothMask;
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
          const toothLight=H(.4,2.0,depth)*(.62+.38*arch);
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
    `);if(!(i=r.createProgram()))throw Error("Portrait program could not be allocated");if(r.attachShader(i,h),r.attachShader(i,u),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(r.getProgramInfoLog(i)||"Portrait program linking failed");if(r.useProgram(i),s=r.createBuffer(),l=r.createBuffer(),o=r.createTexture(),!s||!l||!o)throw Error("Portrait buffers could not be allocated");let m=new Float32Array(65*83*4),g=new Uint16Array(64*82*6),p=0;for(let e=0;e<82;e++)for(let t=0;t<64;t++){let a=65*e+t,r=a+1,n=a+64+1;g.set([a,r,n,r,n+1,n],p),p+=6}for(let[e,t]of(r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferData(r.ARRAY_BUFFER,m.byteLength,r.DYNAMIC_DRAW),["aPosition","aUV"].entries())){let a=r.getAttribLocation(i,t);if(a<0)throw Error(`Portrait attribute is missing: ${t}`);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,2,r.FLOAT,!1,16,8*e)}return r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,l),r.bufferData(r.ELEMENT_ARRAY_BUFFER,g,r.STATIC_DRAW),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.uniform1i(r.getUniformLocation(i,"uTexture"),0),r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),r.clearColor(0,0,0,0),{draw(n,i,l){if(r.isContextLost())return null;let c=Math.min(window.devicePixelRatio||1,2),d=Math.max(1,Math.round(n.width*c)),h=Math.max(1,Math.round(n.height*c));if((e.width!==d||e.height!==h)&&(e.width=d,e.height=h,r.viewport(0,0,d,h)),r.clear(r.COLOR_BUFFER_BIT),"none"!==l){r.bindTexture(r.TEXTURE_2D,o);let e="body"===l;r.texSubImage2D(r.TEXTURE_2D,0,e?0:L.x,e?0:L.y,r.RGBA,r.UNSIGNED_BYTE,e?t:a)}let u=0;for(let e=0;e<=82;e++)for(let t=0;t<=64;t++){let a=t/64,sourceY=e<=80?1536*e/80:e===81?1550:portraitHeight,r=sourceY/portraitHeight,[s,l]=function(e,t,a){if(a.reduced)return[e,t];a.arm&&([e,t]=B(e,t,a.angles,a.arm));let r=1-H(1080,1550,t),n=1-H(505,990,t);let i=e-530,s=t-610,l=(1-H(25,88,Math.min(Math.abs(e-347),Math.abs(e-723))))*H(505,930,t)*(1-H(1010,1135,t));
if(a.arm){
  const shoulder=H(635,738,e)*H(465,572,t);
  n*=1-Math.max(H(754,830,e)*H(385,455,t),shoulder);
  l*=1-shoulder*H(714,768,e);
}return[e-(t-1190)*a.bodyRoll*r+(-s*a.headRoll+a.turn)*n+l*a.hair,t+(e-520)*a.bodyRoll*r+(i*a.headRoll+a.nod)*n-a.breath*r]}(1024*a,sourceY,i);m[u++]=(n.x+s*n.scale)/n.width*2-1,m[u++]=1-(n.y+l*n.scale)/n.height*2,m[u++]=a,m[u++]=r}return r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferSubData(r.ARRAY_BUFFER,0,m),r.drawElements(r.TRIANGLES,g.length,r.UNSIGNED_SHORT,0),e},dispose:c}}catch(e){return c(),console.warn("Portrait mesh unavailable; using the Canvas renderer.",e),null}}let V={uniform:{label:"制服",portrait:"/reona-room/wardrobe/uniform.webp?v=d2f4f60f10",wave:"/reona-room/wardrobe/uniform-wave.webp?v=03eb324372"},stage:{label:"ステージ衣装",portrait:"/reona-room/wardrobe/stage.webp?v=bfedfd51ab",wave:"/reona-room/wardrobe/stage-wave.webp?v=06ae681c15"}},Y="reona-room.outfit",$=new Map;function q(e){let t=$.get(e);if(t)return t;let a=new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(`画像を読み込めませんでした (${e})`)),r.src=e}).catch(t=>{throw $.delete(e),t});return $.set(e,a),a}async function W(e){let t=V[e],[a,r,n]=await Promise.all([t.portrait,t.wave,"/reona-room/wardrobe/faces.webp"].map(q));return{outfit:e,portrait:a,wave:r,faces:n}}function K({outfit:e,emotion:t,speaking:a,reactionId:i,speechClock:clock,onReady:s,onTouch:l}){let o=(0,n.useRef)(null),c=(0,n.useRef)({emotion:t,speaking:a,reactionId:i});c.current={emotion:t,speaking:a,reactionId:i,clock};let d=(0,n.useRef)(null),[h,u]=(0,n.useState)(null),[m,g]=(0,n.useState)(!1),[p,x]=(0,n.useState)(0);(0,n.useEffect)(()=>()=>{d.current?.dispose(),d.current=null},[]),(0,n.useEffect)(()=>{if(!e)return;let t=!0;return g(!1),W(e).then(a=>{t&&o.current&&(d.current?d.current.setOutfit(a):d.current=function(e,t,a){let r=e.getContext("2d",{alpha:!0});if(!r)throw Error("キャラクターを表示できませんでした。");let n=t,i=function(e,t){let{canvas:a,context:r}=D(1024,portraitHeight),n=D(L.width,L.height),i=t.naturalWidth/4,s=t.naturalHeight/2;function l(e,a){let{rx:n,ry:o}=a,c=a.x-n,d=a.y-o,{canvas:h,context:u}=D(2*n,2*o),[m,g,p,x,f,v]=U[e],b=m*x-g*p;u.save(),u.translate(530-c,325-d),u.transform(x/b,-p/b,-g/b,m/b,0,0),u.translate(-f-e%4*i,-v-Math.floor(e/4)*s),u.drawImage(t,0,0),u.restore();let w=u.getImageData(0,0,h.width,h.height);for(let e=3;e<w.data.length;e+=4)w.data[e]>240&&(w.data[e]=255);u.putImageData(w,0,0);u.globalCompositeOperation="destination-in",u.translate(n,o),u.scale(n,o);let E=u.createRadialGradient(0,0,0,0,0,1);return E.addColorStop(.8,"#fff"),E.addColorStop(1,"#fff0"),u.fillStyle=E,u.fillRect(-1,-1,2,2),{tile:h,x:c-L.x,y:d-L.y}}let o=e=>k.map(t=>l(e,t)),c={blink:o(1),happy:o(3),angry:o(4),cry:o(7)},d=C.map(e=>l(2,e)),h=U.map((e,t)=>l(t,P)),stageEyes=c.happy.map(liftStageSmileEye),speakingPoses=new WeakMap,m=e=>n.context.drawImage(e.tile,e.x,e.y),g=null,p="",previousEmotion=null,transitionStart=null,transitionFace=null,motionPreference=matchMedia("(prefers-reduced-motion: reduce)");return{canvas:a,face:n.canvas,paint(t,i,s,l=i,o=e){let x=o!==g,f=[i>=.35,l>=.35],v=Math.round(14*Math.min(1,Math.max(0,s))),b=`${t}/${f[0]}/${f[1]}/${v}`;const now=performance.now();
if (t!==previousEmotion || x) {
  transitionStart=null;
  if (!x && !motionPreference.matches && (t==="stageSmile"||previousEmotion==="stageSmile")) {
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
if(!x&&b===p)return"none";p=b,g=o,x&&(r.clearRect(0,0,a.width,a.height),r.drawImage(o,0,0));let{x:w,y:E,width:y,height:j}=L;n.context.clearRect(0,0,y,j),n.context.drawImage(o,w,E,y,j,0,0,y,j),"shy"===t&&d.forEach(m);
const liveSmile=t==="stageSmile";
if (liveSmile) {
  n.context.save();n.context.globalAlpha=.36;n.context.translate(0,-2);
  d.forEach(m);n.context.restore();
}
for(let e=0;e<2;e++)liveSmile?m(stageEyes[e]):"happy"===t?m(c.happy[e]):f[e]?m(c.blink[e]):"angry"===t?m(c.angry[e]):"cry"===t&&m(c.cry[e]);const restingMouth = O[t] ? h[O[t]] : null;
if (restingMouth) m(restingMouth);
if (v || liveSmile) {
  let poses = speakingPoses.get(o);
  if (!poses) { poses = new Map(); speakingPoses.set(o, poses); }
  const style = t === "wave" ? "neutral" : t;
  let frames = poses.get(style);
  if (!frames) {
    frames = liveSmile ? createStageSmile(o, h[3], h[6]) : createSpeakingMouth(o, style, restingMouth);
    poses.set(style, frames);
  }
  m(frames(v));
}
if(leavingAlpha>0){
  n.context.save();n.context.globalCompositeOperation="destination-in";n.context.globalAlpha=1-leavingAlpha;
  n.context.fillStyle="#fff";n.context.fillRect(0,0,L.width,L.height);
  n.context.globalCompositeOperation="lighter";n.context.globalAlpha=leavingAlpha;
  n.context.drawImage(transitionFace.canvas,0,0);n.context.restore();
}
return r.clearRect(w,E,y,j),r.drawImage(n.canvas,w,E),x?"body":"face"}}}(n.portrait,n.faces),s=document.createElement("canvas"),l=document.createElement("canvas"),o=matchMedia("(prefers-reduced-motion: reduce)"),c=G(s,i.canvas,i.face),d=null,h=null,u=null,m=null,g=-1,p=0,x=!1,f=0,v=-1/0,b=0,w=0,E=-1/0,y=2.7,j=-1/0,R=0,N=0,T=0,M=0,S=0,I=0,_=0,V=!0;function Y(t){let a=e.getBoundingClientRect();a.width&&a.height&&(T=X((t.clientX-a.left)/a.width*2-1,-1,1),M=X((t.clientY-a.top)/a.height*2-1,-1,1))}let $=()=>{T=0,M=0},q=e=>{"mouse"!==e.pointerType&&$()},W=()=>{V=!0,E=-1/0},K=e=>{e.preventDefault(),c?.dispose(),c=null,u=null,V=!0},J=()=>{c=G(s,i.canvas,i.face),V=!0};function Q(t){var s,k,C,P,U,O,D,X;let G,Y,$,q,W;if(f=requestAnimationFrame(Q),document.hidden||t-v<(c?1e3/30-1:1e3/22-1))return;let K=Number.isFinite(v)?Math.min(.1,(t-v)/1e3):1/30;v=t,b+=K;let J=e.clientWidth,Z=e.clientHeight;if(J<1||Z<=40)return;let ee=a(),et=o.matches,ea="wave"===ee.emotion;g!==ee.reactionId&&(g=ee.reactionId,w=b),ea&&!x&&(p=b),x=ea;let er=1-Math.exp(-(7*K));S+=(T-S)*er,I+=(M-I)*er,_+=(S-_)*(1-Math.exp(-(2.6*K))),!et&&b>=y&&(j=b,R++,y=b+(R%7==0?.39:3.4+(1+Math.sin(1.71*R))*.88));let en=e=>{let t=(b-j-e)/.18;return!et&&t>0&&t<1?Math.sin(Math.PI*t):0};let ei=ee.speaking?speechAperture(ee.clock.current,t):0;N+=(ei-N)*(1-Math.exp(-K*(ei>N?29:23)));let es=ea?n.wave:n.portrait,el=i.paint(ee.emotion,en(0),N,en(.018),es),eo=Math.min(window.devicePixelRatio||1,2),ec=Math.round(J*eo),ed=Math.round(Z*eo),eh=e.width!==ec||e.height!==ed;if(et&&!V&&!eh&&"none"===el)return;V=!1,!m||es===m||eh||et||(l.width=e.width,l.height=e.height,l.getContext("2d")?.drawImage(e,0,0),E=b),m=es,eh&&(e.width=ec,e.height=ed,E=-1/0);let eu=et?1:H(0,.19,b-E),em=(G=Math.max(0,Math.min(J/1100,(Z-40)/1120)),{width:J,height:Z,scale:G,x:J/2-512*G,y:24}),eg=(s=b,k=b-w,C=ee.emotion,P=S,U=I,O=_,D=ea?F[n.outfit]:null,X=b-p,Y=H(0,.35,k),$="shy"===C?Y:0,q="happy"===C?Math.sin(9*k)*Math.exp(-(2.2*k)):0,W="angry"===C?Math.sin(12*k)*Math.exp(-(3*k)):0,{reduced:et,arm:D,angles:function(e,t=!1){if(t)return[0,0];let a=z(0,.75,e),r=2.8*e;return[.012*Math.sin(r)*a,.036*Math.sin(r-.38)*a]}(X,et),headRoll:.009*Math.sin(.59*s)+.022*P-.014*$,bodyRoll:.0023*Math.sin(.46*s)+.002*P,turn:5*P+2*W,nod:4*U+4*$-3*q,breath:3.2*Math.sin(1.4*s),hair:1.9*Math.sin(.96*s-.7)+(O-P)*7}),ep=null;try{ep=c?.draw(em,eg,el)??null}catch{c?.dispose(),c=null}r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,ec,ed),r.globalAlpha=eu,ep?r.drawImage(ep,0,0):function(e,t,a,n,s){let l=i.canvas;if(t.arm&&!t.reduced){if(!h){let e=document.createElement("canvas");e.width=1024,e.height=portraitHeight,h=e.getContext("2d")}if(h){if(u===a&&d){if("none"!==n){let{x:e,y:t,width:a,height:r}=L;h.clearRect(e,t,a,r),h.drawImage(i.face,e,t)}}else u=a,d=function(e,t){let clip=waveClip(t),a=262,r=document.createElement("canvas");r.width=Math.ceil(.66*a),r.height=Math.ceil(485.76000000000005);let n=r.getContext("2d",{willReadFrequently:!0});if(!n)throw Error("手振りを描画できませんでした。");n.drawImage(e,762,400,a,736,0,0,r.width,r.height);let i=n.getImageData(0,0,r.width,r.height).data,s=n.createImageData(r.width,r.height),l=a/r.width,o=736/r.height;return(e,c)=>{s.data.set(i);for(let a=0;a<r.height;a++)for(let n=0;n<r.width;n++){let c=762+(n+.5)*l,d=400+(a+.5)*o;if(c<=waveInnerEdge(d,t)-3||d<=410||d>=t.elbow[1]+66)continue;let h=c,u=d;for(let a=0;a<5;a++){let[a,r]=B(h,u,e,t);h+=c-a,u+=d-r}if(Math.abs(h-c)+Math.abs(u-d)<.01)continue;let m=(h-762)/l-.5,g=(u-400)/o-.5,p=Math.floor(m),x=Math.floor(g),f=m-p,v=g-x,b=0,w=0,E=0,y=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let a=p+t,n=x+e;if(a<0||n<0||a>=r.width||n>=r.height)continue;let s=(n*r.width+a)*4,l=(t?f:1-f)*(e?v:1-v)*i[s+3];b+=l,w+=i[s]*l,E+=i[s+1]*l,y+=i[s+2]*l}let j=(a*r.width+n)*4;s.data[j]=b?w/b:0,s.data[j+1]=b?E/b:0,s.data[j+2]=b?y/b:0,s.data[j+3]=b}n.putImageData(s,0,0),c.save(),c.clip(clip),c.clearRect(762,400,a,736),c.drawImage(r,762,400,a,736),c.restore()}}(a,t.arm),h.clearRect(0,0,1024,portraitHeight),h.drawImage(i.canvas,0,0);d(t.angles,h),l=h.canvas}}else u=null;r.save(),r.scale(s,s),r.translate(e.x,e.y),r.scale(e.scale,e.scale),t.reduced||(t.arm
  ? (r.translate(520,1190-t.breath),r.rotate(t.bodyRoll),r.translate(-520,-1190))
  : (r.translate(530+.65*t.turn,610+.65*t.nod-t.breath),r.rotate(.55*t.headRoll+t.bodyRoll),r.translate(-530,-610))),r.drawImage(l,0,0),r.restore()}(em,eg,es,el,eo),eu<1&&(r.globalCompositeOperation="lighter",r.globalAlpha=1-eu,r.drawImage(l,0,0),r.globalCompositeOperation="source-over"),r.globalAlpha=1}let Z=()=>{cancelAnimationFrame(f),v=-1/0,document.hidden||(V=!0,f=requestAnimationFrame(Q))};return e.addEventListener("pointerdown",Y),e.addEventListener("pointermove",Y),e.addEventListener("pointerup",q),e.addEventListener("pointerleave",$),e.addEventListener("pointercancel",$),s.addEventListener("webglcontextlost",K),s.addEventListener("webglcontextrestored",J),o.addEventListener("change",W),document.addEventListener("visibilitychange",Z),document.hidden||Q(performance.now()),{setOutfit(e){n=e,V=!0},dispose(){cancelAnimationFrame(f),e.removeEventListener("pointerdown",Y),e.removeEventListener("pointermove",Y),e.removeEventListener("pointerup",q),e.removeEventListener("pointerleave",$),e.removeEventListener("pointercancel",$),o.removeEventListener("change",W),document.removeEventListener("visibilitychange",Z),s.removeEventListener("webglcontextlost",K),s.removeEventListener("webglcontextrestored",J),c?.dispose()}}}(o.current,a,()=>c.current),u(e),s(e))}).catch(()=>{t&&g(!0)}),()=>{t=!1}},[e,p,s]);let f=!m&&(!h||h!==e),v=h?`${V[h].label}の玲緒菜・${I.find(e=>e.id===t)?.label}`:"玲緒菜";return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("div",{className:"portrait-window","aria-busy":f,children:(0,r.jsx)("canvas",{ref:o,className:"character-canvas",role:"img","aria-label":v,onClick:l})}),(m||f)&&(0,r.jsxs)("div",{className:h?"wardrobe-status":"character-loading",role:"status",children:[!h&&!m&&(0,r.jsx)("span",{className:"loading-ring"}),m?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{children:"衣装を読み込めませんでした。"}),(0,r.jsx)("button",{type:"button",onClick:()=>x(e=>e+1),children:"もう一度読み込む"})]}):(0,r.jsx)("span",{children:h?"着替え中…":"玲緒菜に会う準備をしています…"})]})]})}let J=[{id:"encourage",title:"応援して",text:"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。",emotion:"happy"},{id:"tea",title:"ひと休み",text:"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。",emotion:"neutral"},{id:"meet",title:"またね",text:"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。",emotion:"wave"}],Q=[i.A,s.A,l.A,o.A,c.A,d.A,p.A],Z=[h.A,u.A,c.A],ee="こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？";
const careTopics = [{"id":"danger","pattern":"死にたい|死のうと思|自殺したい|自分を傷つけたい|消えてしまいたい","emotion":"neutral","lines":["話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。"]},{"id":"listen","pattern":"聞いてほしい|聞いて欲しい|話を聞いて|話聞いて|ただ聞いて|ただ聴いて|聞いてくれる|相談にのって|相談に乗って|話してもいい","emotion":"neutral","lines":["うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。","もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。","ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。"]},{"id":"quiet","pattern":"言いたくない|話したくない|そっとして|黙って|静かにしたい|言葉にできない|言葉にならない","emotion":"neutral","lines":["うん。言葉はあとでいいよ。少し静かにしてようか。","わかった。今日はここで、ひと息つくだけにしよっか。","そっか。話したくなったところからでいいよ。"]},{"id":"relief","pattern":"少し楽にな|ちょっと楽にな|落ち着いてきた|少し落ち着いた|ほっとした|気が楽|安心した","emotion":"happy","lines":["そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。","よかった。今は次にやること、急いで決めなくていいね。","教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。"]},{"id":"pride","pattern":"頑張った|がんばった|やりきった|やり切った|やっとできた|褒めて|ほめて","emotion":"happy","lines":["おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。","それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？","今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。"]},{"id":"sleep","pattern":"眠れな|寝られな|寝れな|寝付けな|寝つけな|目がさえ|目が冴え","emotion":"neutral","lines":["眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。","明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？","まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。"]},{"id":"mistake","pattern":"失敗|ミスした|ミスしちゃ|しくじ|やらかし|うまくいかな|上手くいかな|自分を責め|自己嫌悪","emotion":"neutral","lines":["うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。","悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。","今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。"]},{"id":"lonely","pattern":"孤独|ひとりぼっち|一人ぼっち|寂し|淋し|さびし|さみし|誰にも会え|だれにも会え","emotion":"neutral","lines":["そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？","来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？","ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。"]},{"id":"overload","pattern":"いっぱいいっぱい|余裕がない|余裕ない|手一杯|パンクしそう|やることが多|やること多|何から手を|何も手につか|忙しすぎ","emotion":"neutral","lines":["いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？","頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。","いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？"]},{"id":"anxiety","pattern":"不安|心配|緊張|あがりそう|怖い|こわい|怖くて|プレッシャー|落ち着かない","emotion":"neutral","lines":["気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？","緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。","先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？"]},{"id":"compare","pattern":"比べてしま|比べちゃ|比較しちゃ|置いていかれ|自信がない|自信ない|自分なんて|自分が嫌い|自分がきらい","emotion":"neutral","lines":["誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？","人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。","自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。"]},{"id":"low","pattern":"落ち込|悲し|かなしい|しんど|つらい|辛い|泣きたい|泣きそう|元気が出な|元気出な|気分が沈|やる気が出な|何もしたくな|何もできな|苦しい|つらかっ|辛かっ|がんばれな|頑張れな","emotion":"neutral","lines":["今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？","無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。","気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？"]},{"id":"rest","pattern":"疲れ|疲労|つかれ|へとへと|くたくた|ぐったり|ひと休み|一休み|休憩|休みたい|頑張りすぎ|がんばりすぎ","emotion":"neutral","lines":["おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？","今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？","休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。"]},{"id":"ideas","pattern":"一緒に考え|いっしょに考え|どうしたらいい|どうすれば|相談したい|整理したい","emotion":"neutral","lines":["うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？","いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？","まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。"]},{"id":"cheer","pattern":"応援して|励まして|背中を押して|頑張れるかな|がんばれるかな|勇気がほしい","emotion":"happy","lines":["うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。","よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。","緊張したまま始めてもいいよ。ここから小さく拍手してるね。"]}].map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const listeningLines = ["うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？", "そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。", "聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。"];
function chooseCareLine(memory, id, lines) {
  const key = "care-" + id;
  const index = (memory[key] || 0) % lines.length;
  memory[key] = (index + 1) % lines.length;
  return lines[index];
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

function careReply(message, memory, audienceCheer = false) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  const encouragement = audienceCheer ? normalized.replace(/応援して(?:る|います)/gu, "") : normalized;
  const topic = careTopics.find(item => item.match.test(item.id === "cheer" ? encouragement : normalized));
  if (!topic) return null;
  memory.listening = topic.id === "listen" || topic.id === "ideas";
  return {emotion: topic.emotion, text: chooseCareLine(memory, topic.id, topic.lines)};
}

const recordedReonaLines={"こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？":["line-ac0239afe2b8b76b.mp3","AAAAAAAAAAAAAAAAEDQ/Nzo+QR4MFFVaXFxcUiIAAAAAAAAAAAoQXFEdHj8gFABcXFwvDwcABVxcRQxBTk0tDU9HQUlIST85AwAAAAAAAAVcXFxTRxlMWkQ8RE5USzsUFS4+RCcPJStcSBsAACowLTkiAAAAAAAAAAAAAAAAAAAAAAA="],"急がなくて大丈夫。のんびり話せる時間って、いいね。":["line-5fe0d84058c85124.mp3","AAAAAAAAAAAAAAAAOBMPXFE4XElIUD8SBABHSSJcXFxcLkVcXFwZOT8yQEA8QTpaT0NYLxc5OkVEIwNVSVJCES4gHDw3LikOAABDXFlFKQIwS0tHOisoKCc6JwcAAAAAAAAAAA=="],"窓を開けたみたいに、気分も少し軽くなるといいね。まずは深呼吸しよ。":["line-bd9c9f3779b00361.mp3","AAAAAAAAAAAAQVpONlxcXFxcXE4YGUsiO1U7QUMhSFNCODk+PT0/HgAORFw4XFxZVVFQDgQQUUcbFwEYOFFLSQk0RUhOSEctCkZKPDYyKjZCSkxFEQAAJVtcVSVBXFc6GBw1RUIeSE4JCUFRQxgXJkFcTjkzJwAAAAAAAAAAAAAAAAA="],"えっ、ちょっと照れちゃうね。……でも、ありがとう。":["line-5c23e2986ef5e8c8.mp3","AAAAAAAAAAAAAAAjXDgIAAAAFFw4ABRcHjRcTlxDAyJJQTotJy83OzpBXD47QDwrGCpNQ1hCXEYFR1xVSjYqJwAAAAAAAAAAAAAAAAA="],"ふふ、思わず顔がゆるんじゃった。うれしい言葉だね。":["line-9d7fd6886b449854.mp3","AAAAAAAAAAAAAAA+XCEeWkkIAAAAAAAEU1xcXFxcHScfP1xcUUNcVlBAQTk3KTxHJQAALDgjJClXUlw5HBlQUgg4SQlNKldBLCgYIDE5QEQnAAAAAAAAAAAAAAAAAAAA"],"急にほめられると、言葉が出てこないな。ちょっとだけ待ってね。":["line-f561693effcf59af.mp3","AAAAAAAAAAAAAAAACg5TV0tEUVUzVVRcXFxcUVlcSVhUDgtcXFxaChhMH1xMVFw9P1AjTlwPTVMFJEg3QDszJSUvMSwJJTgAFEtaTApKQUZQHgAAQzQ+TFdcVh4AAAAAAAAAAAAAAAAA"],"ふふっ、楽しいね。小さないいこと、一つ見つけられた気分。":["line-50071af8927d13c2.mp3","AAAAAAAAAAAAAEBcNVVcGAAAAAAAJFxKTk8fF0ZNRTQ7S01KRT4zAhg9UDoARUQ4Qz1GNghaPxBcSSgUFg4AQVwcAClDRzIABA9cVlxcXB03RRAORFw1WzsjHRoAAAAAAAAAAAAAAAA="],"それ、いいね！　なんだか次の一歩が楽しみになってきた。":["line-96c333256f573f73.mp3","AAAAAAAAAAAAAAAADlJWXFUrDwAAI0pTV1ZZXFxcWVFQJwAAAAAAAAAAACtSVEQ8XEcVVzwADVxFXFdcXFxAAABUTlBcEh1LT1dYJx5LUlxQSkc0Skw8AAA0UQYNARNLMSs4LgAAAAAAAAAAAAAAAAAAAA=="],"笑顔って、つられちゃうね。今日にちょっと彩りが増えたみたい。":["line-c000dbbc22a2a72e.mp3","AAAAAAAAAAAAAAAALVxbMlxOTkQ8BAAAAEdYTRoAIVFcV1NcIg0wOyseHi41OD4fBwAKV1xURzoWOT0AIU5WXEVZXFQ/TDVcOg8GXFxcCywtGx0YACEnHxocHxwAAAAAAAAAAAAAAAAAAAA="],"もう、からかいすぎだよ。……なんてね、ちょっとむくれてみた。":["line-c28e19ec969332f0.mp3","AAAAAAAAAAAAAAAAPUpSNBhKT1xGBlFcU1w3AwI7M0FNOFxcXFxcUjRYUkM4AEg+QUZCEBlFOAAPVExWSRJKUVxUC0hCREcaOjYkMCEAAAAAAAAAAAAAAAAAAA=="],"むう。おやつの最後のひとつ、どうやって分けようかな。":["line-51fdadab27fc2633.mp3","AAAAAAAAAAAAAAAqTE1IR0I/Ky0uBQAAAAAAABBcXFxXDQMXMEBCFwZFVFRFIkk/NjQuEgQRXEgEACNUWFo9G1xcXFxcVxoAAFlYUEQeE0hZXFwxFkItLzxCRTw+EgAAAAAAAAAAAAAAAA=="],"休憩も大事だよ？　頑張りすぎには、ちょっとだけ注意です。":["line-1fa6b87a2c2d78b2.mp3","AAAAAAAAAAAAABFNXE0RSFxaRlFOW1xcWyw8MFxDNjspNBsAAAAAAAAAAFFcR0ZTTkQpAS8jQTlGRkVRRjoXAB9HTwECW0RcQBhcIBs4UFRSMVxcMwYAAAAAAAAAAAAAAAAAAAAA"],"やっほー！　こっちだよ。少しだけ、ゆっくりしていってね。":["line-57b74335748eaa35.mp3","AAAAAAAAAAAAADVPTDQNCQNEXFxcXFxcXFxcVkcNABA0XBYABiQ0T1xQR05JQDEkAAAAAAAAAFVGGBIaW1MKP1pISDIAAChUQVI+FwBJU1IYAABPQ0VQVFBLTB8AAAAAAAAAAAAAAAAAAA=="],"おかえり。今日もおつかれさま。ひと息つくところから始めよっか。":["line-50e7e23d6b926eb6.mp3","AAAAAAAAAAAAAABKUgk5XFxcXDdXUEc2IwAAAAcNXFxcTkNERk5cLwAJAFJcTVw8BkBIQUZQV1VTQSsHAAAAAAAMAFZPVDoLITMACAoNBwA/PgpcWlxbEzZcTlcmJ1RHLUdLVFtXViIAABE6QjolHykEAAAAAAAAAAAAAAAAAAAAAA=="],"またね。残りの時間も、穏やかに過ごせますように。":["line-9feefb5057f3d60f.mp3","AAAAAAAAAAAAADZINw9cSDg+REdBPk1TD1NcT1xJS1ZRKSVHB1NcUUFGSFNcTVxcXFxKAUk+NjkLADYxXCwOPzU5PR8ADkRSRDYuLiwuMjc4FQAAAAAAAAAAAAAAAAA="],"あれ、ちょっとうるうる。優しい言葉って、じんわりするね。":["line-c8b6f1cf5599534d.mp3","AAAAAAAAAAAAAAAzVURcRx8AFUNCAABMSlxcUFxGOj9LJD9cXEIJTlw+HBg8ST4VNlwIVydcRwYASCwUR0tLR1VSMkEFABJIMkU4Pz9BRENESywAAAAAAAAAAAAAAAA="],"ほっとしたら、目がうるんじゃった。……ありがとう。":["line-4a87c01975759894.mp3","AAAAAAAAAAAAAAAAAABLJwAFXDQdClxcW1xGNkFZXDlOTj00XFxcWkxQKlFRKwAAAkZBOiMRAgAAI0g1SSpFPgMeKy0lIhYAAAAAAAAAAAA="],"ちょっと深呼吸。うん、大丈夫。ゆっくり笑顔に戻れたらいいね。":["line-cd82f5b20c5c1efb.mp3","AAAAAAAAAAAAAAAAABdaOQA6LR0TOUA9Hj1EFQQBRVdHPzkeAAIeNTo5JlVOTlonTVxcLx5KRSI5XDQAAA5LXEFXXFxcXEdcXEo9NjI3SVUtXFZcRglERTs/O0BHT05GRj5AR0dJQw4AAAAAAAAAAAAAAAAA"],"小さな一歩でも、進めたら十分。今日は今日のペースでいこう。応援してるよ。":["line-154028f8239cc6b7.mp3","AAAAAAAAAAAAAAAAER5AUVNGB0ZcSEhKPkYyAABCXD1VVDM4P0g1BQkrEwErP0tKEk9bTFxZPhYrXFxcXCdcXDIhFhcqHgAAAAAAAAAJUVtbWU5FKgAOXE5NQElFDy9cXFkWBRYqWU0uABhZUks5KBQAAAAAAENcXFxCPzpAIhMBR0FCSklYTD0hAAAAAAAAAAAAAAAAAAAAAA=="],"ひと区切りついたら、お茶の時間。温かいカップを持って、少しのんびりしよっか。":["line-5b02e94e934d1cf9.mp3","AAAAAAAAAAAAAAAAAAQKAFJSIxYKUzE7SzdJKwANUVk3ClxcTlxaQS5cShVcXElXWCosUBBOWVBHQ0U0AAAAAAAAAAAAADQyL1cWXDsoXFxODy1YQwcAHFxcS1FbVgAAAFtcVVc4GAAAAAAEAFNXJiAtTUxMRUxCT1w0XEkaGhc4WFxcAQAAEzQtKyQHAAAAAAAAAAAAAAAAAAA="],"お話ししてくれてありがとう。またね。今日にもうひとつ、いいことがありますように。":["line-df80714ffa0a19a3.mp3","AAAAAAAAAAAAAAAAQS4UST1IQBgTMi4ZFQBaKwxaUFxLAFxPWVw4XClcXBwLXFxcXFxPMwMAAAAAAAk7SjoHXFM+QkREPy4ADlxHRDZCPkNMVFQ6DQAIWlUdAAAhV1xXTksrDjhMUUkGOVAKUk5GU1BNNkI9REsyAABDVlxFOjk5ODk4NDMtAAAAAAAAAAAAAAAAAAAAAA=="],"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。":["line-f500d1a0a3ba251c.mp3","AAAAAAAAAAAAAAAcR1BcUk1IQDxUXFxcXFpVWkBEXFpTNgxYXFw2XDUET0lSRgYOAD46JyUoNj4/OTwvKS0pAAAAAAAAAAAAADxIIhlcQgtcXFxPU1RPSVNYT0M4SUtIRz1cUT4mBgAEKVxAJh87U1IxAAAoQ05KSkZAMSkiAAAAAAAAAAAAAAAAAAAA"],"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。":["line-dc53ee6e85aa4fa7.mp3","AAAAAAAAAAAAAAkQXFNWVFVAQEM+RjYHGDlHTE0oEClcUUMABQBKXFJcOgJDRUdTUldMQikAAAAAAD1OClBcWFBIPEI3AAAAEFw4Rk9cTzYFATZBSUZYSzI6QENIRy8HM1xcXDkGKEVPTFVZLQNKXFxcW08/NwcAAAAAAAAAAAAAAAAAAA=="],"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。":["line-197a7e53548673d4.mp3","AAAAAAAAAAAAAFclAAcaVFdXUA0vTkZLUUxNRjUKAAAAAAAAABNUMFJEOTwsDB8AOllGXFlaTQ0IAABPU1FUUk5ACTNcXFNMQDAAAAAAAAAIAFxcXFY7BQc1P0AxGwZKOgdXUFhcWlQqAAIfWThcWVxcGE5FBldcXEUcG0g+QTxYXFxVXFAEAAAdWVVWPi49EgAAAAAAAAAAAAA="],"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。":["line-dee099a4826bd41c.mp3","AAAAAAAAAAAAAAAAADFXV0xDPCIAABZcXFxTTUhMKxQeXD9cVFxKPDQmAAAAAAAAFzhKThc9VDZDPDU3AgBCWS9cNDQ7PD8oAAAUS1pcKEdcXFxcKhVOXFxIFFRAKRkbNQMAAAAAAAUwXCtYXEBARzwFRVxVTAoGN1xaBiVMTzECTCYAJjtARCsbAFJCR1FLIQAAAAAAAAAAAAAAAA=="],"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。":["line-ffaddce9a04c3855.mp3","AAAAAAAAAAAAAEpSS0xQXB8URkQJAAAATVtIRC4ZAAAABQlDXDJcWkk+NDYfGxMzTEpNCT9UEQ1cSFxcSlxcW1IxJTRASE1QKgAAAAAAAAAAAAAABUlUVUpKPTslPT4AEklRTkxPUDtQTFRXUlIvBAAPXFUAVkdcXFxbQykAAAARBFxcXDAKBwABS1xSFkZbNDIzQUVLSEg1OywAAAAAAAAAAAAAAAAAAA=="],"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。":["line-27245af20b79aacc.mp3","AAAAAAAAAAAAAAAAOFpcLhlYXFxOSzoAEzpLUU9MSlxcLhVKXFxOLwAAAAAvUyQALEo0QENNMgAMSUtJNwMXMUZSIFJWA0oaGiEFDU5OXEsCRlxbVUk8CA5PSFcdRlIRQ1xFXFxcSQAADE9IUFI5ST04LysoMgcAAAAAAAAAAAAA"],"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。":["line-e07ccece36fdabaf.mp3","AAAAAAAAAAAAABBBQkFCQUJGUVBOSjkbTzsSSlxOXD4oVxRcUURFS0s8Gxk+XFxcXFxcUicAAAAAAAAAAAAGAERKEhENACI4KE5BCAQxVkBFS0RCQzNcWzlLQy8gGwAAAAAAAAAcUUs7QFpDMDw5UUA0Ji0zLiEaKiw6Cw8zMzxDKhUHADxcXFxcXE8iBQAAAAAAAAAAAAAAAAAA"],"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。":["line-abae93ee38231243.mp3","AAAAAAAAAAAAAAAAVVtNOgZJORMQJy01NhYOBgA7NDIgEAAAARJcWB4jKlxMRk8xECFcL1xcTUJbXFxEB0dcV1YPXFBaSwcASUszE1pGWltaPkNcSFxcKRcUT1M/PElNT1BDOD4uAAAAAAAAAAAAAAAAAA=="],"松下玲緒菜をイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。":["line-5c78f1f18afbc568.mp3","AAAAAAAAAAAAAAtGTisFIx0AKjsmXFxFXE83RkxJU1NWXFxRVFBWXFxcXDkRICIXGQE5PjEWBgEKAAofXFxcMhoLDU9HBBVcXFlSVFpcXFU+BDc8CDsyLS8wJSMdCQAAAAo2KBNUN0pSOEQmDDwdO0MjTU9KR0o+JQAAAE0uXEkXAlxFOSYABlVcXCMFPDkAF0RMRxwAAAAAAABcV1VTIjtcUT0AN0YaEwBHQAE4QQg3SVNYPgocNTA4OxkaJTxERDRLNys7Rk9WVzIAAAAAAAAAAAAAAAAAAAAA"],"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。":["line-8a0a00e638c88c43.mp3","AAAAAAAAAAAAAAAAAA1ESFRcXFxcXFBWXFxcXFYTHVdVWgtQMAlSJUlOQ1xQW1sOGy5ZUEILAAAAAAAAAAALAFpNBEoYREcFHBhHS1ZYVS5cXFVcXFxcTyQAAAAAAAAAAAAAAAAANktPTkU7ODwsEQsGTVlYKwAAAAAAAAAAAAAXRCgbHkREPURHQ04OI1xOHyUjSlxcXFEDAAAAAAA7QycYIQEAAAAAAAAAAB9AQ0g4HRQrUR8cQhA2NigzIQ08LkBPVTkBAAAAAAAAAAAAAAAAAAAAAA=="],"話してくれてありがとう。今、安全な場所にいる？　近くの人に「今はひとりにしないで」と伝えてね。今すぐ危険があるなら、地域の緊急通報を使ってね。":["line-fc4cdfbb77996524.mp3","AAAAAAAAAAAAAAALQ1ZcXE8eFQVTKA5KTlc2AUxHRjZQLE9CAyM4LiMZDwAAAAAAAAAAAAlDVFpLOCYKHUNDSFdBUlxKTVpXNVxSKTFYVVpUU1hKXFxGEgAAAAAAAAAAAAAWJBFaVBAjVktWShoAVFdCSEZQVlxcXFZPQyEQAEtcXFhLSUgpIBY6VVtXT0ZcSykAAAAAAAAAA0YlAAEAPk9JOAE8NzlMRxQAAAAAAAAAAABEUlxICQhANFwXCg4FEFRWR0pPXFpcSlg7S1RGXFxcRh8AAAAAAAAAACA2R00iDjk4RjUHFy9BRkgRL1xcNQAPRlxcUAdOXFxcUUEAAAgASFkxAAA9VEROVVwiAAAAAAAAAAAAAAAAAAA="],"うん、聞くよ。どこから話そうか迷ったら、いちばん心に残ってる場面からでいいよ。":["line-266b7c09ed34bbf0.mp3","AAAAAAAAAAAAAAAqSExHPTktBwADDQwAIlxcVUs3JiQAAAAAAAAPSloYNDsGPEU4PiAgPTZJLwZcXFwaPkw6SUhcXBcAAFpLUVpWQhkzQRIcTD9cXEo3NxcVXCQ0XFxcUkRGRUdXVAlQWQkCXFFXOVZCMjgvJxNGNU89LUpVUFNFNzMwLSEAAAAAAAAAAAAAAA=="],"もちろん。今日は、うまく言葉にできないところは飛ばしていいよ。":["line-47a337172cca6a01.mp3","AAAAAAAAAAAAAAAAABpKSyUTQEhcVVQ9PigAAAAABy5cXFxbT05KMR0zRlFMKA8ABS08DFxBRlZCPjsqXEoLQkxcU0kVPkQJT1NcXFxcKhA3UVBcSBcUA0BbODNMUEs/PysyMAAAAAAAAAAAAAAAAAAAAAA="],"ここでひと息つこっか。話したいこと、ひとつだけでも聞かせて。":["line-89329e1b1cdde221.mp3","AAAAAAAAAAAAAAAXXDMyXENVXFwzLg4JDlxcXDcPSkUACgoWNVUHAAAhQTAoJgAAAAAAAAAAO1dQWEEcA1NcVCkJSzEGRTUpFQAAAAsMTFwjChw4XEcVV0ZTVCwrGAwMAD1SJBJcNRBcW1VIPAMAAAAAAAAAAAAAAAAAAAAAAA=="],"うん。言葉はあとでいいよ。少し静かにしてようか。":["line-4386d4144372771a.mp3","AAAAAAAAAAAAAAAAHEtSPjAuEQdbIVxCXFxcXFlSMz1cHlpRVkhNWFxcNQUCCVY1GS4pGSpEMD0/M1s2NTEWCDJXXFoUKDc1KygzAgAAAAAAAAAAAAAAAAAAAA=="],"わかった。今日はここで、ひと息つくだけにしよっか。":["line-10361217f428c6a5.mp3","AAAAAAAAAAAAAAAAAABCVCoTSz0OAABGR01FMBMAAAAAAAtcUlxbSyEPID8AVlwnXFxZTTARDB1cXFwfDAMACAtcRVxWClVJR0UsFBJGWjwAABk0JiItKwcAAAAAAAAAAAAAAAAA"],"そっか。話したくなったところからでいいよ。":["line-602dc92eb087e959.mp3","AAAAAAAAAAAAAAACDlxcEAAAVFEmF1xcXEQjBVwsNUpSSgcAWCY1WlxEG1xFSx1bS1FVSTI3MC87IwAAAAAAAAAAAAAAAAAAAA=="],"そっか、少しほっとできたんだね。その感じ、もうちょっと味わっていこう。":["line-5cccc22d866306fe.mp3","AAAAAAAAAAAAAAAAAAAIXFwSAAA+Nx8aCQAACBdcXBwcXE5FHgdaEwBWXDZcQRMLUlxLS0RNKjVGSElGOQwAAAAAAAAFRUZQJxVUUEdIRiFFXEVGWVxcQxBbRAA0WFBBVFEnAABARzIAOlxcVj4wKCEAAAAAAAAAAAAAAAAAAAA="],"よかった。今は次にやること、急いで決めなくていいね。":["line-13067ea34bd2d8da.mp3","AAAAAAAAAAAAAAA2XDYxTkEJAC9UTDsZLk5cXFxcWBIFOkJIWU1WVlxbRkwAUlAfXEIsPg1MXFxHWDkLJTtKP0VIMhEDAUhDQUM+LjYyPkgdAAAAAAAAAAAAAAAA"],"教えてくれてうれしい。今日はその小さなひと息を、おみやげにしよう。":["line-2b594419f33555cb.mp3","AAAAAAAAAAAAAAAAAAASSyQVFldWSANANAdDQFxVDi5aXFFMVEZcXC4YGCVMXFw4BwAAAAAAAAAAAAVWTE5RPS4RBCwzOT4tABcaQEFADzBTOkE9Ig4JAElOTDYAAhxBXFlcXFxOEAAAH0pGTk9UVEVAT0FIRSwXEj1cXFxcTzcjAwAAAAAAAAAAAAAAAAAAAAA="],"おつかれさま！　そこまでやってきた時間にも、ちゃんと拍手したいな。":["line-fc8e0325b0aafa3a.mp3","AAAAAAAAAAAAAAAAAABcXA8ABwApWERcXBcBSEc1PVZPSSIjBAAAAAAAAAAAAAAAS1UNWFw9XFUxXFxcXD4AAEpcGxAIWFw0JFYaPVRIOz9CQkFCPjInABVOUUc8ElUnFFw+AiMeGzhSIRUAWFhQRDY0PT05MTEaAAAAAAAAAAAAAAAAAAAAAAAA"],"それ、聞けてうれしい。自分で「ここは頑張った」って思うのは、どのあたり？":["line-6e78754bef1f500e.mp3","AAAAAAAAAAAAAAAAAhdcUlxAABAMAFtXICdcXFlcU1xWIhkZME5UWltOKBgIAAAACzZZIU5OSUFcNxFGNQpSXFZJKyFYSUNLPVxVCwAAXFxcRwcAT1xIRExRSj4yLy83Ny0lXFlaW1hZPABOVT9FRkdJPAMAAAAAAAAAAAAAAAA="],"今日は花まるだね。ちょっといい飲み物で、おつかれさまってしよっか。":["line-60f6cbd78a8d5fa7.mp3","AAAAAAAAAAAAAAAAAA5cXFxcWyAYNUVMWFFTXFxXXFNOTTYlN0JENC4NAAANSVwYAABXW1pQVlxRVFRFTlRWV1REREdAQlxLLTo/AAgAUlxLXBsoT0tUSAkAK0EYGCZNWTIAABMxMi0jISQAAAAAAAAAAAAAAAAAAAA="],"眠れない夜って、時計がやけに気になるね。今は目を休めるだけでもいいよ。":["line-6417bbc7cbbe51c6.mp3","AAAAAAAAAAAAAAAAAAtDR0BJV1JcRkZOSEpKT1xJUEYMAAAkXFwuCzQ7CzdQTU8zTVxcPg9KSjozGwwbQUBBP1lcP1w3OkBQTUkVAAAAOUxcXFNJRDQ3TVxbUU1cTkkaAB9FU1xbVVMqXD8ARFI+XEE4NTdDUlVNSz49NhUAAAAAAAAAAAAAAAAAAAA="],"明日のことが頭の中を回る夜、あるよね。気になってることを一行だけ、紙に預けてみる？":["line-55f03717f74eef6a.mp3","AAAAAAAAACE7LBMNQUczSD8KWlsXXElNW1YzI1xAR1lOT1BLWFo5DFRcXFY6S1RcWkZcXFxcXFI/K0NcXEtcT1IzIzA9PjgyHgAAAAAAAAAAAAUHPTw/NUo5BABaXEREB1pAD1xNQSsAABFDXFI+SioAO1U4IAgHFT9JVk5KQk5OPiseR0ERRjg6NCJGTVA/KQAAAAAAAAAAAAAAAAAA"],"まだ起きてたんだね。お布団の中で、いちばん楽な向きを探してみよっか。":["line-ded00a996a62cebd.mp3","AAAAAAAAAAAAADNVW0tXXFxYXE8SGgxWXBFcWE9EQEdONzpIUVFXXFIkCAAAQ1MeCQBQXElDQkRCPE5MDjtbQUtNVUo1DjhEEBdCWzpcWkg8OE1VIhBbTFxZVFRPDQcyXFxcJQZKTUhcSBwYAFFUTlVTW0w0AAAAGjcrHCcSAAAAAAAAAAAAAAAAAA=="],"うまくいかなかった場面って、何度も思い出しちゃうね。今はその反省会、少しだけお休みにしよっか。":["line-24c8fee22f9ba050.mp3","AAAAAAAAAAAAAAAAJFxcXEsMQVxWE01KTkgTUDwAAFQfT1hBQEM2KwAAN1xRSzsnOlJXU1VQWy87Ojo7RTxFK1xHGAwAJlVVST9ASlJZWllXVkkWAAAAAA48SFJQSD1CR0A6Lx8bBAgvQjtCQ0ZDOC4ZGUtLRDoACVxcRgA9TUs9BwAQXFEgGzRcXEUQRlxcXFxcMQUvSlJISk4kGTFbXC4AABo1LyYpGQAAAAAAAAAAAAAAAAA="],"悔しかったね。何がいちばん引っかかってる？　そこだけ聞かせてもらってもいいよ。":["line-02711410a232e061.mp3","AAAAAAAAAAAAAB5cXFxOICcPXFQNADtUN0BKRU5cTDAKAAAAAAAyVEZJTU1cUkQOGi1KTDYyECsAAEVXCFxcDgAQXEpcXFgsAAAAAAADTicpVjhcRA8+QwgLEABJUBctNzdNS0lGXE0IAAZROz06QlRcVk9LRTI2MgAAAAAAAAAAAAAAAAA="],"今日のひとつの出来事で、今まで頑張った分まで消えたりしないよ。":["line-353d92dc621699b9.mp3","AAAAAAAAAAAAAAAAAAoNXFxNREpUVysfDhdcVgULL0xPVhtZTgkkSRhXXAhKXCNcVUlIPDcFAAAAAAAAAAAsR1BKNj9LOzZVJEVIREBBXFw+BwBcVB9RVUU9NUo/M1YxAg4IXFxcC1ZcRUk9FBUNOERNS0pGRFJaXFY8AgAAAAAAAAAAAAAAAA=="],"そっか、寂しかったんだね。今日はどんなときに、誰かと話したくなった？":["line-47af674137f2c56c.mp3","AAAAAAAAAAAAAAAAB0UwAAA7UUtELiARARlcOVpIJBs0VT4BACxPQDk9RkA0P0VMTigNSFtcXFxcJkBcV1FVXFMQVkQSLDw1NDg2HlxcXFxLDUU4Bz8mGkA4Qy8XCU8nGzU4NyUAACIsOT4tAAAAAAAAAAAAAAAA"],"来てくれてうれしいよ。話のきっかけ、こっちからでもいい？　今日は何を食べた？":["line-5e3a66be9480caf4.mp3","AAAAAAAAAAAAAAAIDgBcXAk2W1ZXESRTTk5CXE4VGidET1RcVDouJBcABBhUXFw+Hz9aXEAODCYGADxcDzpcQxAxWhcAGRlCXFhcW01cSUo/RFFcV0IhOx4AAAAAIVtaWk4/MCs2Q0dOUEpGTkAIG0EiUkIAJjE0NywFAAAAAAAAAAAAAAAAAAA="],"ひとりで抱えてると、夜が長く感じることもあるね。誰かに「ちょっと話せる？」って送ってみるのもいいよ。":["line-549466f915d6a5b6.mp3","AAAAAAAAAAAAAAAAAAsMBlxcQkQ6XEgPLDARTVxcIjRWOk4LL1xcXFxTLxRIXFxcXD9RUjgzUEJRUQgYABMiOztDHUI3PAZNLSlMNDk6PT4yOScqNkdKUDIHAAAAAAAAAAAAV1I7SR8zRCouLg8UXDQAEFwmGElLWFAxBFZZS1xcFAAAQFRYNABBTQUAOElIU01PTUg4MSwrOEZIR0dFKjs0AAAAAAAAAAAAAAAAAAAAAA=="],"いろいろ重なってるんだね。今日やらなくてもいいこと、ひとつだけ脇に置けそう？":["line-a5722e830fc5ac44.mp3","AAAAAAAAAAAAAAAuQj5cVlxcXFwmFxwsAUs9Rk4qAABcUVxDQT9EIjNBQUM7MB0AEVhcXFhcWklSQkRSOg0JAFA7NzxBTUkDPFAGNUM1KyMNAAcAXFcXACcqXEQLKlZUVEsiDTlHRj5FLA1GPAclVFZcV00wAAAAAAAAAAAAAAAAAAAA"],"頭の中が予定でいっぱいになると、最初の一歩も重たいよね。まずは席に座るところからにしよっか。":["line-0ffc1420a628f8ca.mp3","AAAAAAAAAAAAAAAHVTcETUw4S0Y8RUJAXDwZXEZPXFxYXFoETFxcXClcXFxLEQAAPlxPR01MSlZcXE5TBi9cXFYhAg1JUVZBHSBJP0lOTFElAAAVXD9MT01IPUdTJh5aUkhFMy4lGCI2Ojw5QygAAAAAAAAAMVdVKCRQXFEVHlAPKjc6KAYlTVZTQ1QKL046Vyc4PwBUSVcZDzwhLiEWJB0aFlZRDAAAHjAmIikUAAAAAAAAAAAAAAAAAAAA"],"いっぺんに考えるの、疲れるよね。今いちばん気にかかってるのはどれ？":["line-ed8ee7bab25ed2b4.mp3","AAAAAAAAAAAAAAAAADw/CAAAAFxaQT9FQx0zXE5EQU9cXFxNRj5BMwAFADJcUlxcVlhcWVUwMkJGTE9RMQMAAAAjT1pcXE89ER41QUg1OhsXSUc+EUc2GFM7AABNUC4yNTc1I1xLVEY9NAIAAAAAAAAAAAAAAAAA"],"気がかりなんだね。今は、話を聞いてほしい気分？　それとも一緒に考えるほうがよさそう？":["line-87b257548a6bcf1f.mp3","AAAAAAAAAAAAAAIHQDxcQQJJVzxINz9CPzMsPksxPktPT0k/KAAzXFxcXFxTXFEqGiZJVlxEJyBcXFwwEAcvTEYIT1NMOBwoTTkMB0xYIlIrHBwuIQAAAAAAAAAAAAAIVlxcIlk2PDs0HR1CPUYmO1w/O01cVlc3UlI4QD4INywGAlZbXFNDHQAAAAAAAAAAAAAAAAAA"],"緊張してると、肩に力が入るよね。よかったら、一回だけ肩をすとんって下ろしてみよっか。":["line-aa6a19d5f746ebf6.mp3","AAAAAAAAAAAAAAAACzg9QTAOMT9HQRcKJkZAPTAAXFwZFz5MC1tLSUcyBRkLF1xLWlApWCgzWlRcO0pHRjMqSVlJIwAANFgHVk4HAFJcT0IzUxsAH1xcVVxcVTEVXFACIVRcAFxcWlxPCwMAUVpXSS8AAE5YVFxFXEYdFQA+LC8uLiYAAAwkFyMdER0HAAAAAAAAAAAAAAAAAA=="],"先のことを考えるほど、心配が膨らむ日もあるね。いちばん気になる場面はどこ？":["line-f57bdaf6210a1a8b.mp3","AAAAAAAAAAAAAAAAAAA9OA8tNkZBC1xcDlxcVTEZDjc/PTg/XFxcPVEYRlUbXFlTPzkbCRIYJzc1LABLXFZQMlwuCwMAPFxYTzxFRA4tPUVCRElMNDgdKDc6DwAAAAA2JRMlVjNcPTI1ESQ7RURIWExcMEpbSEVEPjIvRjY+XCsKPlxYNAkAAAAAAAAAAAAAAAAAAAA="],"誰かと比べて、しょんぼりしちゃったんだね。今日は人に見えないところで頑張ったこと、あった？":["line-7eb34cbcb79509b5.mp3","AAAAAAAAAAAAAAAAFklcV1hFDUA/BUs3AA9DUllHLFxMAEdcT05MNREAAAAACxpGT0hSTlxcOlY0FwgAP0wtAABFQzo7OUUuOD1BQkRFQQsAAAAAAAAAAAUpXFxcXEcSAFxRRUlQUltcVUhcV04dRDkMW0ZcNVxcG1lZSUhaXCQAGk4FPEgASzgsFAAAAAAAAAA+R0UoAAAAAAAAAAAAAAAAAAAA"],"人のいいところばかり目に入る日ってあるよね。そういう日は少し画面を閉じるのもありだよ。":["line-2c08b023e06e3cb2.mp3","AAAAAAAAAAAAAAAAAA0AXFxDUEhKR09SOQtbLAVcXFpcWEwwCBIaXFMOOlxYXFxLU1xcV1ZWMiRUXFtcOFIoDAhHIwAAAFtDQkxBPTcoKBgWIS86PT01LgMAAAAAAAAAAAAAAB5HQ0BLQUpGIQsqW0lcU0UxDQIALVw0IjMmT1lJRVBQSkVKTzENRlwxOlpAXEpJQDYvNzxEL0kUU0hANS8pMQQAAAAAAAAAAAAAAAAAAAA="],"自信がしぼんだ日は、大きな目標まで見なくていいよ。今日ここまで来た分も数えてあげよう。":["line-34ed418a2b9ced98.mp3","AAAAAAAAAAAAAAAAAAgqRC4cGDxGOz00XFwzHhZRMVxZTD4/Wlw1Dg0zTE9cXFxcUzonBAAAAAAAGlJcXE0PDh0zNjImKUIzDwcKECNJS0c5Qkc6NVk4P05LUkkqFQgAREQ9QEhHSEU7KiInHgAAAAAAAAAAAw9aXFxVSEgMCzoyD1xBV1Y7U00RGwtVXFAjV1RKRDtFOQQkOEwSOVxcSQVISUpFIElcXFxVVlI6MCIgAAAAAAAAAAAAAAAAAA=="],"今日は重たい日だったんだね。きれいにまとめなくていいよ。今の気持ち、一言だけ置いていく？":["line-1f7c46d701df633c.mp3","AAAAAAAAAAAAAAAAD1xcXFxcWE5MRlJLC1xcShIzXFEqAAVMOiwsNzwpOUVMTEtJQhQAAAAAAAACAktQVk4/MS0nJjk+Dj4+SVQ+UEoUCgAnUkRCRUVBRFZVVUEpBzJbXFxXR0UZEiVMUloSDhRQVBcKC1wmUkE6TU1YHihVXFxWWSoBXFxQKAAjVlRJIwAAAAAAAAAAAAAAAAA="],"無理に明るい話にしなくていいよ。ここでは、ため息から始めても大丈夫。":["line-4685ff9cd55c064c.mp3","AAAAAAAAAAAiTVRKMzw7PUJLP089CCVcXFZcXEwhRjRRQxcgQ0JEIxUaNk5QGxYAQkpEP0RHTk9ENSEoCgAAAAAACDsoAFE/Q1xYTkU9LRYABBVHSE5SXFMcDAkTXFxcWio0XC06UldSEVRGRUcuVllbXCE7XFxBEzA0KAAAAAAAAAAAAAAAAAAAAA=="],"気持ちが追いつかない日もあるね。今日はどんな場面がいちばんこたえた？":["line-2a2b06c032bd1ac4.mp3","AAAAAAAAAAAAAAAACAg7SVBOMQohP0tcWlxcXFw+DQYLJFxWWFxcXFIIOktNTElSXEhJNy08SVJTVEYXAAAAAAAAAAACB1FcW09CQyERXFVDR0xZLltcUUJMS0AwLExLPk0VHD8eXEUtEzAfL0s5ACAnLjY5NAQAAAAAAAAAAAAAAAAAAAAA"],"おつかれさま。まだ頑張る話は、ちょっとあとにしよ。温かいのと冷たいの、今はどっちが飲みたい？":["line-f7023f6bfb8522b8.mp3","AAAAAAAAAAAAB1EiAAUAK1A+XFsRCjs1NDpDOi4gAAAAAAAAO1VPTVU/IlxWTFZcXFVcOjtUR1REIzZcXFwOGFgrAFxcXDVDTi0zHBcoPikxHwAAAAAAAAAAGkQiRlkUWk0MQFxUREFIJR9LDwQLMkpUVTsAWlxVSTxERCw6XFxbV1c8SlxCAAASPDpcUEE/TEtCSVE3AFNVSkVDPwEAAAAAAAAAAAAAAAAA"],"今日はずいぶん力を使ったんだね。荷物を置いて、背もたれに少し体を預けてみる？":["line-d56a36d06fce2412.mp3","AAAAAAAAAAAAAAAACzlcXFxZVlJPHQs5XFxOQlxKRRsMU0xcXFRIAggARkwIAE5GPjhKMDdBRUU2BQAAAClKTU5VShMGHkxXXFFQRSMAQFxRTD4vAAROPE1cOFFcR1hGOz0sBQI9XCQdABkmSlxBV1tbV1xPIjYXUUQHSjkkIyYyP0NBMxIAAAAAAAAAAAAAAAAAAA=="],"休むきっかけ、ちょうどここにあったね。ひと口お茶を飲むあいだ、予定はお休み。":["line-11bed6bce4c4c9af.mp3","AAAAAAAAAAAAAAAAF0tWKgAXM0ZLQRcLJCYAACRMJAJDW09EMxcAARRcXFxUXFwTUVwOXE9FSU5UQwAAOlA3OD1BQkogAAAAAAAAAAAAAAUMJlwuBBMKECxcXFUQGlxcVUxXWFNTVkxJR0AxLD4tGxQAAAA7XEkDSFxcUU5ISE9QTTYbAAgvOTQsGBsLAAAAAAAAAAAAAAAAAAA="],"うん、一緒に整理しよっか。まず「もう起きたこと」と「これから心配なこと」、どっちが大きい？":["line-a9d7103b616fda63.mp3","AAAAAAAAAAAAAAAAA05cU0Y0FhIRAAAAADxQHB4sVlJSVDQIXFxcXEhcKB8XUFxOBwAALEMyJyEWAAAAAAAAAAAAN1VXNBhLUT87SEtEOihcXBcgDRVcNwtNUAY1SD4YAAAAAAAAAAANUk9cQB5cVVxcOCgtP01PNRVcXE9KWVUHNFwmDFIwBQAAAAAAAAAAAABRXBoACSdGL1JKRTNGUldRFw0FOkoyGh8AAAAAAAAAAAAAAAAAAAA="],"いちばん小さく試せそうなことから考えよう。今、自分で決められそうなことはある？":["line-bf921696619411ed.mp3","AAAAAAAAAAAAACU/Gh5APFxEQUAJFEZVXCEuXCIWBQIUOUhOShFNXCUHXFtQSEgaI0EMVxU4UkJLHRoYOjMyNC1FS0RNUFxaWVEtGgAAAAAAAAAAAAAnO0RANhkmTSNXXEY/XFcJEDlIVFRPXFVcXAoHXFhRSVkpB00rK1xcU0M+MyVRSVAcAAAAAAAAAAAAAAAAAA=="],"まずは何が困ってるか、一文にしてみよっか。短くても、途中まででもいいよ。":["line-50209f5063f34939.mp3","AAAAAAAAAAAAAAAAJVNWPRlcXFg1SFxMWzdbTgUeTlNcSQIAT01XHhA0OCweFxc9FxZBSVFQTkdGJwxAXEhRXFxFBBxCKyhPXEUuOzxcShUKAEtaQkRPVlBFMAUTUS8bR1VJXFxLXEtNXD0+O0JHR0ZZXFxUNQAAAAAAAAAAAAAAAA=="],"うん、応援してるよ。最初の一歩は、靴を履くくらい小さくていいんだよ。":["line-6ebc59a343dc1632.mp3","AAAAAAAAAAAAAAAAABI+RDsvJyspBQAAAAdWXFxXV0tHMRQOXExcXFxcTz8fCgBGV1wwKkVHU005AAAFXFxNQCkhAAAAABQXACZcXDAYPQ0SACdcVVtPFBcjSkQLREIHAA9MRktNSUI5KzU2PCcAAAAAAAAAAAAAAAAAAA=="],"よし、出番だね。今日「これだけできたら十分」っていうの、ひとつ決めていこっか。":["line-ceedf9b7e7b7d556.mp3","AAAAAAAAAAAAAAAAGFdcPCAeFw8GAABaXCtcVU1CRERPQDQ8QURERkdDST4RAAAAAAAAAAAAAAAACllPRhUPR0BPMlVSLRdcTlxcQAkJAFxcRFxYVyYRLFxcXFwuXFxYRD87EAAAGlxTSFxbUkhAQz89ODI0EwAAAAAAAAAAAAg5FjtOGAohBQkpPEE7CUhSNjRPFwAAL0dCLikjKAAAAAAAAAAAAAAAAAAAAAAAAA=="],"緊張したまま始めてもいいよ。ここから小さく拍手してるね。":["line-fc15c60c2daa0fe6.mp3","AAAAAAAAAAANKkBBOww6XFw7IwlaU0tWW0RaWjEcW0UwQDdPSAhQUkJAMjI8RDovLyQWGRUAABFcKz9cH0NcXFxcGxIcR1pYCVxLFEkuLVshFyEaQSseC0dcOEg1PEVHRUc2AgAAAAAAAAAAAAA="],"うん、話してくれてありがとう。そのとき、いちばん分かってほしかったのはどんなこと？":["line-4e4923df59e17f0b.mp3","AAAAAAAAAAAAADREPTYxMDccAAAABCNcVVxZJRkGWS0RUEdcOghcVFlYRVw/XEsHQ0lHOSUFCEpIW0QOUzkAGUZOVk8sAABCORUuTlxcW0pNXDkgXEgJAEk9P1w0JAZMUAkAL0wzPTtAS1dDF1xcWlxaXDkMOjsIVFhGNgsAAAAAAAAAAAAAAA=="],"そっか。話しづらいところは飛ばして大丈夫だよ。もう少し話す？　それとも、ひと息つこっか。":["line-031dfd07ffe6418a.mp3","AAAAAAAAAAAAAAAAAAAAAAUMVzsAAA5SVlJCNzcdAAAAAAAAAAAAAAAHQURJNhwoIi5cUUtPIFI9RUxaXDsfP1NPKRQhTDVcXFwxS1xXMlJRXFtcV05BNAEAAAAuUVxCBQIyXCQcLhYYPztAREEUAC9cXEUKAAAAAAU2SklHCjlRO0JRTk1EJxwADwY7XFxRFhEAAAUJEU9bEAAAPFxcXFA3OwwAAAAAAAAAAAAAAAAAAAA="],"聞かせてくれてありがとう。今はここまでにしても、もう少し続けてもいいよ。":["line-22b07046f68f95a3.mp3","AAAAAAAAAAAAAAcMFlNMD0lUE1w/CVZbXC1FXFxcWE9ZXEMLXFxcUT0fEQAAAAAAAAs5SFtXT1BMFBQvKBBWPUpOPkhEMzM7HxIAQ1w9O0NCMB5BWVxXIgAAIFw+JAsABy4uOUQSUD0HTjcwMjU4QkdHRVxTT0EuEwAAAAAAAAAAAAAA"],"アンコール、ありがとう！　じゃあ、もう一回いくよ！":["line-098302587f6f224c.mp3","AAAAAAAAAAAAAAAAAAAzSUQ1OysSXFxcWkNcXExWR1w/XE0nDllKQjkqIQAAAAAAAAAAAAAKGENHOj01KSg6PTIzEwdBQD8xIAxVUFlcXFwwCwAAAAAAAAAAAAAAAAAAAA=="],"楽しんでくれたんだね。わたしも、すっごく楽しかった！":["line-6dea6ddd6be56220.mp3","AAAAAAAAAAAAAElZQk46GzQ6QEFcLSNcXFkQU1xTQEdYUDdFTlNSV1RcXBlKXDwgKkVUVyUAA0tcHwBcWRUGCktITVFGIRsTWkQDAABPXFlORzIZAAAAAAAAAAAAAAAAAAA="],"声、届いてるよ。いっしょに盛り上がってくれて、ありがとう！":["line-291eb81f01891c7f.mp3","AAAAAAAAAAAAAAAAABNMXFlVUQ40WTtZXFxLESpXLjgzNzAdHx0AADM+GSFBPUVOWkxcXFYwXD4GAD8SKklcXBE+UVFcRltKXDgATlpMMy8uDgAAAAAAAAAAAAAAAAAA"]};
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
    player.onwaiting = player.onstalled = null;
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
  player.onplaying = () => { if (live) clearTimeout(timeout); };
  player.onwaiting = player.onstalled = guard;
  player.onended = done;
  player.onerror = fail;
  document.addEventListener("visibilitychange", resume);
  player.src = new URL("voice/" + clip[0], document.baseURI).href;
  guard();
  try { player.play()?.catch(fail); } catch { fail(); }
}

function et(){let[e,t]=(0,n.useState)("neutral"),[a,i]=(0,n.useState)(ee),[s,l]=(0,n.useState)(ee),[o,c]=(0,n.useState)(!1),[d,h]=(0,n.useState)(!1),[u,E]=(0,n.useState)(!1),[y,j]=(0,n.useState)(""),[R,A]=(0,n.useState)(!1),[N,M]=(0,n.useState)(!1),[L,k]=(0,n.useState)(""),[C,P]=(0,n.useState)(null),[U,O]=(0,n.useState)([]),[D,F]=(0,n.useState)(0),z=(0,n.useRef)(0),B=(0,n.useRef)(null),X=(0,n.useRef)(null),H=(0,n.useRef)({}),speechClock=(0,n.useRef)(null),voiceMedia=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e="uniform";try{"stage"===localStorage.getItem(Y)&&(e="stage")}catch{}P(e)},[]);const autoStageSmile = (0,n.useRef)(false);
const roomNode = (0,n.useRef)(null);
const screenBusy = (0,n.useRef)(false);
const previousNativeScreen = (0,n.useRef)(false);
const [nativeScreen, setNativeScreen] = (0,n.useState)(false);
const [screenMessage, setScreenMessage] = (0,n.useState)("");
const [railVisible, setRailVisible] = (0,n.useState)(true);
const [visualOnly, setVisualOnly] = (0,n.useState)(false);
const [displayMenu, setDisplayMenu] = (0,n.useState)(false);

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
    if (event.key !== "Escape" || event.repeat || event.isComposing || event.defaultPrevented) return;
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
let G=(0,n.useCallback)(e=>{try{localStorage.setItem(Y,e)}catch{}},[]);(0,n.useEffect)(()=>{let e=()=>E(typeof Audio==="function"||"speechSynthesis"in window&&window.speechSynthesis.getVoices().some(e=>e.lang.startsWith("ja")));return e(),window.speechSynthesis?.addEventListener("voiceschanged",e),()=>{window.speechSynthesis?.removeEventListener("voiceschanged",e),stopReonaAudio(voiceMedia),window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current)}},[]);let $=(0,n.useCallback)((e,t=d)=>{let a=++z.current;
const now=performance.now(),clock={timing:makeSpeechBeats(e),at:now,started:now,offset:0,speed:1,native:false};
speechClock.current=clock;stopReonaAudio(voiceMedia);
window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current),c(!0);let r=()=>{z.current===a&&c(!1)};const captionTimer=()=>{if(B.current)clearTimeout(B.current);B.current=setTimeout(r,Math.min(1e4,Math.max(1600,95*e.length)))};
if(!t){captionTimer();return}
const systemVoice=()=>{
if(z.current!==a)return;
clock.at=clock.started=performance.now();clock.offset=0;clock.native=false;
captionTimer();
if(!window.speechSynthesis){j("音声を再生できませんでした。字幕でお楽しみください。");return}
let n=window.speechSynthesis.getVoices().filter(e=>e.lang.startsWith("ja"));if(!n.length)return void j("日本語音声が見つからないため、字幕でお楽しみください。");let i=new SpeechSynthesisUtterance(e);i.lang="ja-JP",i.voice=n.find(e=>/Kyoko|O-Ren|Nanami|Haruka|Google 日本語/i.test(e.name))||n[0],i.rate=.94,i.pitch=1.05,i.onboundary=event=>{if(z.current===a)followSpeechBoundary(clock,event)},i.onstart=()=>{
  if(z.current!==a)return;
  clock.native=true;clock.started=clock.at=performance.now();clock.offset=0;
  if(B.current)clearTimeout(B.current);
  B.current=setTimeout(r,18e3)
},i.onend=r,i.onerror=e=>{r(),z.current===a&&"interrupted"!==e.error&&"canceled"!==e.error&&j("音声を再生できませんでした。字幕はそのまま楽しめます。")},j("端末の日本語音声で再生しています。");window.speechSynthesis.speak(i)};
j("");
const clip=recordedReonaLines[e];
if(clip&&typeof Audio==="function"){try{startReonaAudio(voiceMedia,clip,clock,()=>z.current===a,r,systemVoice)}catch{systemVoice()}}
else systemVoice()},[d]),q=(0,n.useCallback)((e,a,r=!1)=>{autoStageSmile.current=r&&e==="stageSmile";let n=H.current[e]||0;H.current[e]=n+1;let s=a||_[e][n%_[e].length];t(e),F(e=>e+1),i(s),$(s),r&&O(e=>[...e.slice(-15),{role:"assistant",content:s}])},[$]);(0,n.useEffect)(()=>{
  if(autoStageSmile.current && e==="stageSmile" && (!o || C!=="stage")){
    autoStageSmile.current=false;
    t("neutral");
  }
},[e,o,C,D]);
function W(e=L){let t;if(!(e=e.trim().slice(0,600)))return;A(!1),k(""),O(t=>[...t.slice(-14),{role:"user",content:e}]);const live=stageAudienceReply(e,C);const care=careReply(e,H.current,live?.emotion==="stageSmile");let a=care||live||(t=e.replace(/\s/g,""),/泣いて|泣く顔|涙見せ|うるうる/.test(t)?{emotion:"cry",text:_.cry[0]}:/悲し|つらい|辛い|寂し|さみし|落ち込|泣きたい/.test(t)?{emotion:"neutral",text:"今は無理に元気を出さなくてもいいよ。温かいものを飲んで、少し休もう。"}:/怒って|むくれ|ぷく|からか/.test(t)?{emotion:"angry",text:_.angry[0]}:/可愛|かわい|好き|綺麗|きれい|照れ/.test(t)?{emotion:"shy",text:_.shy[0]}:/手を振|手振|ばいばい|バイバイ|またね|さようなら|じゃあね/.test(t)?{emotion:"wave",text:/手を振|手振/.test(t)?_.wave[0]:_.wave[2]}:/ただいま/.test(t)?{emotion:"wave",text:_.wave[1]}:/こんにちは|おはよう|こんばんは|やっほ/.test(t)?{emotion:"wave",text:_.wave[0]}:/おやすみ|寝る|眠い/.test(t)?{emotion:"neutral",text:"今日も一日おつかれさま。あとはゆっくり休んでね。おやすみなさい。"}:/疲れ|つかれ|休憩|ひと休み/.test(t)?{emotion:"neutral",text:"おつかれさま。肩の力をふっと抜いて。ひと休みしてから、次のことを考えよっか。"}:/応援|励ま|頑張|がんば|できるかな/.test(t)?{emotion:"happy",text:"うん、応援してるよ。小さな一歩でも、進めたら十分。自分のペースを大切にしてね。"}:/歌|うたって|音楽|ミュージック|曲|ライブ/.test(t)?{emotion:"happy",text:"音楽って、気分を変えてくれるよね。今日はお気に入りの一曲で、ひと息ついてみよう。"}:/勉強|試験|テスト|宿題/.test(t)?{emotion:"neutral",text:"まずは一問だけ、やってみよっか。小さく区切ると、取りかかりやすくなるよ。"}:/お茶|紅茶|コーヒー|珈琲|お菓子|おかし|おやつ|飴/.test(t)?{emotion:"happy",text:"いいね、お茶の時間にしよう。ひと口ずつ、のんびり。何でもない話も楽しそう。"}:/笑|楽しい|面白|おもしろ/.test(t)?{emotion:"happy",text:_.happy[0]}:/ありがと|感謝/.test(t)?{emotion:"happy",text:"どういたしまして。少しでも気分が明るくなっていたら、うれしいな。"}:/名前|誰|だれ|玲緒菜|れおな|reona/i.test(t)?{emotion:"neutral",text:"松下玲緒菜をイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。"}:{emotion:"neutral",text:H.current.listening?chooseCareLine(H.current,"listen-more",listeningLines):"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。"});if(!care)H.current.listening=false;q(a.emotion,a.text,!0)}(0,n.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(a);l("");let e=0,t=setInterval(()=>{e++,l(a.slice(0,e)),e>=a.length&&clearInterval(t)},42);return()=>clearInterval(t)},[a,D]),(0,n.useEffect)(()=>{if(!R)return;let e=["wave","shy","happy","stageSmile","angry","cry","neutral"],t=0;q(e[t++]);let nextAt=performance.now()+5500;
let a=setInterval(()=>{
  if(performance.now()<nextAt)return;
  if(speechClock.current?.media || (d && window.speechSynthesis?.speaking))return;
  q(e[t%e.length]);t++;nextAt=performance.now()+5500
},250);return()=>clearInterval(a)},[R,q]),(0,n.useEffect)(()=>{let e=e=>{if(roomNode.current?.classList.contains("room-visual-only")||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.matches("input:not([type=radio]),textarea,[contenteditable]"))return;let t=Number(e.key)-1;t>=0&&t<I.length&&(A(!1),q(I[t].id))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[q]),(0,n.useEffect)(()=>{if(!N&&!visualOnly)X.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[U]),(0,n.useEffect)(()=>{let e=document.modelContext;if(!e?.registerTool)return;let t=new AbortController;return Promise.resolve(e.registerTool({name:"set_character_emotion",title:"REONA ROOMの表情を変える",description:"2Dキャラクターの感情、動作、セリフを切り替える。",inputSchema:{type:"object",properties:{emotion:{type:"string",enum:I.map(e=>e.id)}},required:["emotion"],additionalProperties:!1},annotations:{readOnlyHint:!1,untrustedContentHint:!1},execute:async e=>{let t=e?.emotion;if(!I.some(e=>e.id===t))throw Error("Unknown emotion");return A(!1),q(t),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),{emotion:t,mode:"expression_demo"}}},{signal:t.signal})).catch(()=>{}),()=>t.abort()},[q]);const changeVoice=e=>{h(e),j(""),e?$(a,!0):(z.current++,stopReonaAudio(voiceMedia),window.speechSynthesis?.cancel(),B.current&&clearTimeout(B.current),c(!1))};
const renderChatForm=expanded=>(0,r.jsxs)("form",{className:expanded?"chat-form focus-chat-form":"chat-form",onSubmit:e=>{e.preventDefault(),W()},children:[(0,r.jsx)("input",{value:L,onChange:e=>k(e.target.value),maxLength:600,placeholder:"「こんにちは」「応援して」など…","aria-label":"キャラクターへのメッセージ"}),(0,r.jsx)(T,{type:"submit",size:"icon",className:"send-button","aria-label":"メッセージを送る",disabled:!L.trim(),children:(0,r.jsx)(v.A,{size:19})})]});let et=I.find(t=>t.id===e);return(0,r.jsxs)("main",{ref:roomNode,className:"room "+(N||visualOnly?"room-focus":"")+(visualOnly?" room-visual-only":""),children:[(0,r.jsxs)("header",{className:"room-header",children:[(0,r.jsxs)("div",{className:"wordmark",children:[(0,r.jsxs)("span",{className:"logo-mark","aria-hidden":"true",children:["R",(0,r.jsx)("span",{children:"✦"})]}),(0,r.jsxs)("span",{children:["REONA ",(0,r.jsx)("b",{children:"ROOM"}),(0,r.jsx)("small",{children:"松下玲緒菜 \xb7 CHARACTER ROOM"})]})]}),(0,r.jsx)("span",{className:"mode-label",children:"非公式ファンアート"})]}),(0,r.jsxs)("div",{className:"room-layout",children:[(0,r.jsxs)("section",{className:"stage","aria-label":"松下玲緒菜をイメージした2Dファンアート",children:[(0,r.jsx)("div",{className:"ambient-orbit orbit-one","aria-hidden":"true"}),(0,r.jsx)("div",{className:"ambient-orbit orbit-two","aria-hidden":"true"}),(0,r.jsxs)("div",{className:"stage-top",children:[(0,r.jsxs)("fieldset",{className:"outfit-switch",children:[(0,r.jsx)("legend",{className:"sr-only",children:"玲緒菜の衣装"}),Object.keys(V).map(e=>(0,r.jsxs)("label",{children:[(0,r.jsx)("input",{type:"radio",name:"reona-outfit",value:e,checked:(C??"uniform")===e,onChange:()=>P(e)}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:`fabric-${e}`,"aria-hidden":"true"}),V[e].label]})]},e))]}),C&&(0,r.jsxs)("div",{className:"room-display-menu",children:[
          (0,r.jsx)("button",{type:"button",className:"room-display-trigger","aria-expanded":displayMenu,
            "aria-controls":"room-display-options",onClick:()=>setDisplayMenu(open=>!open),children:"表示設定"}),
          displayMenu&&(0,r.jsxs)("div",{className:"room-display-popup",id:"room-display-options",children:[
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
        }),N&&screenMessage&&(0,r.jsx)("span",{className:"screen-status",role:"status",children:screenMessage}),(0,r.jsx)(T,{variant:"ghost",size:"icon",className:"stage-expand","aria-label":N?"通常表示に戻す":"キャラクターを大きく表示",onClick:()=>{if(N)changeNativeScreen(true);else M(true)},children:N?(0,r.jsx)(m.A,{}):(0,r.jsx)(g.A,{})})]}),(0,r.jsxs)("div",{className:"stage-caption","aria-hidden":"true",children:[(0,r.jsx)("span",{children:"Reona"}),(0,r.jsx)("span",{children:"A LITTLE MOMENT"})]}),(0,r.jsx)(K,{outfit:C,emotion:e,speaking:o,reactionId:D,speechClock,onReady:G,onTouch:()=>{A(!1),q("shy")}}),(0,r.jsxs)("div",{className:"character-name",children:[(0,r.jsx)("span",{children:"松下 玲緒菜"}),(0,r.jsx)("small",{children:"REONA MATSUSHITA / ANIME FAN ART"})]}),(0,r.jsxs)("div",{className:"dialogue-bubble "+(o?"is-speaking":""),"aria-live":"polite",children:[(0,r.jsxs)("div",{className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"玲緒菜"}),(0,r.jsxs)("span",{className:"waveform","aria-hidden":"true",children:[(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{}),(0,r.jsx)("i",{})]})]}),(0,r.jsx)("p",{"aria-label":a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[s,(0,r.jsx)("span",{className:o?"text-caret":"text-caret hidden-caret"})]})})]}),(0,r.jsxs)("div",{className:"stage-bottom",children:[(0,r.jsx)("span",{children:"キャラクターをタッチしてみて"}),(0,r.jsx)("span",{className:"emotion-tag",children:et.label})]})]}),(0,r.jsxs)("aside",{className:"control-panel",children:[(0,r.jsxs)("section",{className:"emotion-section","aria-labelledby":"emotion-heading",children:[(0,r.jsxs)("div",{className:"section-title",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("span",{className:"eyebrow",children:"EXPRESSIONS & LITTLE TALKS"}),(0,r.jsx)("h1",{id:"emotion-heading",children:"ひと息つく、そのとなり。"})]}),(0,r.jsx)(p.A,{size:20})]}),(0,r.jsx)("div",{className:"emotion-grid",children:I.map((t,a)=>{let n=Q[a];return(0,r.jsxs)(T,{variant:"ghost",className:"emotion-button "+(t.id==="stageSmile"?"stage-smile-button ":"")+(e===t.id?"selected":""),"aria-pressed":e===t.id,onClick:()=>{A(!1),q(t.id)},children:[(0,r.jsx)(n,{size:22}),(0,r.jsx)("span",{children:t.label}),(0,r.jsx)("small",{children:t.english})]},t.id)})}),(0,r.jsxs)(T,{variant:"outline",className:"auto-button","aria-pressed":R,onClick:()=>A(e=>!e),children:[R?(0,r.jsx)(x.A,{size:16}):(0,r.jsx)(f.A,{size:16}),R?"おまかせ再生を止める":"すべての表情をみる"]})]}),(0,r.jsxs)("section",{className:"conversation-section","aria-labelledby":"conversation-heading",children:[(0,r.jsxs)("div",{className:"conversation-heading",children:[(0,r.jsx)("h2",{id:"conversation-heading",children:"今日は、どんな日？"}),(0,r.jsx)("span",{children:"ひとこと会話"})]}),(0,r.jsx)("p",{className:"conversation-note",children:"言葉に合わせて、用意された創作セリフで返します。"}),(0,r.jsx)("div",{className:"suggestions",children:["話を聞いて","ちょっと不安","手を振って"].map(e=>(0,r.jsx)("button",{onClick:()=>W(e),children:e},e))}),U.length>0&&(0,r.jsxs)("div",{className:"chat-history","aria-label":"会話履歴",children:[U.slice(-6).map((e,t)=>(0,r.jsxs)("div",{className:"chat-message "+e.role,children:[(0,r.jsx)("small",{children:"user"===e.role?"あなた":"玲緒菜 \xb7 創作"}),(0,r.jsx)("p",{children:e.content})]},t)),(0,r.jsx)("div",{ref:X})]}),!N&&renderChatForm(false)]}),(0,r.jsxs)("section",{className:"quotes-section","aria-label":"オリジナルのひとこと",children:[(0,r.jsxs)("div",{className:"quote-heading",children:[(0,r.jsx)("span",{children:"気分に合わせて、ひとこと"}),(0,r.jsx)("small",{children:"ORIGINAL LINES"})]}),(0,r.jsx)("div",{className:"quote-buttons",children:J.map((e,t)=>{let a=Z[t];return(0,r.jsxs)("button",{onClick:()=>{A(!1);
const topic = e.id === "encourage" ? "cheer" : e.id === "tea" ? "rest" : null;
const line = topic && careTopics.find(item=>item.id===topic);
q(e.emotion,line ? chooseCareLine(H.current,"button-"+topic,[e.text,...line.lines]) : e.text)},children:[(0,r.jsx)(a,{size:14}),e.title]},e.id)})})]}),(0,r.jsxs)("div",{className:"voice-row",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)(b.A,{size:17}),(0,r.jsx)("label",{htmlFor:"voice-toggle",children:"キャラクター音声"}),(0,r.jsx)("small",{children:"合成音声"})]}),(0,r.jsx)(S,{id:"voice-toggle",checked:d,disabled:!u,onCheckedChange:changeVoice})]}),(!u||y)&&(0,r.jsx)("p",{className:"voice-note",children:y||"オンにすると、表示中のセリフから再生します。"}),(0,r.jsxs)("p",{className:"connection-note",children:["非公式ファンアート・セリフはすべて創作です。",(0,r.jsx)("br",{}),"参考素材をもとにした合成音声です。",(0,r.jsx)("br",{}),(0,r.jsx)("span",{children:"自由AI会話未接続"}),(0,r.jsx)("span",{className:"note-divider",children:"/"}),"キャラクター音声"]})]})]}),(0,r.jsxs)("footer",{className:"room-footer",children:[(0,r.jsxs)("span",{children:["REONA ROOM ",(0,r.jsx)("span",{className:"footer-divider",children:"/"})," AN UNOFFICIAL CHARACTER EXPERIENCE"]}),(0,r.jsx)("span",{children:"なんでもない日に、小さな彩りを。"})]}),N&&railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-controls",role:"group","aria-label":"表情の選択",children:[I.slice(1).map(t=>(0,r.jsx)("button",{"aria-pressed":e===t.id,onClick:()=>{A(!1),q(t.id)},children:t.label},t.id)),(0,r.jsx)("button",{"aria-label":"通常の表情",title:"通常の表情","aria-pressed":e==="neutral",onClick:()=>{A(!1),q("neutral")},children:(0,r.jsx)(w.A,{size:18})})]}),N&&!visualOnly&&renderChatForm(true),visualOnly&&(0,r.jsx)("button",{type:"button",className:"room-visual-return","aria-label":"キャラクターのみの表示を終了",onClick:exitVisualOnly})]})}}},e=>{e.O(0,[718,441,794,358],()=>e(e.s=1613)),_N_E=e.O()}]);