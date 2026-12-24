// Exact arithmetic for all listed bounded cores, smallest-denominator owner gauge.
function solve(E,q=7) {
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,divs=n=>Array.from({length:Math.floor(Math.sqrt(n))},(_,i)=>i+1).filter(d=>n%d===0).flatMap(d=>d*d===n?[d]:[d,n/d]).sort((a,b)=>a-b);
 const es=E.filter(e=>e),Ms=es.map(e=>q*e),L=Ms.reduce(lcm,q),C=Ms.flatMap((m,i)=>Ms.slice(i+1).map(n=>gcd(m,n))).reduce(lcm,1);
 const cuts=[...new Set(Ms.flatMap(m=>Array.from({length:m},(_,k)=>k*(L/m))))].sort((a,b)=>a-b);
 const label=z=>{let mask=0;for(const e of E)mask|=1<<Math.floor(((e*z%(2*L)+2*L)%(2*L))*q/(2*L));let miss=((1<<q)-1)^mask;return miss&&!(miss&(miss-1))?Math.log2(miss):-1};
 const F=(s,u)=>s<0?0:q*Math.max(0,Math.min(u-s*L/q,L/q))-u;
 const tabs=Ms.map(m=>Array(m).fill(0));for(let i=0;i<cuts.length;i++){let p=cuts[i],o=label(p+(i?cuts[i-1]:cuts.at(-1)-L)),n=label(p+(cuts[i+1]??L));if(o===n)continue;let d=L/gcd(p,L),j=Ms.findIndex(m=>m%d===0),m=Ms[j];for(let w=0;w<m;w++){let u=w*p%L;tabs[j][w]+=F(o,u)-F(n,u)}}
 const periods=tabs.map(t=>divs(t.length).find(d=>t.every((x,k)=>x===t[k%d]))),Cp=periods.flatMap((m,i)=>periods.slice(i+1).map(n=>gcd(m,n))).reduce(lcm,1);
 function extrema(D){let ors=tabs.map(t=>{let d=gcd(D,t.length),lo=Array(d).fill(Infinity),hi=Array(d).fill(-Infinity);for(let w=0;w<t.length;w++){let v=t[w],r=w%d;lo[r]=Math.min(lo[r],v);hi[r]=Math.max(hi[r],v)}return{d,lo,hi}});return Array.from({length:D},(_,r)=>[ors.reduce((v,t)=>v+t.lo[r%t.d],0),ors.reduce((v,t)=>v+t.hi[r%t.d],0)])}
 let truth=extrema(C),min=Math.min(...truth.map(x=>x[0])),max=Math.max(...truth.map(x=>x[1]));let strong=[],weakLo=[],weakHi=[],weakBoth=[];
 for(let D of divs(C)){let pred=extrema(D),tr=Array.from({length:D},()=>[Infinity,-Infinity]);for(let r=0;r<C;r++){let s=r%D;tr[s][0]=Math.min(tr[s][0],truth[r][0]);tr[s][1]=Math.max(tr[s][1],truth[r][1])}let ok=pred.every((v,r)=>v[0]===tr[r][0]&&v[1]===tr[r][1]);let lo=Math.min(...pred.map(x=>x[0]))===min,hi=Math.max(...pred.map(x=>x[1]))===max;if(ok)strong.push(D);if(lo)weakLo.push(D);if(hi)weakHi.push(D);if(lo&&hi)weakBoth.push(D)}
 return {E,L,C,Cp,periods,strong,weakLo,weakHi,weakBoth,min,max}
}
let cores=[];function go(j,a){if(a.length===8){cores.push(a);return}for(let i=j;i<=12-(7-a.length);i++)go(i+1,[...a,i])}go(1,[0]);let counts={n:0,period:0,strong:0,lo:0,hi:0,both:0};for(let E of cores){let v=solve(E);counts.n++;if(v.Cp<v.C)counts.period++;if(v.strong[0]<v.C)counts.strong++;if(v.weakLo[0]<v.C)counts.lo++;if(v.weakHi[0]<v.C)counts.hi++;if(v.weakBoth[0]<v.C)counts.both++}console.log(counts);if(JSON.stringify(counts)!==JSON.stringify({n:792,period:0,strong:0,lo:459,hi:445,both:236}))throw Error('census');
for(let E of [[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,7,8],[0,1,3,4,5,7,8,9],[0,2,3,5,7,11,13,17],[0,2,3,5,7,11,13,19],[0,5,7,11,13,17,19,23],[0,4,6,9,10,14,15,21]])console.log(solve(E));
