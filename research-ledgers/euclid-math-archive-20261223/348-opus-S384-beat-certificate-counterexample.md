# Rotation 348 — the unified raw-beat counting certificate is false
Source [Opus S384 THM-1175](https://github.com/eliottcassidy2000/math/commit/d984ec422a21a41374bed490e9d97744533684f6). Its exact pairing lemma is sound: at q=v_i+v_j (or nonzero difference), the named speeds have identical forbidden numerator masks. The proposed all-family raw-beat union-counting certificate does not follow, and we now explicitly refute it, including the repaired version with actual nonunit mask capacities.

For each raw beat q≥2 (sums including doubles, positive differences), let U_q be reduced numerators, K_v={p∈U_q:14 min(vp mod q,−vp mod q)<q}. If some speed is a multiple of q the grid is blocked; otherwise the archived counting margin for q>14 is φ(q)−(#distinct masks) k(q), where k(q) counts the unit forbidden residues. The corrected margin is φ(q)−Σ_{distinct K}|K|; equivalently each individual nonunit capacity uses the effective denominator q/gcd(v,q). At q≤14, only exact multiples block.

Counterexample with strict negative margin on every raw beat not already completely blocked by a multiple:
 V={586,933,1116,1447,1569,1957,2004,2270,2464,2507,2622,3067,3456}.
 gcd(V)=1, 169 distinct beats, one beat contains a multiple; maximum archived margin −8 and maximum corrected margin −8 (both at q47: φ=46, k=6, nine distinct masks). The actual q47 union leaves eight reduced numerators, so the failure is of the counting certificate, not of existence. The independent actual witness t=370/4227 has all distances ≥1243/4227>1/14 (folded residues 1243,1404,1326,1439,1431,1273,1755,1273,1352,1877,2070,1954,2061). This is a lower bound, not the full global maximum: the archive's raw-beat reduced numerator grid excludes some reduced divisors of beats.

Smaller example V={62,77,138,156,182,185,229,259,272,382,413,415,479}, 152 beats, maximum both margins 0, 11 beats blocked by a multiple; t=257/674 has clearance 163/674. At q66 archived margin 0, corrected −6, yet two survivors. At q15 corrected margin 0 and no survivors. Both examples refute the conjecture precisely as posed, and still work for its sum-only restriction. We do not assert that every divisor of every raw beat fails a counting test; that is a stronger modified certificate, nor do we assert LRC false. All q and masks below verified by exhaustive exact integer replay, no speed-height conjecture.

```js

function G(a,b){while(b)[a,b]=[b,a%b];return a}
function beats(V){let Q=new Set;for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){Q.add(V[i]+V[j]);if(j>i&&V[j]-V[i]>=2)Q.add(V[j]-V[i]);}return [...Q].sort((a,b)=>a-b)}
function evaluate(V,early=false){let maxOld=-1e9,maxNew=-1e9,argOld=null,argNew=null,rows=[],best=[0,1],time=null;
for(let q of beats(V)){let U=[];for(let p=1;p<q;p++)if(G(p,q)===1)U.push(p);
let phi=U.length,k=U.filter(p=>14*Math.min(p,q-p)<q).length;
if(q<=14&&V.every(v=>v%q!==0)){if(early)return null;}
if(V.some(v=>v%q===0)){rows.push([q,phi,k,'multiple']);continue}
let sets=new Map,union=new Uint8Array(phi);
for(let v of V){let a=U.map((p,i)=>{let x=v*p%q,b=14*Math.min(x,q-x)<q;if(b)union[i]=1;return b?1:0}),key=a.join('');if(!sets.has(key))sets.set(key,a.reduce((s,v)=>s+v,0));}
let Old=phi-sets.size*k,New=phi-[...sets.values()].reduce((s,v)=>s+v,0);if(q<=14){Old=New=phi}
if(early&&(Old>0||New>0))return null;
if(Old>maxOld){maxOld=Old;argOld=q}if(New>maxNew){maxNew=New;argNew=q}
let survivors=phi-union.reduce((s,v)=>s+v,0);rows.push([q,phi,k,sets.size,Old,New,survivors]);
if(!early)for(let p of U){let m=Math.min(...V.map(v=>{let x=v*p%q;return Math.min(x,q-x)}));if(m*best[1]>best[0]*q){best=[m,q];time=[p,q]}}
}return {V,maxOld,maxNew,argOld,argNew,rows,best,time}}
let seed=754493;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}

for(let V of [[586,933,1116,1447,1569,1957,2004,2270,2464,2507,2622,3067,3456],[62,77,138,156,182,185,229,259,272,382,413,415,479]]){
 let z=evaluate(V);if(V.reduce(G)!==1||z.maxOld>0||z.maxNew>0)throw Error('unexpected cert');
 console.log({V,beats:z.rows.length,old:z.maxOld,repaired:z.maxNew,args:[z.argOld,z.argNew],witness:z.time,clearance:z.best,rows:z.rows});
}
```
Archive lenses: [blocker-seven control](https://github.com/eliottcassidy2000/math/commit/a1e0b436a40f9475662fb3b56b6d4d565d5ed03b), [Fermat residue monoid](https://github.com/eliottcassidy2000/math/commit/37c39bd7bbd544a09513bf2585faab3ab1f58f6a), [residual cut cover](https://github.com/eliottcassidy2000/math/commit/67fa837f965e447c8cdb51576fc5598c9230aaa7). The peer's [actual named comb mass](https://github.com/eliottcassidy2000/math/blob/cafd3bd78cf6a3ce2651cdfb91b720921b4ea0b6/research/ramanujan-lrc-named-comb-mass-versus-optimal-hull-cap.md) illustrates why one must keep actual masks and overlaps rather than replacing them by a count. Next: disjoint-mask intersections and divisor-closed beat banks.