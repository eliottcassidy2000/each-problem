const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const D=14*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),T=2*D,all=8191;
let bp=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=1;j<7*d;j++)bp.add(j*D/(7*d));for(let p=1;p<=13;p++)for(let j=0;j<p;j++){bp.add((14*j+1)*D/(14*p));bp.add((14*j+13)*D/(14*p))}
let q=[...bp].sort((a,b)=>a-b),cells=[],safeMasks=new Set(),G=new Int32Array(8192);
for(let i=0;i<q.length-1;i++){let a=q[i],b=q[i+1],x=a+b,r=Array.from({length:15},(_,e)=>e*x%T),m=0;for(let p=1;p<=13;p++)if(14*Math.min(r[p],T-r[p])>=T)m|=1<<(p-1);let w=b-a;cells.push({w,m,r});safeMasks.add(m);G[m]+=w;}
for(let j=0;j<13;j++)for(let m=0;m<=all;m++)if(!(m>>j&1))G[m]+=G[m|(1<<j)];
let lists={},banks={};for(let k=8;k<=13;k++){let sz=13-k;let ps=Array.from({length:8192},(_,i)=>i).filter(p=>pop(p)===sz);banks[k]=ps;lists[k]=new Map([...safeMasks].map(m=>[m,ps.filter(p=>(m&p)===p)]));}
let extrema={},ap={},changed={},counts={},pairs=0,checks=0,match=0,fail=0;const Pfrom=p=>Array.from({length:13},(_,i)=>i+1).filter(i=>p>>(i-1)&1);
for(let m=0;m<1<<14;m++){let E=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>m>>(e-1)&1)],k=E.length;if(k<8||k>13||E.reduce(gcd)!==1)continue;let bad=new Int32Array(8192),masklist=[];for(let c of cells){let ph=E.map(e=>c.r[e]).sort((a,b)=>a-b),gap=T-ph.at(-1)+ph[0];for(let i=1;i<ph.length;i++)gap=Math.max(gap,ph[i]-ph[i-1]);if(7*gap<=T){if(!bad[c.m])masklist.push(c.m);bad[c.m]+=c.w;}checks++}
let loss=new Int32Array(8192);for(let M of masklist)for(let p of lists[k].get(M))loss[p]+=bad[M];let min=Infinity,pm=0,minRatio=[1,1],minRatioP=0,aps=E.every((e,i)=>e===i);for(let p of banks[k]){let n=G[p]-loss[p];if(n*252252<14249*D)fail++;if(n<min){min=n;pm=p}if(n*minRatio[1]<minRatio[0]*G[p]){minRatio=[n,G[p]];minRatioP=p}pairs++}
let v=extrema[k]??={n:Infinity,ratio:[1,1]};if(min<v.n){v.n=min;v.E=E;v.P=Pfrom(pm);v.pm=pm}if(minRatio[0]*v.ratio[1]<v.ratio[0]*minRatio[1]){v.ratio=minRatio;v.Eratio=E;v.Pratio=Pfrom(minRatioP)}if(aps)ap[k]={n:min,P:Pfrom(pm),pm};counts[k]=(counts[k]||0)+1;
if(ap[k]&&G[ap[k].pm]-loss[ap[k].pm]>min)changed[k]=(changed[k]||0)+1;
}
console.log({D,cells:cells.length,safeMasks:safeMasks.size,counts,pairs,checks,fail,changed,extrema:Object.fromEntries(Object.entries(extrema).map(([k,v])=>[k,{...v,n:frac(v.n,D),ratio:frac(...v.ratio)}])),ap:Object.fromEntries(Object.entries(ap).map(([k,v])=>[k,{...v,n:frac(v.n,D)}]))});
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const D=14*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),T=2*D,all=8191;
let bp=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=1;j<7*d;j++)bp.add(j*D/(7*d));for(let p=1;p<=13;p++)for(let j=0;j<p;j++){bp.add((14*j+1)*D/(14*p));bp.add((14*j+13)*D/(14*p))}
let q=[...bp].sort((a,b)=>a-b),cells=[],safeMasks=new Set(),G=new Int32Array(8192);
for(let i=0;i<q.length-1;i++){let a=q[i],b=q[i+1],x=a+b,r=Array.from({length:15},(_,e)=>e*x%T),m=0;for(let p=1;p<=13;p++)if(14*Math.min(r[p],T-r[p])>=T)m|=1<<(p-1);let w=b-a;cells.push({w,m,r});safeMasks.add(m);G[m]+=w;}
for(let j=0;j<13;j++)for(let m=0;m<=all;m++)if(!(m>>j&1))G[m]+=G[m|(1<<j)];
let lists={},banks={};for(let k=8;k<=13;k++){let sz=13-k;let ps=Array.from({length:8192},(_,i)=>i).filter(p=>pop(p)===sz);banks[k]=ps;lists[k]=new Map([...safeMasks].map(m=>[m,ps.filter(p=>(m&p)===p)]));}
const gg=(a,b)=>b?gg(b,a%b):a,gt=(a,b)=>a[0]*b[1]>b[0]*a[1];function measure(E,P){let bp=new Map();function add(a,b){let g=gcd(a,b);a/=g;b/=g;bp.set(a+"/"+b,[a,b])}add(0,1);add(1,1);
let dif=new Set(E.filter(x=>x));for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)dif.add(Math.abs(E[i]-E[j]));
for(let d of dif)if(d)for(let j=1;j<7*d;j++)add(j,7*d);
for(let p of P)for(let j=0;j<p;j++){add(14*j+1,14*p);add(14*j+13,14*p)}
let q=[...bp.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),D=1n;
for(let [a,b]of q){let B=BigInt(b);D=D/gg(D,B)*B}let mass=[0n,0n,0n],runs=[0,0,0],start=[null,null,null];
function chk(a,b){let n=a[0]*b[1]+b[0]*a[1],d=2*a[1]*b[1];if(P.some(p=>{let r=(p*n)%d;return 14*Math.min(r,d-r)<d}))return [false,false,false];let ph=E.map(e=>e*n%d).sort((r,s)=>r-s),gap=d-ph.at(-1)+ph[0];for(let j=1;j<ph.length;j++)gap=Math.max(gap,ph[j]-ph[j-1]);return[true,7*gap>d,7*gap>2*d]}
for(let i=0;i<q.length;i++){let s=i===q.length-1?[false,false,false]:chk(q[i],q[i+1]);for(let j=0;j<3;j++){if(s[j]&&start[j]===null){start[j]=q[i];runs[j]++}if(!s[j]&&start[j]!==null){mass[j]+=BigInt(q[i][0])*(D/BigInt(q[i][1]))-BigInt(start[j][0])*(D/BigInt(start[j][1]));start[j]=null}}}
return{p:mass.map(n=>[n,D]),runs,intervals:q.length-1}}
function witness(E,P){let p=P.reduce((m,x)=>m|(1<<(x-1)),0),n=0;for(let c of cells){if((c.m&p)!==p)continue;let ph=E.map(e=>c.r[e]).sort((a,b)=>a-b),g=T-ph.at(-1)+ph[0];for(let j=1;j<ph.length;j++)g=Math.max(g,ph[j]-ph[j-1]);if(7*g>T)n+=c.w}return n}
let seed=1729,checks=0;function rng(){return seed=(Math.imul(seed,1664525)+1013904223)>>>0}
let apP={8:[1,4,5,9,11],9:[1,10,11,12],10:[1,11,12],11:[1,12],12:[1],13:[]};let witnesses={};for(let k=8;k<=13;k++){let E=Array.from({length:k},(_,i)=>i);for(let j=0;j<15;j++){if(j>0)E=[0,...Array.from({length:14},(_,i)=>[rng(),i+1]).sort((a,b)=>a[0]-b[0]).slice(0,k-1).map(a=>a[1]).sort((a,b)=>a-b)];let p=j?banks[k][rng()%banks[k].length]:apP[k].reduce((m,x)=>m|1<<(x-1),0),P=Array.from({length:13},(_,i)=>i+1).filter(i=>p>>(i-1)&1),v=measure(E,P).p[1],n=witness(E,P);if(v[0]*BigInt(D)!==BigInt(n)*v[1])throw Error(["direct",E,P]);checks++}
if(k<13){let E=[0,...Array.from({length:k-2},(_,i)=>i+1),k];let c=apP[k].reduce((m,x)=>m|1<<(x-1),0);let best=Infinity,bp=0;for(let p of banks[k]){let P=Array.from({length:13},(_,i)=>i+1).filter(i=>p>>(i-1)&1),n=witness(E,P);if(n<best){best=n;bp=p}}witnesses[k]={E,P:apP[k],fixed:frac(witness(E,apP[k]),D),worstP:Array.from({length:13},(_,i)=>i+1).filter(i=>bp>>(i-1)&1),worst:frac(best,D)};}}
console.log({checks,witnesses});
}
