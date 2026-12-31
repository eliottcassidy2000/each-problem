# S59: all-height AP6 core gap and two-outsider dilation closure
Source [mac-mini S59](https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9): the archived theorem treats a scaled AP11 with one extra runner. Here the unscaled core shrinks to AP6; the arbitrary common-dilation theorem shrinks to AP10, with general additional free-rider cases.

Let M(V)=max_t min_{v in V} ||vt||, and h=2/25. All extras can be arbitrary positive integers, including duplicates.

## Theorem 1 (unscaled)
Every 12-speed bank containing 1,...,6 has M>h except AP12, with M=1/13, and {1,...,11,24}, with M=h. Consequently any bank containing 1,...,m for m≥6 is covered by the same classification. This is exact all-height, with no mod-13 profile, maximum-height, or pair-ratio assumption.

Proof: let U be the open set of strict-safe times in (0,1/2), a finite union of rational open cells. Symmetry and continuity make this half-domain sufficient, including possible strict witnesses at either endpoint. Fix any interval J. For a speed v, its closed bad teeth have period 1/v and duty p=2h. The primitive of 1_bad-p has oscillation exactly p(1-p)/v (on each bad tooth it grows through p(1-p)/v and then decreases to its starting value). Thus if r remaining speeds, each >=s, cover U,
  |U∩J| - rp|J| <= r p(1-p)/s.
For r<=6, rp<1. The maximum positive LHS occurs at an interval spanning complete consecutive safe cells: each cell adds (1-rp)*length while each intercell gap subtracts rp*gap. Kadane's maximum-subarray recurrence computes this exactly. If maximum W, necessary s<=floor(rp(1-p)/W). When r=1 tighten to floor(2h/L), with L the longest live cell, because one closed bad tooth must span it. At every node choose the least pending speed in that finite range, clip U against its strict-good teeth, and recurse nondecreasingly. Strict coverage by an open-cell test is equivalent to M<=h. No early empty intermediate occurs.

Replay in BigInt rational arithmetic gives six stage counts [274,11018,45772,27781,6345,902], maximum tested speed caps [274,207,156,96,54,44]. Exactly two full leaves empty U: extras 7,8,9,10,11,12 and 7,8,9,10,11,24. The AP12 maximum is 1/13 by the pigeonhole gap among 13 circle points 0,t,...,12t and equality at t=1/13. The other has a witness t=2/25, and the exact clip proves no strict witness, hence M=h. Any missing less-than-six-extra case follows by padding with duplicate speeds; the only two exceptional multisets have no duplicates. Thus EVERY bank of 6 to 11 speeds containing AP6 has M>h.

## Theorem 2 (common scale, general free riders)
Let V contain c*[1,...,6], c>=2, with twelve total entries, and gcd(V)=1. Split into the entries divisible by c (divide those by c) and the outsiders X_i not divisible by c. Set d_i=c/gcd(c,X_i)>=2. By Theorem 1 the divided core, with 6..11 entries, has a nonempty strict-safe open interval. For any t in this interval the c lifts (t+j)/c preserve every core distance. Outsider X_i samples exactly d_i equally-spaced sites, each c/d_i times. Choose t avoiding the finitely many danger endpoints for all lifts. The closed bad proportion among lifts is then at most ceil(2h d_i)/d_i. Therefore the literal finite carrier inequality
   sum_i ceil(4d_i/25)/d_i < 1
implies M(V)>h. This includes one outsider, two unless both d=2, and three with all d>=3 except the all-d=3 case (for d>=4 the bound is at most 2/7 and for d=3 it is 1/3). No assumption of independence. Nonprimitive cases reduce by a common global gcd if needed.

## Theorem 3 (complete scaled AP10 with two extras)
For c>=2 and primitive V=c*[1,...,10] plus two arbitrary entries:
* Both outsiders not divisible by c: M=1/11, except no exceptions.
* Exactly one outsider not divisible by c: M>=1/12.
* Neither is impossible by primitivity.

Proof of the first bullet: the divided AP10 core has maximum 1/11 at any j/11 with j unit mod11. Use its c lifts. At h0=1/11, strict bad arc length is 2/11, so a d-grid has at most ceil(2d/11) bad marks, at most d/3 for d>=3 and one for d=2. Unless both d=2 the union cannot cover. When both d=2, write X_i/gcd(c,X_i)=u_i odd. A bad mark requires u_i*j mod11 in {0,±1}. If some u_i not divisible by 11, choose a unit j avoiding its two exceptional classes; then that outsider is always safe and the other cannot cover both. If both divisible by11, each bad mark occurs on the same lift parity (j+11k even). A safe lift still exists. The upper bound comes from the AP10 core. The primitive condition was only needed for excluding both divisible speeds.

For the second bullet, write the additional divisible speed as cz. If 11 does not divide z, divided time 1/11 clears the core plus z. Otherwise z=11k, and t=k/(11k+1) has min distance at least k/(11k+1)>=1/12 for 1,...,10,z: the first ten products lie between k and 10k and zt differs from integer k by k/(11k+1). In either case, the sole outsider's d-point coset has some distance >=(d-1)/(2d)>=1/4. Thus a lift retains the core witness. This completes the two-extra dilation branch; for c=1, Theorem 1 handles both.

## Scope and connections
The [archived AP11 one-extra rung](https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9) now extends to a literal AP6 core and a scaled AP10 core. The multiscale cover criterion connects to [S57's named two-sheet correction](https://github.com/eliottcassidy2000/each-problem/commit/bf7707cf153ae3f20b909bb4bbed93c01d874ba1) (d=2 must be considered jointly) and Ramanujan's maximum-subarray cap, with Erdős's [exact endpoint-phase envelope](https://github.com/eliottcassidy2000/each-problem/commit/aeb5586715a16cf0c832213fea54b1bf0fa17bec) suggesting the next cutoff improvement. Full spectral gap remains open; a core containing an AP6 is strictly stronger than simply having six coincident residue labels. Arbitrary-height arbitrary missing-core configurations were not searched.

## Standalone exact replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);let g=gcd(n<0n?-n:n,d);return [n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sub=(a,b)=>frac(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
const add=(a,b)=>frac(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]);
function clip(U,v){
 let V=[];
 for(let [a,b] of U){
  let start=Number(a[0]*BigInt(v)/a[1]),stop=Number(b[0]*BigInt(v)/b[1]);
  for(let j=start;j<=stop;j++){
   let L=frac(25*j+2,25*v),R=frac(25*j+23,25*v);
   let l=cmp(a,L)>0?a:L,r=cmp(b,R)<0?b:R;
   if(cmp(l,r)<0)V.push([l,r])
  }
 }return V
}
function bound(U,r){
 let zero=[0n,1n],best=zero,acc=zero,last=null,p=frac(4*r,25),q=frac(25-4*r,25);
 if(r===1){for(let [a,b] of U){let w=sub(b,a);if(cmp(w,best)>0)best=w}
  return Number(4n*best[1]/(25n*best[0]))}
 for(let [a,b] of U){
  if(last)acc=sub(acc,mul(p,sub(a,last)));
  if(cmp(acc,zero)<0)acc=zero;
  acc=add(acc,mul(q,sub(b,a)));
  if(cmp(acc,best)>0)best=acc;last=b
 }return Number(84n*BigInt(r)*best[1]/(625n*best[0]))
}
let U=[[[0n,1n],[1n,2n]]];
for(let v=1;v<=6;v++)U=clip(U,v);
let r=6,counts=Array(r).fill(0),caps=Array(r).fill(0),fails=[];
function dfs(U,lo,pending,path){
 if(!U.length){fails.push(path);return;}
 if(!pending)return;
 let cap=bound(U,pending);caps[r-pending]=Math.max(caps[r-pending],cap);
 for(let x=lo;x<=cap;x++){counts[r-pending]++;dfs(clip(U,x),x,pending-1,[...path,x])}
}
dfs(U,1,r,[]);
if(String(counts)!=="274,11018,45772,27781,6345,902"||JSON.stringify(fails)!=="[[7,8,9,10,11,12],[7,8,9,10,11,24]]")throw Error("regression");
console.log({counts,caps,fails});

```
