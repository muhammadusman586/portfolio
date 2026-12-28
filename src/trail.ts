import { soundscape } from './ambience';
import { PROJECTS } from './data';

const { sin, cos, PI, abs, max, min } = Math;
const tau = 2 * PI;
const clamp = (x: number) => min(1,max(0,x));
function ease(x: number) {
  const t = clamp(x);
  return t*t*(3-2*t);
}
function random(x: number) {
  const n = sin(x*341.3+17)*43371;
  return n-Math.floor(n);
}

// Reuse irregular branches across the three depths of woodland.
function fir(seed: number) {
  const tree = new Path2D();
  tree.moveTo(0,-100);
  tree.lineTo(-1.6,1);
  tree.lineTo(1.6,1);
  for (const side of [-1,1]) {
    for(let i=0;i<38;i++){
      const y = -98+i*2.2;
      const width = side*(2+i*.44)*(.55+random(i+seed)*.65);
      tree.moveTo(0,y);
      for(let j=1;j<=12;j++){
        const t=j/12;
        tree.lineTo(width*t, y+abs(width)*(.95*t-.3*t*t)+random(i*12+j)*2);
      }
      for(let j=12;j>=0;j--){
        const t=j/12;
        tree.lineTo(width*t,y+abs(width)*(.7*t)+random(i*31+j)*5+2);
      }
      tree.closePath();
    }
  }
  return tree;
}

export function createTrail(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const trees = [fir(3),fir(7),fir(19)];
  const ink = '#100e22';
  let width=0, scale=1;
  function resize(){
    const ratio = min(devicePixelRatio,2);
    if (canvas.width === Math.round(canvas.clientWidth*ratio) && canvas.height === Math.round(canvas.clientHeight*ratio) && width) return;
    canvas.width = Math.round(canvas.clientWidth*ratio);
    canvas.height = Math.round(canvas.clientHeight*ratio);
    scale=canvas.height/900;
    width=canvas.width/scale;
    if (staticScene && time) draw(lastProgress,true);
  }
  const contact = canvas.closest("main")!.querySelector<HTMLElement>(".contact")!;
  let arrival=0, staticScene=false;
  const cabinScene=contact.parentElement!;
  const end=Array.from(canvas.closest('main')!.querySelectorAll('.scene')).indexOf(cabinScene);
  let lastProgress=-1, last=0, pace=0, phase=0, time=0;
  resize();
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);

  function box(x:number,y:number,w:number,h:number,color:string) {
    ctx.fillStyle=color;
    ctx.fillRect(x,y,w,h);
  }
  function dot(x:number,y:number,r:number,color:string){
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }
  function stroke(color:string,weight:number,...coords:number[]){
    ctx.strokeStyle=color;
    ctx.lineWidth=weight;
    ctx.beginPath();
    ctx.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2) ctx.lineTo(coords[i],coords[i+1]);
    ctx.stroke();
  }
  function light(x:number,y:number,r:number,color:string) {
    const glow=ctx.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color);
    glow.addColorStop(1,'transparent');
    ctx.fillStyle=glow;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  // Rasterize the dense needles once, including smaller sprites for distant trees.
  const sprites = new Map<string,HTMLCanvasElement>();
  function pine(x:number,y:number,height:number,color:string,seed:number){
    const index=abs(seed)%3;
    const size=height<60?100:800;
    const key=color+index+size;
    let sprite=sprites.get(key);
    if (!sprite) {
      sprite=document.createElement('canvas');
      sprite.width=size*.6;
      sprite.height=size;
      const paint=sprite.getContext('2d')!;
      paint.translate(size*.3,size);
      paint.scale(size/100,size/100);
      paint.fillStyle=color;
      paint.fill(trees[index]);
      sprites.set(key,sprite);
    }
    ctx.drawImage(sprite,x-height*.3,y-height,height*.6,height);
  }
  function bridge(distance:number){
    const start=heroOrigin()+1160-distance;
    const finish=start+1440;
    if (finish<0 || start>width) return;
    box(start,793,1440,110,'#292038');
    box(start,793,1440,12,'#683b40');
    box(start,793,1440,3,'#efa559');
    for(let i=0;i<=12;i++){
      const x=start+i*120;
      box(x-6,715,12,190,ink);
      if(i===12) break;
      stroke(ink,7,x,810,x+120,888);
      stroke(ink,7,x,888,x+120,810);
      ctx.strokeStyle='#25182b';
      ctx.lineWidth=4;
      ctx.beginPath();
      ctx.moveTo(x,724);
      ctx.quadraticCurveTo(x+60,770,x+120,724);
      ctx.stroke();
      if (i%3===0) {
        box(x-10,687,20,29,ink);
        box(x-6,691,12,18,'#ffcd84');
        light(x,700,52,'#ffaa5288');
      }
    }
  }
  function heroOrigin(){ return width*.46; }
  // Cache the hand-drawn outlines. Joints move in local coordinates.
  const paths = new Map<string,Path2D>();
  function shape(color:string,d:string) {
    let path=paths.get(d);
    if(!path) { path=new Path2D(d); paths.set(d,path); }
    ctx.fillStyle=color;
    ctx.fill(path);
  }
  function leg(hips:number,foot:number,lift:number,far:boolean,flex:number){
    const dy=-9-lift-hips;
    const d=Math.hypot(foot,dy);
    const bend=Math.sqrt(max(0,39*39-d*d/4))/d;
    const kx=foot/2+dy*bend, ky=hips+dy/2-foot*bend;
    const denim=far?'#19182f':'#33334e';
    stroke(ink,21,0,hips,kx,ky);
    stroke(denim,18,0,hips,kx,ky);
    stroke(ink,17,kx,ky,foot,-10-lift);
    stroke(denim,14,kx,ky,foot,-10-lift);
    if(!far){
      stroke('#514761',2,1,hips-6,kx+4,ky-5,kx+7,ky);
      stroke('#28263e',3,kx-5,ky+1,kx+3,ky+5);
      stroke('#514761',1.6,kx+4,ky+8,foot+6,-17-lift);
    }
    ctx.save();
    ctx.translate(foot,-lift);
    ctx.rotate(flex*.31);
    shape(ink,'M-8 -14 L5 -14 Q9 -9 18 -8 Q23 -7 22 -2 Q14 1 -8 0Z');
    shape(far?'#58343b':'#b34a36','M-6 -11 L4 -11 L12 -6 L3 -5 L-6 -6Z');
    stroke('#ffe0ae',2.5,-7,-2,9,-2,20,-3);
    stroke('#f5ce9f',1.2,5,-8,10,-10+flex*4,14,-7+flex*5);
    ctx.restore();
  }
  function backpack(x:number,y:number,bounce:number){
    ctx.save();
    ctx.translate(x,y+bounce);
    ctx.rotate(.09+bounce*.022);
    stroke(ink,3,-5,-47,-5,-54,5,-54,6,-46);
    shape(ink,'M-16 -3 Q-20 -15 -16 -39 Q-15 -55 9 -50 Q16 -49 17 -33 L17 -1 Q-9 4 -16 -3');
    shape('#38506a','M-14 -5 L-14 -36 Q-13 -50 4 -48 L11 -45 L12 -5Z');
    shape('#21354c','M-15 -25 Q-10 -30 2 -26 L2 -5 L-15 -5Z');
    stroke('#698399',1.6,-13,-34,-11,-41,-6,-45,1,-46);
    stroke('#e48a4b',2,-15,-23,-2,-23);
    box(-9,-39,9,6,'#d38d5e');
    box(-13,-22,2,5,'#ecbd7d');
    stroke('#15192d',3,5,-43,6,-7);
    ctx.restore();
  }
  function head(t:number,tilt:number,screen:number,rim:string){
    ctx.save();
    ctx.translate(4,-78);
    ctx.rotate(tilt);
    // Profile, cheek, close beard and swept hair.
    shape('#9a513e','M-12 -9 L15 -14 L20 -6 L21 2 L26 8 L21 10 Q22 22 12 23 L6 22 L4 30 L-10 26Z');
    shape('#e69a6b','M-1 -11 L16 -12 L19 -5 L20 3 L25 8 L20 9 L19 15 L12 17 Q4 14 3 7Z');
    shape('#38202b','M1 1 Q6 14 14 13 L20 11 Q22 21 16 23 Q6 24 0 15 L-6 8Z');
    stroke('#a76149',1.5,15,15,20,14);
    stroke('#ffce8d',1.5,20,2,25,8,22,9);
    shape('#181326','M-13 14 Q-24 3 -21 -11 L-24 -8 Q-21 -27 -3 -26 Q11 -29 23 -20 L20 -20 Q26 -16 19 -9 Q9 -14 1 -9 L-1 4Z');
    shape('#342237','M-20 -12 Q-13 -29 10 -23 Q-4 -23 -8 -15 Q2 -24 19 -17 Q5 -19 1 -14Z');
    stroke(rim,1.5,-10,-23,0,-26,10,-25,18,-21);
    stroke('#492737',2.2,11,-6,17,-6);
    if(!t || t%4.6>.16) dot(16,0,1.6,ink);
    else stroke(ink,1.3,13,1,17,1);
    shape('#8dddf944','M10 -3 L23 -3 L21 5 L13 5Z');
    stroke('#181629',1.9,0,-3,24,-3,22,4,20,6,13,6,10,-3);
    stroke(screen>.3?'#bffaff':rim,1.4,20,-1,18,2);
    // Padded headband and copper ear cup.
    stroke(ink,5,-7,-1,-7,-17,-3,-25,2,-26);
    stroke('#73617a',1.7,-9,-7,-9,-18,-5,-25);
    dot(-6,1,11,ink);
    dot(-6,1,8.5,'#49435a');
    dot(-6,1,6.6,'#201e35');
    stroke('#ffa668',1.6,-10,0,-7,-3,-4,-3);
    if(screen) light(24,10,27,'rgba(127,224,255,'+screen*.32+')');
    ctx.restore();
  }
  function traveler(stand:number,phase:number,pace:number,sprint:number,t:number,wave:number,progress:number){
    ctx.save();
    const seated=1-stand;
    const run=sprint*pace;
    const stride=sin(phase)*pace;
    const hips=-51-29*stand - pace*(2+3*sprint)*cos(phase*2)-run*3;
    const plant=2/PI*Math.asin(sin(phase));
    const step=pace*(29+10*sprint)*(plant*.78+sin(phase)*.22);
    const reach=seated*34;
    const lift=(12+21*sprint)*pace;
    const breath=sin(t*2.2)*(1-pace);
    const idle=stand*(1-pace)*(1-ease(progress-(end-1.05)));
    const gesture=(start:number,length:number)=> {
      const f=(t%15-start)/length;
      return ease(f*4)*ease((1-f)*4)*idle;
    };
    const adjust=gesture(3,1.7), check=gesture(8,2), stretch=gesture(12,2);
    const inspect=progress<=PROJECTS.length+.3 ? idle*ease(1-abs(progress-Math.round(progress))*4) : 0;
    const screen=1-ease(progress/.11);
    const lantern=progress>=3 && progress<=end-1 ? ease(1-abs(progress-Math.round(progress))*3) : 0;
    const rim=progress<2?'#ffce86':progress<5.7?'#ffe4a2':'#bcbcf5';
    const pickup=ease((progress-.21)/.18);
    const bounce=pace*2.5*sin(phase*2-.7);
    const bagX=-64+38*pickup;
    const bagY=-42+pickup*(hips+36);
    backpack(bagX,bagY,bounce);
    leg(hips,reach-step+14*(1-pace),lift*max(0,-cos(phase)),true,max(0,-cos(phase))*pace);
    leg(hips,reach+step-12*(1-pace),lift*max(0,cos(phase)),false,max(0,cos(phase))*pace);
    ctx.translate(0,hips+1.4*breath);
    const lean=.14*seated+.19*run+.012*breath+.05*inspect-.07*stretch;
    ctx.rotate(lean);
    const swing=stride*(29+11*sprint);
    const farHand=15+swing*.76+32*seated;
    const farY=3-20*run-abs(stride)*9-11*seated+2*sin(t*17)*seated;
    stroke('#933238',14,6,-42,14+swing*.45,-16,farHand,farY);
    dot(farHand,farY,5,'#c67854');
    // Folds, ribbed hem, hood and moving drawcord.
    shape('#942f31','M-22 3 Q-18 -7 -21 -33 Q-23 -54 -5 -58 Q18 -60 21 -39 L20 -12 L23 1 Q0 10 -22 3');
    shape('#e9552e','M-16 -6 Q-21 -45 -10 -51 L10 -54 Q22 -47 20 -28 L18 -13 L21 -5 Q7 2 -16 -6');
    shape('#ff8440','M-11 -45 Q14 -55 18 -39 L19 -19 L11 -24 L4 -39Z');
    shape('#b2352c','M-15 -10 L7 -17 L17 -9 L4 -11 L-7 -6Z');
    stroke(rim,2,12,-51,19,-41,20,-22);
    stroke('#ff8747',2,-18,0,0,2,19,-1+stride*2);
    head(t,.16*seated+.045*stride+.32*check+.17*inspect-.17*stretch-.18*gesture(5,2),screen,rim);
    shape('#ae382b','M-23 -38 Q-34 -67 -12 -61 Q5 -51 15 -57 L16 -50 Q3 -40 -23 -38');
    stroke('#ff8945',5,-24,-49,-23,-57,-15,-59,0,-53,12,-55);
    stroke('#ffdc9e',1.5,13,-49,14-stride*4,-32+bounce);
    if(pickup){
      ctx.save();
      ctx.globalAlpha*=pickup;
      stroke('#181a30',7,-19,-45,-7,-51,2,-42,5,-24);
      stroke('#537087',2,-18,-48,-8,-53,1,-46);
      ctx.restore();
    }
    // Blend the wrist between the keyboard, bag, watch and headphone.
    let hx=seated*48+stand*7+run*10-swing*.78;
    let hy=3-10*seated-22*run-abs(stride)*10+2*sin(t*16)*seated;
    function target(x:number,y:number,weight:number){
      hx+=(x-hx)*weight;
      hy+=(y-hy)*weight;
    }
    const pack=ease((progress-.11)/.14);
    const stow=ease((progress-.065)/.055)*(1-ease((progress-.32)/.08));
    target(45-104*pack+pickup*38,2-34*pack-18*sin(PI*pack),stow);
    target(-2,-75,adjust);
    target(35,-34,check);
    target(8,-105,stretch);
    target(43+9*sin(t*7),-75+4*cos(t*7),wave);
    const dx=hx+7,dy=hy+42;
    const d=max(1,Math.hypot(dx,dy));
    const bend=Math.sqrt(max(0,33*33-d*d/4))/d;
    const ex=-7+dx/2-dy*bend;
    // When reaching behind, bend the elbow back instead of raising the shoulder.
    const ey=-42+dy/2+max(dx*bend,-6-26*(wave+stretch+adjust));
    stroke('#a5372b',20,-7,-42,ex,ey);
    stroke('#de4929',17,-7,-43,ex,ey,hx,hy);
    stroke('#ff8340',9,-10,-44,ex-3,ey-2,hx,hy-3);
    stroke('#ffae5c',2,-13,-44,ex-6,ey-2);
    ctx.save();
    ctx.translate(hx,hy);
    ctx.rotate(Math.atan2(hy-ey,hx-ex));
    box(-10,-8,7,16,'#782835');
    box(-6,-7,5,14,ink);
    dot(-4,-2,4,ink);
    dot(-4,-2,2.6,check>.4?'#9effef':'#647589');
    stroke('#e39869',9,2,0,8,0);
    stroke('#ffbe85',3,3,-4,8,-5);
    if(wave>.4 || stretch>.6) for(let i=-1;i<=1;i++) stroke('#ffbd85',2,6,i*2,14,i*4);
    ctx.restore();
    if(lantern) light(38,-48,72,'rgba(255,175,77,'+lantern*.19+')');
    ctx.restore();
  }
  function bench(x:number,close:number,pack:number){
    ctx.save();
    ctx.translate(x,0);
    for(const a of [-96,64]) stroke(ink,8,a,0,a+5,-37);
    stroke(ink,7,-91,-38,-101,-95);
    for(const y of [-91,-72,-42]){
      box(-111,y, y===-42?201:94,13,'#422439');
      box(-111,y, y===-42?201:94,3,'#d57852');
      box(-111,y+9, y===-42?201:94,6,ink);
    }
    // Fold the screen, then tuck the laptop into the pack before standing.
    ctx.translate(-104*pack,-18*sin(PI*pack)-34*pack);
    ctx.translate(45,-45);
    ctx.rotate(-1.35*pack);
    ctx.translate(-45,45);
    ctx.globalAlpha=1-ease((pack-.64)/.36);
    box(18,-48,56,6,ink);
    ctx.translate(72,-48);
    ctx.rotate(.2-close*1.77);
    box(-4,-44,6,44,'#221d38');
    box(-5,-43,2,40,'#a9eeff');
    if(close<.8) light(-18,-20,35,'#89efff66');
    ctx.restore();
  }
  function station(x:number,i:number,t:number) {
    ctx.save();
    ctx.translate(x,0);
    const wood='#683b35';
    // Salvaged radio equipment, the bridge beacons, and a hilltop observatory.
    if(i<=2){
      stroke(ink,4,-18,0,0,-149,18,0,-12,-58,10,-105,-7,-105,12,-58);
      if(i===1){
        for(let j=0;j<3;j++) stroke(ink,3,-24+j*5,-122-j*12,24-j*5,-122-j*12);
        dot(0,-151,3,'#ff9074');
        light(0,-151,16,'rgba(255,95,52,'+(.5+.45*sin(t*4))+')');
      } else {
        ctx.beginPath();
        ctx.arc(-8,-149,32,-.65,PI-.65);
        ctx.fillStyle='#372744';
        ctx.fill();
        stroke('#e19966',2,-34,-130,18,-168);
        stroke(ink,3,-8,-148,-24,-170);
        dot(-24,-170,4,'#ffb074');
      }
    } else if(i===6) {
      stroke(ink,6,-28,0,0,-118,28,0);
      stroke(ink,19,-25,-112,22,-143);
      stroke('#855068',8,-22,-115,20,-143);
      stroke('#ffba76',5,15,-154,30,-132);
    } else {
      stroke(ink,7,0,0,0,-124);
      box(-10,-137,20,25,ink);
      box(-6,-133,12,17,'#ffe596');
      stroke(ink,5,-13,-137,0,-148,13,-137);
      light(0,-123,45,'#ffb34fa6');
    }
    box(-7,-91,14,92,ink);
    for(let j=0;j<4;j++){
      box(-39,-88+j*10,78,10,wood);
      box(-39,-88+j*10,78,1,'#a76340');
    }
    for(const a of [-34,34]) dot(a,-69,1.8,ink);
    box(-43,-94,86,7,ink);
    box(-29,-88,58,2,'#ffe197');
    light(0,-83,58,'#ffaa4455');
    ctx.fillStyle='#fff3bf';
    ctx.font='bold 18px monospace';
    ctx.fillText('0'+i+' →',-21,-62);
    ctx.restore();
  }

  function home(x:number,time:number,arrival:number){
    ctx.save();
    ctx.translate(x,0);
    const lit=cabinScene.dataset.lit!=='false';
    const door=ease((arrival-.7)/.55)*(1-ease((arrival-2)/.36));
    const power=ease((arrival-2.34)/.28);
    // The campfire stays just outside the clearing.
    const fire=-min(360,width*.53/min(1.32,width/430));
    light(fire,-20,87+6*sin(time*9),'#ff893c88');
    for(let i=0;i<15;i++){
      const f=(time*(.6+random(i))+i/15)%1;
      dot(fire+sin(i*77+f*4)*9,-9-f*48,(1-f)*10,i%2?'#ff7137':'#ffce62');
      dot(fire+sin(i+f*7)*14,-35-f*54,1-f,'#ffbc64');
    }
    for(const a of [-1,1]) stroke('#452638',7,fire-18,-8+a*6,fire+18,-8-a*6);
    box(-110,-129,220,130,'#321f33');
    for(let i=0;i<13;i++) box(-112,-128+i*10,224,2,'#201629');
    box(48,-189,23,75,ink);
    for(let i=0;i<9;i++){
      const f=(time*.19+i/9)%1;
      dot(60+f*48+8*sin(f*9),-190-f*84,6+f*11,`rgba(221,203,234,${(1-f)*.16})`);
    }
    for(let i=0;i<84;i++) box(-1.55*i,-208+i,3.1*i+2,2,ink);
    stroke('#965264',5,-130,-125,0,-209,130,-125);
    dot(0,-153,15,lit?'#ffb65d':'#383047');
    stroke(ink,3,0,-168,0,-138);
    stroke(ink,3,-15,-153,15,-153);
    box(-32,-110,64,110,ink);
    box(-28,-106,56,106,'#ffbd68');
    box(-28,-106,56*(1-door),106,'#6f3933');
    dot(18-46*door,-48,3,'#ffc075');
    light(0,-48,104,'rgba(255,162,67,'+door*.72+')');
    for(const a of [-71,71]){
      box(a-34,-100,68,66,ink);
      box(a-30,-96,60,58,a<0&&lit?'#ffbe70':'#45304b');
      if(a>0 && power){
        ctx.globalAlpha=power;
        box(a-30,-96,60,58,lit?'#eb9a60':'#43466b');
        box(a+4,-77,22,19,ink);
        box(a+5,-75,18,15,'#adf4ff');
        for(let j=0;j<4;j++) box(a+7,-73+j*3,6+4*sin(time*3+j),1,'#398599');
        light(a+9,-67,43,'#7bdfffaa');
        dot(a-13,-70+sin(time*3),10,ink);
        stroke(ink,16,a-15,-45,a-14,-57);
        stroke(ink,5,a-13,-58,a+2,-51+sin(time*14));
        box(a-2,-51,32,13,ink);
        ctx.globalAlpha=1;
      } else if(a<0){
        box(a-2,-96,4,58,ink);
        box(a-30,-69,60,4,ink);
      }
      if(lit) light(a,-64,71,a<0?'#ffa65070':'rgba(255,170,80,'+power*.24+')');
    }
    ctx.restore();
  }

  function weather(t:number,distance:number,rain:number){
    // Two speeds of foliage pass the lens. Leave the central reading area clear.
    for(let i=0;i<34;i++){
      const f=(random(i)+t*(.052+.04*random(i+71)))%1;
      const x=((random(i+49)*width+f*180+sin(t+i)*21-distance*(.6+random(i)))%width+width)%width;
      const y=340+f*470;
      ctx.globalAlpha=sin(f*PI)*(.16+.74*ease((y-460)/160))*(1-rain);
      ctx.beginPath();
      ctx.ellipse(x,y,3+random(i)*5,1+abs(sin(i+t*3))*2,i+t*1.6,0,tau);
      ctx.fillStyle=i%2?'#f2a552':'#e36949';
      ctx.fill();
    }
    if(rain>0){
      ctx.globalAlpha=rain*.32;
      ctx.beginPath();
      for(let i=0;i<width*.34;i++){
        const y=(random(i)*800+t*(560+random(i+39)*360))%800;
        const x=(random(i+73)*width-y*.19+width)%width;
        ctx.moveTo(x,y);
        ctx.lineTo(x-3,y+16);
      }
      ctx.lineWidth=1;
      ctx.strokeStyle='#bedcff';
      ctx.stroke();
      for(let i=0;i<35;i++){
        const f=(t*2+random(i))%1;
        ctx.globalAlpha=rain*.45*(1-f);
        ctx.beginPath();
        ctx.ellipse(random(i+152)*width,797+random(i+33)*48,11*f,2*f,0,0,tau);
        ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    for(const side of [-1,1]){
      const travel=190+190*sin(distance*.012+side);
      const fringe=min(170,width*.17);
      const x=side===1?width+fringe*.69: -fringe*.69;
      pine(x+side*(travel-190)*.27,909,fringe*5.4,ink,side);
    }
  }

  function draw(progress:number,still=false){
    staticScene=still;
    const now=performance.now()/1000;
    if (!still && now-time<1/45 && progress===lastProgress) return;
    lastProgress=progress;
    const dt=min(.08,now-(time||now));
    time=now;
    const t=still?0:now;
    const night=ease((progress-1)/6);
    const rain=ease((progress-2.55)/.8)*(1-ease((progress-4.5)/1.2));
    const atHome=progress>end-.12;
    arrival=still ? (atHome?3:0) : atHome ? min(3,arrival+dt) : max(0,arrival-dt*5);
    const approach=ease((arrival-.56)/1.38);
    const inside=ease((arrival-1.78)/.27);
    const boot=still || arrival>2.38?'1':'.6';
    if(contact.style.getPropertyValue('--boot')!==boot) contact.style.setProperty('--boot',boot);
    const s=min(1.32,width/430);
    const stand=ease((progress-.23)/.17);
    const distance=max(0,progress-.4)*510;
    const delta=distance-last;
    last=distance;
    const sprint=ease((progress-1.2)/1.1)*(1-ease((progress-5.9)/1.4));
    canvas.dataset.action=progress<.11?"typing":progress<.4?"packing":atHome?(arrival<.56?"waving":arrival<2.6?"entering":"coding"):pace<.05?"resting":sprint>.5?"running":"walking";
    if(still) { pace=0; phase=0 }
    phase+=Math.sign(delta)*min(abs(delta)/(s*(22+9*sprint)),dt*(10+7*sprint));
    if(!still) pace+= (min(1,abs(delta)/max(.01,dt)/95)-pace)*min(1,dt*14);
    const homeward=ease(progress-end+1);
    const cabinOffset=min(262,width*.42/s);
    const hero=heroOrigin()+stand*34+width*.04*ease(progress/3)-(34+cabinOffset*s*.62)*homeward;
    const walking=sin(PI*approach)**.5;
    const gait=phase+approach*cabinOffset/21;
    soundscape(still,progress,gait,max(pace,walking),rain,progress>end-.5);
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,width,900);
    ctx.lineCap=ctx.lineJoin='round';
    const zoom=1+.065*(1-stand)+.042*sprint+.09*approach;
    ctx.translate((1-zoom)*width*.5,(1-zoom)*794);
    ctx.scale(zoom,zoom);
    const sunX=width*.57-progress*32, sunY=631+progress*57;
    light(sunX,sunY,258,'#ff9953aa');
    dot(sunX,sunY,69,'#ffde9e');
    if(progress>2){
      ctx.globalAlpha=ease((progress-2)/3);
      const mx=width*.75;
      light(mx,592,122,'#e2dcff66');
      dot(mx,592,32,'#fff2d7');
      ctx.globalAlpha=1;
    }
    for(let layer=0;layer<3;layer++){
      const offset=distance*(.04+.056*layer);
      const color=[`rgb(${152-night*79},${81-night*26},${106-night*12})`,'#453056','#27213f'][layer];
      ctx.beginPath();
      ctx.moveTo(0,760);
      for(let i=0;i<=width+5;i+=4){
        const x=i+offset;
        const y=646+layer*36+sin(x/120+layer)*27+sin(x/45)*8+random(Math.floor(x/4))*5;
        ctx.lineTo(i,y);
      }
      ctx.lineTo(width+5,760);
      ctx.fillStyle=color;
      ctx.fill();
      if(layer===2) for(let i=-5;i<width+12;i+=8){
        const k=Math.floor(offset/8)+Math.floor(i/8);
        const x=k*8;
        pine(x-offset,728+sin(x/120+2)*27+sin(x/45)*8,10+random(k)*34,color,k);
      }
    }
    for(let i=0;i<9;i++){
      ctx.save();
      ctx.translate((random(i)*width+t*6+width-distance*.14)%width,656+random(i+15)*74);
      ctx.scale(1,.12);
      light(0,0,260,rain>.3?'#d2daff40':'#fff0d522');
      ctx.restore();
    }
    box(0,746,width,60,'#493452');
    for(let i=0;i<120;i++){
      const x=(night>.6?width*.75:sunX)+sin(i*413)*random(i)*75+6*sin(t+i);
      box(x,747+random(i+88)*52,random(i+77)*28,1.6,'#ffc48c82');
    }
    for(let layer=0;layer<2;layer++){
      const step = layer ? 92 : 42;
      const offset = distance*(layer ? .54 : .31);
      for(let i=-3;i<width/step+4;i++){
        const k=i+Math.floor(offset/step);
        const x=k*step-offset;
        const edge=abs(x/width-.5);
        const h=(layer?520:315)*(.6+.5*random(k+46))*ease((edge-.2)*3.4);
        if(h>12) pine(x,799,h,layer?'#161429':'#302040',k);
      }
    }
    box(0,793,width,107,ink);
    box(0,793,width,6,'#ab6057');
    for(let i=0;i<width+10;i+=5) {
      const k=Math.floor((i+distance)/5);
      const x=k*5-distance;
      stroke('#151226',2,x,795,x+random(k)*10-6,790-random(k+44)*12);
      box(x,804+random(k)*85,random(k+3)*21,1.7,'#393053');
    }
    bridge(distance);
    ctx.save();
    ctx.translate(hero,794);
    ctx.scale(s,s);
    const move=distance/s;
    const size=1.09;
    if(move<width/s+200) {
      ctx.save();
      ctx.scale(size,size);
      bench((-move-34*stand)/size,ease(progress/.11),ease((progress-.11)/.14));
      ctx.restore();
    }
    for(let i=1;i<=PROJECTS.length;i++){
      const x=(i-.4)*510/s-move+min(155,width*.195/s);
      if(abs(x)>width/s+50) continue;
      station(x,i,t);
    }
    // A warm trail light appears beyond the bridge at night.
    for (let i=PROJECTS.length+1;i<end;i++){
      const pole=(i-.4)*510/s-move-108;
      stroke(ink,7,pole,0,pole,-140,pole+38,-140);
      stroke(ink,3,pole+34,-140,pole+34,-118);
      box(pole+24,-120,20,30,ink);
      box(pole+28,-116,12,20,'#ffcf83');
      light(pole+34,-106,78,'#ffad49bb');
    }
    const cabin=(end-.4)*510/s-move+cabinOffset;
    if(cabin<width/s+200) home(cabin,t,arrival);
    ctx.translate(approach*cabin,0);
    ctx.scale(size-.53*approach,size-.53*approach);
    ctx.globalAlpha=1-inside;
    traveler(stand,gait,max(pace,walking),sprint,t,ease((progress-end+.45)/.45)*ease(1-pace)*(1-ease((arrival-.26)/.32)),progress);
    ctx.restore();
    for(let i=0;i<36;i++){
      const x=(random(i)*width-distance*.35%width+width)%width+12*sin(i+t);
      const y=693+random(i+43)*102+9*cos(t+i);
      ctx.globalAlpha=(.52+.44*sin(i+t*1.7))*(.35+.65*night)*(1-rain);
      light(x,y,9,'#ffb732bb');
      dot(x,y,1.6,'#ffea93');
    }
    ctx.globalAlpha=1;
    weather(t,distance,rain);
    // A pair of swallows crosses the last light above the lake.
    if(progress<3) for(let i=0;i<3;i++){
      const x=width*.28+(t*13)%width-distance*.44+i*32;
      const y=535+sin(t*.43+i)*12+i*12;
      const wing=7*sin(t*5+i);
      stroke('#2a1c39',2,x-10,y-wing,x,y,x+10,y-wing);
    }
  }
  return {draw, destroy:()=>observer.disconnect()};
}
