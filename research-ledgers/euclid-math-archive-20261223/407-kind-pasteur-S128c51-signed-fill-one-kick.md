# Rotation 407 corrected: S128c51, exact signed fill-one kick

Source [July17 cont.51, July18 commit](https://github.com/eliottcassidy2000/math/commit/7d72db3ccc6895e0de5a1ac6e183f7ef67a14dca) is the actual frozen final-index 4118. The previous cont.9 primitive-harmonic transfer at this slot was a useful supplementary source, not this manifest record. Read THM-995 (XI,XII): the weak target >1/14 is distinct from sharp covering-min >=14/183; sampled small cores alone do not certify the residual. Compare [boxeph THM-1003 fill-one perturbation](https://github.com/eliottcassidy2000/math/commit/9bdf30d74900846808e1e7976d6a98ee8ab21dd5). The following is an exact refinement of that base perturbation, not a closure of all covering bodies.

## Named signed load improves the global maximum load

Let V be a finite set of distinct positive integer speeds, v=max V, q>=3, with v divisible by q and no other speed divisible by q. Fix a unit a mod q and set h_a=max({w in V\{v}: aw=-1 mod q} ∪ {0}). On the **forward first-kick interval** t=a/q+x, 0<=x<=1/(qv), the best distance across all runners is exactly
```
M_a = v/[q(v+h_a)],
x*= 1/[q(v+h_a)].
```
Indeed v has distance vx within this interval. Every adverse tight-residue speed aw=-1 mod q has distance 1/q-wx; the limiting one is h_a. If h_a=0, vx<=1/q alone bounds the interval maximum. For every other residue the distance is at least 1/q throughout the interval: the favorable tight +1 runs from 1/q toward 2/q (and for q=3 its circle distance stays >=1/q), while residues 2..q-2 start at >=2/q and move at most 1/q. Thus the intersection of vx and 1/q-h_ax gives the optimum, including h_a=0. Reflected kicks are covered by varying a. Optimizing over units gives M_first=v/[q(v+h)], where h is the minimum, over unit residues r mod q, of the largest body speed with residue r (empty max zero). This is a sharp **first-kick** result, not the maximum over the whole circle.

For q<14 the weak target is certified strictly whenever h < (14-q)v/q. Equivalently a single unit residue is missing from the large-speed subbody w >= (14-q)v/q. For q=13 with exactly 12 other speeds, failure of this test forces *all 12 residues* to occur exactly once and all twelve speeds to be at least v/13. Thus any body containing a speed <v/13, or any repeated residue, is rigorously discharged. In particular any body containing 1 with unique fastest multiple v of 13 and v>13 has a strict witness. For the deep interval well {1,...,12,182}, h=1, v/[13(v+1)]=14/183 exactly. At q=14 a missing unit residue gives h=0; at first-kick endpoint all body speeds have distance strictly >1/14 because w<v and q>=4, so by continuity we can extend x slightly to reach strict >1/14 including v. The condition for q=14 is sufficient, not asserted necessary beyond this first kick. For q=13, v=13 and the full interval body, the first kick equals 1/14, a useful boundary control.

## Replay

```js
let seed=42;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
const gcd=(a,b)=>b?gcd(b,a%b):a;
let total=0,strict=0,ties=0;
for(let q=3;q<=14;q++)for(let k=1;k<=25;k++){
 let v=q*k,pool=Array.from({length:v-1},(_,i)=>i+1).filter(w=>w%q);
 for(let rep=0;rep<30;rep++){
  let s=pool.slice();for(let i=s.length-1;i>0;i--){let j=rng()%(i+1);[s[i],s[j]]=[s[j],s[i]]}
  s=s.slice(0,Math.min(12,s.length));
  let W=Array.from({length:q},(_,r)=>Math.max(0,...s.filter(w=>w%q===r)));
  for(let a=1;a<q;a++)if(gcd(a,q)===1){
   let r=1;while((a*r)%q!==q-1)r++;
   let w=W[r],D=q*(v+w),P=a*(v+w)+1;
   let mini=Math.min(...[v,...s].map(u=>{let x=(u*P)%D;return Math.min(x,D-x)}));
   if(mini!==v)throw Error("not exact");total++;
  }
  let m=Math.min(...W.filter((_,r)=>gcd(r,q)===1));
  if(14*v>q*(v+m))strict++;else if(14*v===q*(v+m))ties++;
 }
}
console.log(total,strict,ties); // 46500, 8106,735
```

Connections: the [named primitive wing atlas](https://github.com/eliottcassidy2000/each-problem/commit/72bbee95c57a7d2a5a834bf28b402f3f7fa16725) retained inverse identities; here residues select the worst *signed* owner. The [peer composite interval one-extra classification](https://github.com/eliottcassidy2000/each-problem/commit/db31c12322f41056a4b57a7d3dbcddf6cccc7de4) independently closes the remaining composite question in that restricted original interval model; it is separate from this non-interval kick lemma. The [ordered cost chamber](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48) is another example where keeping the actual small certificate rather than its total refines the obstruction. Next: handle the all-unit, all-large q=13 residual, especially when q=14 has multiple killers. No unrestricted LRC or covering-min conclusion.
