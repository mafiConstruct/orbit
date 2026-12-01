(()=>{
const {OP,makeLayout,ringR}=window.O2;const C=OP.C;
const c=document.getElementById('c'),g=c.getContext('2d');
let x,y,vx,vy,hold=false,trail=[],got=[],lay,round,clock,over,msg,best=(()=>{try{return+(localStorage.getItem('orbitBest')||0)}catch(e){return 0}})(),muted=false,flash=0,intro=true,cleared=0;
let ac=null,rt=0,script=null,last=performance.now();
const DR=[[93,74],[180,113],[261,122]],DPLAN=[[0.2,1.0],[2.2,3.0]];let dmT=0,dmPause=0;
function resetDemo(){x=OP.X0;y=OP.Y0;vx=OP.VX0;vy=OP.VY0;trail=[];got=[false,false,false];hold=false;dmT=0;dmPause=0;lay={rings:DR,rr:9}}
function stepDemo(dt){if(!lay||!lay.rings||lay.rings!==DR)resetDemo();
 if(dmPause>0){dmPause-=dt;if(dmPause<=0)resetDemo();return}
 const k=Math.max(1,Math.round(dt*120));
 for(let i=0;i<k;i++){const d=1/120;dmT+=d;hold=DPLAN.some(h=>dmT>=h[0]&&dmT<h[1]);
  if(hold){const dx=C[0]-x,dy=C[1]-y,r=Math.hypot(dx,dy),a=OP.G/(r*r+OP.SOFT*OP.SOFT);vx+=dx/r*a*d;vy+=dy/r*a*d}
  const px=x,py=y;x+=vx*d;y+=vy*d;
  if(x<0)x+=OP.W;if(x>OP.W)x-=OP.W;if(y<0)y+=OP.H;if(y>OP.H)y-=OP.H;
  if(Math.abs(x-px)>100||Math.abs(y-py)>100)trail.push(null);
  DR.forEach((r,j)=>{if(!got[j]&&Math.hypot(x-r[0],y-r[1])<9)got[j]=true});
  if(dmT>6.6){dmPause=0.9;hold=false;break}}
 trail.push([x,y]);if(trail.length>150)trail.shift()}
function drawIntro(n){
 g.fillStyle='rgba(8,8,24,.6)';g.fillRect(0,0,OP.W,60);g.fillRect(0,166,OP.W,34);
 g.save();g.font='bold 30px monospace';g.shadowColor='#ff8a3a';g.shadowBlur=14;g.fillStyle='#ffd04a';g.fillText('ORBIT',10,36);g.restore();
 g.font='9px monospace';g.fillStyle='#7ee0ff';g.fillText('one button. one sun.',12,50);
 // mouse icon + live label
 const hx=12,hy=173;g.strokeStyle=hold?'#7ee0ff':'#ffd04a';g.lineWidth=1.5;g.beginPath();g.roundRect?g.roundRect(hx,hy,11,16,5):g.rect(hx,hy,11,16);g.stroke();
 g.fillStyle=hold?'#7ee0ff':'#444466';g.fillRect(hx+1,hy+1,4.5,6);
 g.font='bold 10px monospace';g.fillStyle=hold?'#7ee0ff':'#ffd04a';g.fillText(hold?'HOLD: THE SUN PULLS':'RELEASE: FLY STRAIGHT',28,185);
 // legend
 g.strokeStyle='#ffd04a';g.lineWidth=2;g.beginPath();g.arc(232,181,5,0,7);g.stroke();g.fillStyle='#ffd04a';g.font='bold 10px monospace';g.fillText('x3',241,185);
 g.fillStyle='#ff8a3a';g.beginPath();g.arc(272,181,5,0,7);g.fill();g.strokeStyle='#ff4a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(266,175);g.lineTo(278,187);g.moveTo(278,175);g.lineTo(266,187);g.stroke();
 g.fillStyle='#fff';g.font='8px monospace';g.fillText('25s',292,185);
 const bl=Math.floor(n/450)%2===0;g.font='bold 9px monospace';g.fillStyle=bl?'#fff':'#9999cc';const s='CLICK OR SPACE TO START';g.fillText(s,(OP.W-g.measureText(s).width)/2|0,197)}

function snd(f0,f1,d,type,v){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),gn=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f1,ac.currentTime+d);gn.gain.setValueAtTime(v,ac.currentTime);gn.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+d);o.connect(gn);gn.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function startRound(){rt=0;lay=makeLayout(round)||makeLayout(1);last=performance.now();window.__rs=Math.round(performance.now());x=OP.X0;y=OP.Y0;vx=OP.VX0;vy=OP.VY0;trail=[];got=lay.rings.map(()=>false);hold=false}
function newGame(){round=1;cleared=0;clock=25;over=false;msg='';startRound()}
window.__ev=[];function down(){window.__ev.push(['d',+rt.toFixed(3),Math.round(performance.now())]);if(intro){intro=false;newGame();return}if(over){newGame();return}hold=true}
function up(){window.__ev.push(['u',+rt.toFixed(3),Math.round(performance.now())]);hold=false}
c.addEventListener('mousedown',down);addEventListener('mouseup',up);
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)down()}if(e.key==='m')muted=!muted});
addEventListener('keyup',e=>{if(e.code==='Space')up()});

function endGame(m){over=true;msg=m;hold=false;snd(300,60,.5,'sawtooth',.1);if(cleared>best){best=cleared;try{localStorage.setItem('orbitBest',best)}catch(e){}}}
function loop(n){const dt=Math.min(.03,(n-last)/1000);last=n;
 if(!intro&&!over){clock-=dt;const k=Math.max(1,Math.round(dt*120));
  for(let i=0;i<k&&!over;i++){const d=1/120;rt+=d;if(script)hold=script.some(h=>rt>=h[0]&&rt<h[1]);
   if(hold){const dx=C[0]-x,dy=C[1]-y,r=Math.hypot(dx,dy),a=OP.G/(r*r+OP.SOFT*OP.SOFT);vx+=dx/r*a*d;vy+=dy/r*a*d}
   const px=x,py=y;x+=vx*d;y+=vy*d;
   if(x<0)x+=OP.W;if(x>OP.W)x-=OP.W;if(y<0)y+=OP.H;if(y>OP.H)y-=OP.H;
   if(Math.abs(x-px)>100||Math.abs(y-py)>100)trail.push(null);
   if(Math.hypot(x-C[0],y-C[1])<OP.CORE){endGame('SWALLOWED');break}
   lay.rings.forEach((r,j)=>{if(!got[j]&&Math.hypot(x-r[0],y-r[1])<lay.rr){got[j]=true;snd(600,1200,.1,'triangle',.12)}});
   if(got.every(Boolean)){cleared++;round++;clock+=6;snd(500,1400,.25,'square',.08);startRound();break}}
  if(clock<=0){clock=0;endGame('OUT OF TIME')}
  trail.push([x,y]);if(trail.length>110)trail.shift()}
 if(intro)stepDemo(dt);g.fillStyle='#10102a';g.fillRect(0,0,OP.W,OP.H);
 g.fillStyle='#262658';for(let i=0;i<40;i++)g.fillRect((i*97)%OP.W,(i*53)%OP.H,1,1);
 {
  lay.rings.forEach((r,j)=>{const col=got[j]?'#4ade80':'#ffd04a';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(r[0],r[1],lay.rr,0,7);g.stroke();g.fillStyle=col;g.globalAlpha=.35+.25*Math.sin(n/250+j);g.beginPath();g.arc(r[0],r[1],2,0,7);g.fill();g.globalAlpha=1});
  {const pu=Math.sin(n/300)*1.5;g.fillStyle='rgba(255,138,58,.18)';g.beginPath();g.arc(C[0],C[1],OP.CORE+9+pu,0,7);g.fill();g.fillStyle='rgba(255,138,58,.35)';g.beginPath();g.arc(C[0],C[1],OP.CORE+4+pu/2,0,7);g.fill();g.fillStyle='#ff8a3a';g.beginPath();g.arc(C[0],C[1],OP.CORE,0,7);g.fill();g.fillStyle='#ffd04a';g.beginPath();g.arc(C[0]-2,C[1]-2,4,0,7);g.fill();g.fillStyle='#ff4a2a';g.fillRect(C[0]+2,C[1]+2,3,3)}
  g.strokeStyle='#3a6a8a';g.lineWidth=1;g.beginPath();let pen=false;for(const p of trail){if(!p){pen=false;continue}pen?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);pen=true}g.stroke();
  if(hold&&!over){g.strokeStyle='#7ee0ff';g.setLineDash([2,3]);g.beginPath();g.moveTo(x,y);g.lineTo(C[0],C[1]);g.stroke();g.setLineDash([])}
  if(hold){g.fillStyle='rgba(126,224,255,.3)';g.beginPath();g.arc(x,y,7,0,7);g.fill()}g.fillStyle='#1d5a7a';g.fillRect(x-4|0,y-4|0,8,8);g.fillStyle=hold?'#fff':'#7ee0ff';g.fillRect(x-3|0,y-3|0,6,6);
 }
 if(!intro){g.fillStyle='rgba(10,10,30,.8)';g.fillRect(1,1,OP.W-2,16);g.fillStyle='#fff';g.font='10px monospace';
 g.fillText('ORBIT  ROUND '+round+'  CLEARED '+cleared+'  BEST '+best+'  TIME '+clock.toFixed(1)+(muted?'  MUTE':'  M=MUTE'),6,12)}
 if(intro)drawIntro(n);
 if(over){g.fillStyle='rgba(10,10,30,.85)';g.fillRect(70,78,180,44);g.fillStyle='#fff';g.fillText(msg+'  CLEARED '+cleared,92,95);g.fillText('CLICK / SPACE = AGAIN',94,113)}
 requestAnimationFrame(loop)}
window.__o=()=>({over,msg,round,cleared,clock,got,rings:lay&&lay.rings,rr:lay&&lay.rr,intro,x,y,best,plan:lay&&lay.plan});
window.__script=(p)=>{script=p};window.__force=(w)=>{if(w==='core'){x=C[0]+3;y=C[1]}else if(w==='time'){clock=.01}};// TEST HOOK
over=false;intro=true;resetDemo();requestAnimationFrame(loop);
})();

