const gcd=(a,b)=>b?gcd(b,a%b):a,gg=(a,b)=>b?gg(b,a%b):a,frac=(a,b)=>{let g=gg(a,b);return a/g+"/"+b/g},gt=(a,b)=>a[0]*b[1]>b[0]*a[1];function measure(E,P){let bp=new Map();function add(a,b){let g=gcd(a,b);a/=g;b/=g;bp.set(a+"/"+b,[a,b])}add(0,1);add(1,1);
let dif=new Set(E.filter(x=>x));for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)dif.add(Math.abs(E[i]-E[j]));
for(let d of dif)if(d)for(let j=1;j<7*d;j++)add(j,7*d);
for(let p of P)for(let j=0;j<p;j++){add(14*j+1,14*p);add(14*j+13,14*p)}
let q=[...bp.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),D=1n;
for(let [a,b]of q){let B=BigInt(b);D=D/gg(D,B)*B}let mass=[0n,0n,0n],runs=[0,0,0],start=[null,null,null];
function chk(a,b){let n=a[0]*b[1]+b[0]*a[1],d=2*a[1]*b[1];if(P.some(p=>{let r=(p*n)%d;return 14*Math.min(r,d-r)<d}))return [false,false,false];let ph=E.map(e=>e*n%d).sort((r,s)=>r-s),gap=d-ph.at(-1)+ph[0];for(let j=1;j<ph.length;j++)gap=Math.max(gap,ph[j]-ph[j-1]);return[true,7*gap>d,7*gap>2*d]}
for(let i=0;i<q.length;i++){let s=i===q.length-1?[false,false,false]:chk(q[i],q[i+1]);for(let j=0;j<3;j++){if(s[j]&&start[j]===null){start[j]=q[i];runs[j]++}if(!s[j]&&start[j]!==null){mass[j]+=BigInt(q[i][0])*(D/BigInt(q[i][1]))-BigInt(start[j][0])*(D/BigInt(start[j][1]));start[j]=null}}}
return{p:mass.map(n=>[n,D]),runs,intervals:q.length-1}}
const Pbank={9:[1,2,3,12],10:[1,2,3],11:[1,6],12:[1]},summary={},mins={},rows=[];let comparisons=0;
function isGW(E){if(E.reduce(gcd)!==1)return false;return E.every((_,i)=>{let a=E.filter((_,j)=>i!==j);return (a.at(-1)-a[0])/a.reduce(gcd)>14})}
for(let k=9;k<=12;k++){let n=k-2,bases=[["consec",Array.from({length:n},(_,i)=>i)],["top", [0,...Array.from({length:n-1},(_,i)=>16-n+i)]]];if(2*(n-1)<=14)bases.push(["even",Array.from({length:n},(_,i)=>2*i)]);let counts=summary[k]={n:0,gw:0,zeroR:0,zeroW:0,decreasedR:0,decreasedW:0,zeroRgw:0};
for(let [name,B] of bases)for(let g=1;g<=4;g++)for(let f of [15,20,30,50,200]){let E=[...B,f,f+g],P=Pbank[k],u=measure(E.slice(1),P),v=measure(E,P),gw=isGW(E);counts.n++;counts.gw+=gw;counts.zeroR+=v.p[2][0]===0n;counts.zeroW+=v.p[1][0]===0n;counts.zeroRgw+=gw&&v.p[2][0]===0n;counts.decreasedR+=gt(u.p[2],v.p[2]);counts.decreasedW+=gt(u.p[1],v.p[1]);for(let j=0;j<3;j++){if(gt(v.p[j],u.p[j]))throw Error("monotonicity");comparisons++}
for(let [typ,a]of [["source",u],["correct",v]])for(let j=1;j<=2;j++){let key=[k,typ,j].join("/");if(!mins[key]||gt(mins[key].v,a.p[j]))mins[key]={v:a.p[j],E,P,gw,name};}
rows.push({k,E,P,gw,sourceR:frac(...u.p[2]),correctR:frac(...v.p[2]),correctW:frac(...v.p[1])});}}
console.log({summary,comparisons,mins:Object.fromEntries(Object.entries(mins).map(([k,s])=>[k,{...s,v:frac(...s.v)}]))});console.log({zeros:rows.filter(r=>r.correctR==="0/1").slice(0,15)});

{
const pb={9:[1,2,3,12],10:[1,2,3],11:[1,6],12:[1]};function isGW(E){if(E.reduce(gcd)!==1)return false;return E.every((_,i)=>{let a=E.filter((_,j)=>i!==j);return (a.at(-1)-a[0])/a.reduce(gcd)>14})}
let mins={},checks=0,seed=42,zeros=[];
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let k=9;k<=12;k++){let P=pb[k];for(let i=0;i<600;i++){let B=[0,...Array.from({length:14},(_,j)=>[rng(),j+1]).sort((a,b)=>a[0]-b[0]).slice(0,k-3).map(a=>a[1]).sort((a,b)=>a-b)],f=15+rng()%11,g=1+rng()%4,E=[...B,f,f+g];if(!isGW(E))continue;let v=measure(E,P).p[2];checks++;if(!mins[k]||gt(mins[k].v,v))mins[k]={v,E,P};if(!v[0]){zeros.push({k,E,P});break}}}
console.log({checks,mins:Object.fromEntries(Object.entries(mins).map(([k,s])=>[k,{...s,v:frac(...s.v)}])),zeros})
}

// Independent collision-only certificate and physical covering check.
{
let E=[0,3,4,6,7,8,10,12,13,19,22],P=[1,6],m=measure(E,P);if(frac(...m.p[0])!=="31/42"||frac(...m.p[1])!=="31/42"||m.p[2][0]!==0n)throw Error("measure");
let bp=new Map();function add(a,b){let g=gcd(a,b);a/=g;b/=g;bp.set(a+"/"+b,[a,b])}add(0,1);add(1,1);for(let x of E)for(let y of E)if(x>y)for(let j=1;j<x-y;j++)add(j,x-y);
for(let p of P)for(let j=0;j<p;j++){add(14*j+1,14*p);add(14*j+13,14*p)}
let q=[...bp.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let blocks=[],block=null;function gap(t){let [n,d]=t,ph=E.map(x=>x*n%d).sort((a,b)=>a-b),g=d-ph.at(-1)+ph[0];for(let j=1;j<ph.length;j++)g=Math.max(g,ph[j]-ph[j-1]);return[BigInt(g),BigInt(d)]}
for(let i=0;i<q.length-1;i++){let a=q[i],b=q[i+1],n=a[0]*b[1]+b[0]*a[1],d=2*a[1]*b[1],ok=P.every(p=>{let x=p*n%d;return 14*Math.min(x,d-x)>=d});if(ok){if(!block){block={lo:a,hi:b,max:[0n,1n],t:a};blocks.push(block)}block.hi=b;for(let t of [a,b]){let v=gap(t);if(gt(v,block.max)){block.max=v;block.t=t}}}else block=null}
for(let b of blocks)if(frac(...b.max)!=="2/7")throw Error("collision bound");
console.log({collisionCells:q.length-1,blocks:blocks.map(b=>({lo:b.lo.join("/"),hi:b.hi.join("/"),max:frac(...b.max),t:b.t.join("/")}))});
let S=[...P,...E.map(x=>x+14)];if(!isGW(E)||!Array.from({length:13},(_,j)=>j+2).every(q=>S.some(s=>s%q===0))||Math.min(...S.map(x=>Math.min(5*x%16,16-5*x%16)))!==2)throw Error("physical");
}
