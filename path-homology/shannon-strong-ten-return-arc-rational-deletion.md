# Strong ten-vertex return-arc counterexample: exact rational deletion maps

Direct follow-up to Eliott's December 24 question in the research thread and [Transfer 155–157](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6).

Take two cyclic regular 5-tournaments, on 0..4 and 5..9, with within-shore arc i→j iff (j−i) mod 5 belongs to {1,2}. All cross arcs point left to right except 5→0. Both shores are strong, and the exceptional arc returns, so the tournament is strong. All 25 possible single return choices are isomorphic by independent rotations.

**Exact rational result:** dim H3 = 1 and every deletion has dim H3 = 1, with every inclusion-induced map of rank 1. The same holds by independent binary elimination over F2. This is a counterexample to the rational strongly-connected good-vertex rule, not merely a match of Betti numbers. Integral torsion and Smith forms are not asserted here.

For regular directed path homology, let D_k be the entire regular boundary from allowed k-paths to regular (k−1)-paths (including forbidden paths); F_k its projection onto forbidden rows. Delete a vertex by restricting all paths to the remaining vertices. Then Ω_k=ker F_k, Z_k=ker D_k, and rank B_k=rank D_{k+1}−rank F_{k+1}. Thus β3=#allowed 3-paths−rank D3−rank D4+rank F4. In the full graph #allowed 3-paths=448, rank D3=299, rank D4=1112, rank F4=964. For inclusion, embed deletion cycle vectors as full regular 3-path columns. Their rank increment against all columns D4 is exactly the increment against B3: their forbidden coordinates vanish, and im D4∩allowed rows = B3. This equality eliminates the need to choose a basis of Ω4 explicitly.

Exact Q calculation: {"rankD4":1112,"rankForbidden":964,"rankD3":299,"beta":1,"results":[[0,1,1],[1,1,1],[2,1,1],[3,1,1],[4,1,1],[5,1,1],[6,1,1],[7,1,1],[8,1,1],[9,1,1]]}. Each row is (deleted label, Betti, inclusion rank). Binary independent replay: [[0,71,1],[1,78,1],[2,78,1],[3,77,1],[4,83,1],[5,71,1],[6,83,1],[7,77,1],[8,78,1],[9,78,1]], rows (label, cycle dimension, inclusion rank).
 
The following JS runs exact rational elimination via integer cross-multiplication and gcd reduction; no numerical tolerance.

```javascript
function pathset(v,arc,k){let P=v.map(x=>[x]);for(let i=1;i<=k;i++){let q=[];for(let p of P)for(let w of v)if(arc(p.at(-1),w))q.push([...p,w]);P=q}return P}
const arc=(i,j)=>i!==j&&(Math.floor(i/5)===Math.floor(j/5)?[1,2].includes((j-i+5)%5):(i===5&&j===0||i===0&&j===5)?i===5:i<j);
function put(m,k,v){let a=(m.get(k)||0n)+v;if(a)m.set(k,a);else m.delete(k)}
function bd(p){let m=new Map;for(let i=0;i<p.length;i++){let q=p.filter((_,j)=>i!==j);if(q.some((x,j)=>j>0&&x===q[j-1]))continue;put(m,q.join(","),i%2?-1n:1n)}return m}
function ids(m,ind){let o=new Map;for(let [k,x] of m){if(!ind.has(k))ind.set(k,ind.size);o.set(ind.get(k),x)}return o}
function gcd(a,b){if(a<0)a=-a;if(b<0)b=-b;while(b){let t=a%b;a=b;b=t}return a}
function scaleadd(a,b,s,t){let c=new Map;for(let [k,x] of a)if(x*s)c.set(k,x*s);for(let [k,x] of b)put(c,k,x*t);return c}
function ins(B,a,x=new Map){while(a.size){let pivot=Math.min(...a.keys());if(!B.has(pivot)){B.set(pivot,[a,x]);return null}let [b,y]=B.get(pivot),u=a.get(pivot),w=b.get(pivot),g=gcd(u,w);a=scaleadd(a,b,w/g,-u/g);x=scaleadd(x,y,w/g,-u/g);let d=0n;for(let z of a.values())d=gcd(d,z);for(let z of x.values())d=gcd(d,z);if(d>1n){for(let [k,z] of a)a.set(k,z/d);for(let [k,z] of x)x.set(k,z/d)}}return x}
let v=[...Array(10).keys()],p3=pathset(v,arc,3),p4=pathset(v,arc,4),row=new Map;
let D=new Map,F=new Map,D3=new Map,r3=new Map,allowed=new Set(p3.map(p=>p.join(",")));
for(let p of p4){let b=bd(p);ins(D,ids(b,row));ins(F,ids(new Map([...b].filter(([k])=>!allowed.has(k))),row))}
for(let p of p3)ins(D3,ids(bd(p),r3));
let results=[];
for(let del of v){let Q=new Map,rr=new Map,BB=new Map(D),Bdel=new Map,Fdel=new Map,rd=new Map,sub3=p3.filter(p=>!p.includes(del)),sub4=p4.filter(p=>!p.includes(del)),ok=new Set(sub3.map(p=>p.join(",")));for(let p of sub4){let b=bd(p);ins(Bdel,ids(b,rd));ins(Fdel,ids(new Map([...b].filter(([k])=>!ok.has(k))),rd))}for(let p of sub3){let key=p.join(",");if(!row.has(key))row.set(key,row.size);let z=ins(Q,ids(bd(p),rr),new Map([[row.get(key),1n]]));if(z!==null)ins(BB,z)}results.push([del,sub3.length-Q.size-Bdel.size+Fdel.size,BB.size-D.size])}
console.log({rankD4:D.size,rankForbidden:F.size,rankD3:D3.size,beta:p3.length-D3.size-D.size+F.size,results});
```

Three retrieved archival lenses: [March 8 S49 relative deletion](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294) (the old beta1 deletion hypothesis is not the same as the H3 statement); [July 9 Klein S197](https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447) (structured grid collapses vs dissociated branch motivates keeping the exceptional seam); [July 14 S284](https://github.com/eliottcassidy2000/math/commit/b3b8ed235fa44ca4561cca944bb966048030f5d8) (literal per-crossing boundary budget and decisive rank specification). Here the seam enlarges the allowed path bank but does not kill the deletion-stable class.