// ORBIT v2 sim: wrap edges, solver-generated rings. Pure and deterministic given plan+rings.
const OP={W:320,H:200,G:250000,CORE:10,SOFT:20,DT:1/120,TMAX:10,C:[160,100],X0:90,Y0:100,VX0:0,VY0:-57};
function ringR(round){return Math.max(6,12-round)}
function flight(plan,rings,rr,rec){
  let x=OP.X0,y=OP.Y0,vx=OP.VX0,vy=OP.VY0,t=0,pres=0,prev=false,got=new Set(),end='time',pts=[];
  for(;t<OP.TMAX;t+=OP.DT){
    const h=plan.some(p=>t>=p[0]&&t<p[1]);if(h&&!prev)pres++;prev=h;
    if(h){const dx=OP.C[0]-x,dy=OP.C[1]-y,r=Math.hypot(dx,dy),a=OP.G/(r*r+OP.SOFT*OP.SOFT);vx+=dx/r*a*OP.DT;vy+=dy/r*a*OP.DT}
    x+=vx*OP.DT;y+=vy*OP.DT;
    if(x<0)x+=OP.W;if(x>OP.W)x-=OP.W;if(y<0)y+=OP.H;if(y>OP.H)y-=OP.H;
    if(Math.hypot(x-OP.C[0],y-OP.C[1])<OP.CORE){end='core';break}
    if(rec&&Math.round(t*120)%12===0)pts.push([t,x,y]);
    if(rings)rings.forEach((r,i)=>{if(!got.has(i)&&Math.hypot(x-r[0],y-r[1])<rr)got.add(i)});
    if(rings&&got.size===rings.length){end='won';break}
  }
  return{got:got.size,end,pres,pts,t};
}
function rnd(a,b){return a+Math.random()*(b-a)}
function randPlan(){const t1=rnd(0,2),d1=rnd(.2,2),pl=[[t1,t1+d1]];if(Math.random()<.6){const g=rnd(.2,1.5),d2=rnd(.2,1.4);pl.push([t1+d1+g,t1+d1+g+d2])}return pl}
// Make a layout for the round: rings on a surviving random plan's path; accept if >=2 press-classes of a pool solve it.
function makeLayout(round,tries=120,pool=500){
  const rr=ringR(round);
  const plans=[];for(let i=0;i<pool;i++)plans.push(randPlan());
  for(let k=0;k<tries;k++){
    const pl=randPlan();const f=flight(pl,null,rr,true);if(f.end==='core'||f.pts.length<60)continue;
    const inside=f.pts.map((p,i)=>[i,p[1],p[2]]).filter(p=>p[2]>=26+rr&&p[2]<=OP.H-rr-4&&p[1]>=rr+4&&p[1]<=OP.W-rr-4&&Math.hypot(p[1]-OP.C[0],p[2]-OP.C[1])>=OP.CORE+rr+6);
    if(inside.length<12)continue;
    const pick=[];let ok=true;
    for(let n=0;n<3&&ok;n++){let found=null;for(let z=0;z<30&&!found;z++){const c=inside[Math.floor(Math.random()*inside.length)];if(pick.every((q,m)=>Math.hypot(q[0]-c[1],q[1]-c[2])>=35&&Math.abs(q[2]-c[0])>=10))found=c}
      if(!found)ok=false;else pick.push([found[1],found[2],found[0]])}
    if(ok)for(let i=0;i<3;i++)pick[i]=[pick[i][0],pick[i][1]];
    if(!ok)continue;
    if(flight(pl,pick,rr).end!=='won')continue;
    let rob=0;for(const j of [-.08,-.04,.04,.08]){const q=pl.map(h=>[h[0]+j,h[1]+j]);if(q[0][0]>=0&&flight(q,pick,rr).end==='won')rob++}
    if(rob<4)continue;
    const cls=new Set();for(const q of plans){const r=flight(q,pick,rr);if(r.end==='won')cls.add(r.pres)}
    if(cls.size>=2)return{rings:pick,rr,classes:cls.size,tries:k+1,plan:pl};
  }
  return null;
}
if(typeof module!=='undefined')module.exports={OP,flight,makeLayout,ringR};if(typeof window!=='undefined')window.O2={OP,flight,makeLayout,ringR};
