# Independent exact replay: sharp height 23 in mass six, three active variables

Independent confirmation of Fermat's mass-six r=3 result. Normalize C>0. Every active variable has a degree≥2 mark, or a linear-only variable admits height≤S−1=5. The full marked genuine-cubic bank has 190,448 inputs, C=1/2/3 counts 176,752/13,192/504. Height one solves 184,224. The 6,224 residual input instances give 347 signed/permutation classes. The rational-root test independently leaves 5 classes at H=12 and H=14, 4 at H=15, 3 at H=16 and H=22, and exactly 1 at H=23. The only remaining orbit (12 signed inputs) is equivalent to 1+x²−x(y+z)²=0. Then x>0, write x=a/b reduced, and (y+z)²=(a²+b²)/(ab); numerator and denominator coprime, so each is square, a,b are squares, contradicting Fermat's classical fourth-power descent for nonzero positive a,b. All remaining 190,436 inputs solve. Together with [independent quadratic replay](https://github.com/eliottcassidy2000/each-problem/commit/b81a37ac0aee6be2a256a63faee685432173600f), this proves sharp 23 for all S=6,r=3, degree≤3.

Exact highest orbits in the monomial order [[0,0,0],[0,0,1],[0,0,2],[0,0,3],[0,1,0],[0,1,1],[0,1,2],[0,2,0],[0,2,1],[0,3,0],[1,0,0],[1,0,1],[1,0,2],[1,1,0],[1,1,1],[1,2,0],[2,0,0],[2,0,1],[2,1,0],[3,0,0]]:
- [1,-1,-1,0,0,0,0,0,-1,0,0,0,0,0,-1,0,0,-1,0,0], multiplicity 12, least height 16, witness [[7,3],[-11,12],[-16,3]]
- [1,0,0,0,0,0,-1,1,0,0,0,0,0,0,-2,0,0,0,-1,0], multiplicity 12, least height insoluble, witness null
- [1,0,0,0,0,0,-1,2,0,0,0,0,0,0,-1,0,0,0,1,0], multiplicity 12, least height 23, witness [[23,15],[-9,10],[-14,15]]
- [1,0,1,0,0,0,0,1,0,0,0,0,0,0,-2,0,1,0,0,0], multiplicity 2, least height 15, witness [[5,4],[-15,4],[-7,1]]
- [2,0,0,0,0,0,-1,1,0,0,0,0,0,0,-1,0,0,0,1,0], multiplicity 12, least height 23, witness [[23,15],[-10,9],[-14,15]]

## Exact enumeration and replay
For bounded height H, fix two coordinates and clear their denominators. Divide the polynomial in the third coordinate by its coefficient gcd. A nonzero reduced root a/b has a dividing constant, b dividing leading coefficient. Test all such values in the height box, with exact signed homogeneous evaluation. If all coordinates have height at most 23, original common-denominator evaluation is at most 6·23^9<2^53; gcd reduction only shrinks it. Therefore integer JS arithmetic is exact throughout.

```js
const mon=[];for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++)for(let k=0;k<=3-i-j;k++)mon.push([i,j,k]);
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], maps=perm.map(p=>mon.map(m=>mon.findIndex(v=>p.every((i,j)=>v[j]===m[i]))));
const signs=Array.from({length:8},(_,s)=>mon.map(m=>m.reduce((r,e,j)=>r*((s>>j&1)&&e%2?-1:1),1)));
function canon(a){let best=a.join(",");for(let map of maps)for(let s of signs){let q=map.map(i=>a[i]*s[i]).join(",");if(q<best)best=q}return best}
const grids=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)grids.push(mon.map(([i,j,k])=>x**i*y**j*z**k));
let total=0,solved=0,M=new Map(),counts={};function rec(a,S,mask,cubic){let k=a.length;if(k===mon.length){if(S||mask!==7||!cubic)return;total++;counts[a[0]]=(counts[a[0]]||0)+1;let sparse=a.map((v,i)=>[i,v]).filter(([i,v])=>v);if(grids.some(g=>sparse.reduce((s,[i,v])=>s+v*g[i],0)===0)){solved++;return}let c=canon(a);M.set(c,(M.get(c)||0)+1);return}if(S<3-((mask&1)>0)-((mask&2)>0)-((mask&4)>0))return;let d=mon[k].reduce((s,e)=>s+e,0);for(let v=k===0?1:-S;v<=S;v++){let bit=0;for(let j=0;j<3;j++)if(mon[k][j]>=2)bit|=1<<j;rec([...a,v],S-Math.abs(v),mask|(v?bit:0),cubic||!!(v&&d===3))}}rec([],6,0,false);
const cases=[...M].map(([a,count])=>({a:a.split(",").map(Number),count,h:null}));
if(total!==190448||solved!==184224||cases.length!==347)throw Error("bank");
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rats(H){let r=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)r.push([a,b]);return r}
function solve(c,H){let sparse=c.a.map((v,i)=>[mon[i],v]).filter(([m,v])=>v);let j=[0,1,2].sort((i,j)=>Math.max(...sparse.map(([m])=>m[i]))-Math.max(...sparse.map(([m])=>m[j])))[0],other=[0,1,2].filter(k=>k!==j);let R=rats(H);
for(let u of R)for(let v of R){let q=[0,0,0,0];for(let [m,a] of sparse)q[m[j]]+=a*u[0]**m[other[0]]*u[1]**(3-m[other[0]])*v[0]**m[other[1]]*v[1]**(3-m[other[1]]);
let w=null;if(!q[0])w=[0,1];else {let deg=q.findLastIndex(x=>x!==0);if(deg<1)continue;let g=q.reduce(gcd,0);q=q.map(x=>x/g);
if(deg===1){let z=-q[0],b=q[1],g=gcd(z,b);if(Math.max(Math.abs(z),Math.abs(b))/g<=H)w=[z*Math.sign(b)/g,Math.abs(b)/g]}
else {for(let b=1;b<=H&&!w;b++){if(q[deg]%b)continue;for(let a=1;a<=H&&!w;a++){if(q[0]%a||gcd(a,b)!==1)continue;for(let s of [-1,1])if(q.reduce((p,x,k)=>p+x*(s*a)**k*b**(deg-k),0)===0){w=[s*a,b];break}}}}}
if(w){let pt=[];pt[j]=w;pt[other[0]]=u;pt[other[1]]=v;return pt}}return null}
for(let H of [2,3,4,5,6,8,12,14,15,16,22,23]){for(let c of cases.filter(a=>!a.h)){let w=solve(c,H);if(w){c.h=H;c.w=w}}
let n=cases.filter(a=>!a.h).length;let exp={12:5,14:5,15:4,16:3,22:3,23:1}[H];if(exp!==undefined&&n!==exp)throw Error("height "+H);console.log(H,n)}
console.log(cases.filter(a=>!a.h||a.h>=15));
```
This is the full mass-six r=3 shell, not a general mass-six theorem. The bivariate positive bound still needs separate arithmetic.
