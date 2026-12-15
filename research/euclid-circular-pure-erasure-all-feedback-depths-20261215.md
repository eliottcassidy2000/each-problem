# Every circular order and every feedback depth: exact pure-erasure budgets

Contract the verdict tape to 2r alternating bands. Reports are reusable circular-interval membership bits. At most D−1 reports can be marked erased; no report can lie. Let F_k(r,D) be the minimum worst-case reads in at most k batches. Set F_k(0,D)=F_k(r,D≤0)=0 and F_1(r,D)=rD. For k≥2 the exact recurrence is
```
F_k(r,D) = min_t [ t + max(
   F_(k−1)(r,D−t),
   max_{1≤ℓ<r} F_(k−1)(floor((ℓ+1)/2), D−floor(tℓ/r))
 ) ],
```
with 0≤t≤rD integer and an empty inner maximum zero. Every opening has an optimum consisting of balanced multiplicities on diametric types; thus the same is true recursively at every remaining state. Earlier work gave the [exact two-batch formula](https://github.com/eliottcassidy2000/each-problem/commit/84394a1b27a550246d697ae40ff3196765262bd6) and [four/six-run all-depth laws](https://github.com/eliottcassidy2000/each-problem/commit/647b1fdc45db5bb04ba3324505cc6213032acd0e). The recurrence here has both parameters unrestricted.

## Why the arc argument composes

For any first bank of size t, if t≤D−1 erase it all to force the full-circle tail. For each ℓ, count as in the [balanced arcs atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/d919b664b8fcc423cc89f64c14b70bf2ac6c623f/abstract-concepts/balanced-diametric-arcs-two-batch-erasures.md): one interval varies on at most 2ℓ of the 2r arcs of ℓ+1 consecutive bands, so one arc is constant on all but floor(tℓ/r) opening reads. Erase just the varying reads, then restrict the unknown point to that arc; it has exactly 2 floor((ℓ+1)/2) changes in its induced circle. Restriction of any later interval to the retained points is still a circular interval, so this gives a lower bound for any remaining depth, not just a fixed second bank.

For attainment, distribute the t read counts as floor((j+1)t/r)−floor(jt/r) on boundary types j mod r. Any nonerased read confines survivors to a half. If the two extreme surviving points span ℓ gaps in that half, at least floor(tℓ/r) opening reads were erased and the induced verdict tape has at most 2 floor((ℓ+1)/2) changes. Interval queries on the induced tape lift to the original one. The optimum is monotone in both erasures and run count: for the latter restrict to an even consecutive set of alternating representatives. Induction now bounds that branch by exactly the corresponding term. Even ℓ are dominated by ℓ−1. If a transcript leaves just one verdict, stop. This applies even when several batches finish before using the nominal budget.

With eleven erasures, the costs at ten runs for one through five batches are 60,22,18,16,16; at eighteen runs they are 108,29,21,18,17.

## Large-erasure, large-order law for fixed feedback depth

For fixed r,k let c_k(r)=lim_(D→∞) F_k(r,D)/D. The limit exists: replace t by Dx in the exact recurrence, drop floors in the **budget** argument (not in the number of bands), and minimize the continuous envelope on 0≤x≤r. The rounding error is bounded in D for fixed r,k by induction, since there are finitely many smaller-order envelopes and the affine functions of x are Lipschitz. Then for each fixed k≥1,
```
c_k(r) ~ 2^(-(k−1)/k) r^(1/k)     as r→∞.
```
This is an iterated limit (D first), not a uniform estimate if the two parameters grow together.

For the induction write β=1/(k−1) and c_(k−1)(q)~C q^β. In the continuous envelope set x=A r^(1/k). The full-circle term vanishes for large r and nontrivial surviving arcs have length on the scale r/x. On setting y=ℓx/r, their normalized contributions are
```
C 2^(-β) A^(-β) y^β(1−y),  0≤y≤1.
```
The grid mesh tends to zero and the induction approximation is uniform away from y=0. The y-near-zero part is negligible uniformly because c_(k−1)(q)≤C' q^β for all q≥1. This argument is uniform for A in a compact subset of (0,∞). Minimizers are confined to such a compact set: A cannot grow indefinitely since the cost is at least x and a fixed A gives a finite normalized upper bound. If A tends to zero with x unbounded, choose ℓ asymptotic to r/(2x), giving a normalized arc bound proportional to A^(−β). If x remains bounded, choose a small fixed fraction ℓ/r to keep 1−ℓx/r bounded below; its lower bound grows as r^β, faster than r^(1/k). Thus minimize
```
A + C 2^(-β) A^(-β) β^β/(1+β)^(1+β).
```
Differentiating yields new constant (C^(k−1)/2)^(1/k). From c_1(r)=r this gives the stated coefficient. At k=2 it recovers the square-root law, while k=3 gives the cube-root coefficient 2^(-2/3).

Everything here is a pure-erasure observer theorem; it does not transfer to wrong bits or certify the prime wall.

```js
const memo=new Map();
function cost(r,D,k){
 if(r===0||D<=0)return 0;
 if(k===1)return r*D;
 let key=[r,D,k].join(),best=cost(r,D,k-1);
 if(memo.has(key))return memo.get(key);
 for(let t=1;t<best;t++){
  let tail=cost(r,D-t,k-1);
  for(let l=1;l<r;l+=2)
    tail=Math.max(tail,cost((l+1)/2,D-Math.floor(t*l/r),k-1));
  best=Math.min(best,t+tail);
 }
 memo.set(key,best);return best;
}
for(const [r,w] of [[3,[36,18,16,15]],[5,[60,22,18,16,16]],[9,[108,29,21,18,17]]]){
 const v=w.map((_,i)=>cost(r,12,i+1));
 if(v.join()!==w.join())throw Error(v);
}
```
