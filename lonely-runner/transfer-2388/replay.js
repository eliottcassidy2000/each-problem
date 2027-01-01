let globalSeeds,globalMax;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
function P(j,r,t,v){let y=t*v%D,W=D/7,a=(j*r%7)*W,b=a+r*W;let len=Math.max(0,Math.min(y,Math.min(D,b))-a)+(b>D?Math.min(y,b-D):0);return 7*len-r*y}
function F(ports,r,v){let val=0;for(let [j,a,b] of ports)val+=P(j,r,b,v)-P(j,r,a,v);return val}
const rat=(n,d)=>{let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return [n/a,d/a]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
let stats=Array.from({length:14},()=>({bases:0,maxH:0,maxV:0,checks:0,hChecks:0,reads:0,best:null,bestH:0,bestV:0,E:null,plateau:null,plateauE:null})),bases=[];
for(let B=0;B<1<<14;B++){let k=pc(B)+2;if(k<8||k>13)continue;let s=stats[k],E=[0,...positive.filter(e=>B&(1<<(e-1)))],{out,m0,m1}=runs(B),ph=BigInt(7*m0+m1),pd=BigInt(7*D),J=out.length,phi=rat(ph,pd),cap=caps[k].map(BigInt);
 let margin=rat(cap[0]*pd-ph*cap[1],cap[1]*pd);if(margin[0]<=0n)throw Error("nonpositive plateau");s.bases++;if(!s.plateau||cmp(phi,s.plateau)>0){s.plateau=phi;s.plateauE=E}
 bases.push({k,E,B,out,ph,pd,J,phi});
 let h0=1;while(14n*49n*BigInt(h0)**2n*margin[0]<=12n*BigInt(J)*margin[1])h0++;
 s.maxH=Math.max(s.maxH,h0);
 for(let h=2;h<h0;h++){let r=h%7;if(!r)continue;let cut=Number(BigInt(J*r*(7-r))*margin[1]/(49n*BigInt(h)*margin[0]))+1;s.maxV=Math.max(s.maxV,cut);s.hChecks++;
 for(let v=14*h+1;v<cut;v++)if(gcd(h,v)===1){let f=F(out,r,v),N=ph*BigInt(h*v)+BigInt(f),Q=pd*BigInt(h*v),z=rat(N,Q);if(cmp(z,cap)>=0)throw Error("cap failure"+JSON.stringify({E,h,v}));s.checks++;s.reads+=J;if(!s.best||cmp(z,s.best)>0){s.best=z;s.bestH=h;s.bestV=v;s.E=E}}}
}
let report=stats.slice(8).map((s,k)=>({...s,k:k+8,best:s.best?s.best.join("/"):null,plateau:s.plateau.join("/")}));console.log(JSON.stringify(report));const allBases=bases.map(x=>({...x,ph:x.ph.toString(),pd:x.pd.toString(),phi:x.phi.map(String)}));if(report.reduce((s,x)=>s+x.checks,0)!==45)throw Error("cap count");
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
function P(j,r,t,v){let y=t*v%D,W=D/7,a=(j*r%7)*W,b=a+r*W;let len=Math.max(0,Math.min(y,Math.min(D,b))-a)+(b>D?Math.min(y,b-D):0);return 7*len-r*y}
function F(ports,r,v){let val=0;for(let [j,a,b] of ports)val+=P(j,r,b,v)-P(j,r,a,v);return val}
const rat=(n,d)=>{let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return [n/a,d/a]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
let all=allBases,outSeeds=[];
for(let k=8;k<=13;k++){let rows=all.filter(x=>x.k===k);let best=rows.reduce((b,x)=>cmp(x.phi.map(BigInt),b.phi.map(BigInt))>0?x:b,rows[0]);let phi=best.phi.map(BigInt),winner={v:phi,h:7,w:99,E:best.E};
 for(let h=2;h<=8;h++)for(let v=14*h+1;v<=14*h+140;v++)if(gcd(h,v)===1){let f=F(best.out,h%7,v),q=rat(BigInt(best.ph)*BigInt(h*v)+BigInt(f),BigInt(best.pd)*BigInt(h*v));if(cmp(q,winner.v)>0)winner={v:q,h,w:v,E:best.E}}
 outSeeds.push({k,phi:phi.join("/"),best:winner.v.join("/"),h:winner.h,v:winner.w,E:winner.E,positive:cmp(winner.v,phi)>0});
}globalSeeds=outSeeds;console.log(JSON.stringify(outSeeds));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
function P(j,r,t,v){let y=t*v%D,W=D/7,a=(j*r%7)*W,b=a+r*W;let len=Math.max(0,Math.min(y,Math.min(D,b))-a)+(b>D?Math.min(y,b-D):0);return 7*len-r*y}
function F(ports,r,v){let val=0;for(let [j,a,b] of ports)val+=P(j,r,b,v)-P(j,r,a,v);return val}
const rat=(n,d)=>{let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return [n/a,d/a]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
let all=allBases,seeds=globalSeeds,stats=[];
for(let k=8;k<=13;k++){
 let rows=all.filter(x=>x.k===k).sort((a,b)=>cmp(b.phi.map(BigInt),a.phi.map(BigInt))),seed=seeds[k-8],winner={v:seed.best.split("/").map(BigInt),h:seed.h,w:seed.v,E:seed.E},ties=[],s={k,bases:rows.length,checks:0,hChecks:0,reads:0,maxH:0,maxV:0};
 for(let {E,out,ph,pd,J,phi}of rows){ph=BigInt(ph);pd=BigInt(pd);phi=phi.map(BigInt);let margin=rat(winner.v[0]*pd-ph*winner.v[1],winner.v[1]*pd);if(margin[0]<=0n)throw Error("no strict plateau gap");
 let h0=2;while(14n*49n*BigInt(h0)**2n*margin[0]<=12n*BigInt(J)*margin[1])h0++;s.maxH=Math.max(s.maxH,h0);
 for(let h=2;h<h0;h++){let r=h%7;if(!r)continue;let cut=Number(BigInt(J*r*(7-r))*margin[1]/(49n*BigInt(h)*margin[0]))+1;s.maxV=Math.max(s.maxV,cut);s.hChecks++;
 // Include possible equality at exact bound: floor +1 is correct.
 for(let v=14*h+1;v<cut;v++)if(gcd(h,v)===1){let f=F(out,r,v),q=rat(ph*BigInt(h*v)+BigInt(f),pd*BigInt(h*v));let c=cmp(q,winner.v);if(c>0){winner={v:q,h,w:v,E};ties=[{E,h,v}]}else if(c===0){ties.push({E,h,v})}s.checks++;s.reads+=J;}
 }}
 s.best=winner.v.join("/");s.E=winner.E;s.h=winner.h;s.v=winner.w;s.ties=ties;stats.push(s)
}globalMax=stats;if(stats.reduce((s,x)=>s+x.checks,0)!==29141||stats.some(x=>x.ties.length!==1))throw Error("max count");console.log(JSON.stringify(stats));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
function P(j,r,t,v){let y=t*v%D,W=D/7,a=(j*r%7)*W,b=a+r*W;let len=Math.max(0,Math.min(y,Math.min(D,b))-a)+(b>D?Math.min(y,b-D):0);return 7*len-r*y}
function F(ports,r,v){let val=0;for(let [j,a,b] of ports)val+=P(j,r,b,v)-P(j,r,a,v);return val}
const rat=(n,d)=>{let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return [n/a,d/a]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function direct(E){let dot=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e);dot.set(j/g+"/"+7*e/g,[j/g,7*e/g])}let bp=[...dot.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),den=bp.reduce((L,[a,b])=>{let A=L,B=BigInt(b);while(B){let r=A%B;A=B;B=r}return L/A*BigInt(b)},1n),sum=0n;for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,d]=bp[i+1],x=a*d+b*c,y=2*b*d,mask=0;for(let v of E)mask|=1<<Math.floor(7*(v*x%y)/y);if(mask===127)sum+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}return rat(sum,den)}
let count=0;for(let row of globalMax){let val=direct([...row.E.map(e=>e*row.h),row.v]);if(val.join("/")!==row.best)throw Error("max direct mismatch");count++}
let seed=20270101;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let all=allBases;for(let i=0;i<90;i++){let row=all[rand(all.length)],h=2+rand(9),v=14*h+1+rand(100);while(gcd(h,v)!==1)v++;let f=F(row.out,h%7,v),q=rat(BigInt(row.ph)*BigInt(h*v)+BigInt(f),BigInt(row.pd)*BigInt(h*v)),d=direct(row.E.map(e=>e*h).concat([v]));if(cmp(q,d)!==0)throw Error("sample mismatch");count++}if(count!==96)throw Error("direct count");console.log(JSON.stringify({count}));
}
