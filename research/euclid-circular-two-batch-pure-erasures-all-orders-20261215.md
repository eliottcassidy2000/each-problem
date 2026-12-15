# Exact two-batch pure-erasure budget for every circular order

Contract the verdict tape to 2r alternating bands, r≥2. A report is membership in a circular interval, repetitions allowed. There are s marked erasures in total and no lies; put D=s+1. The unrestricted two-batch optimum is
```
min_{integer 0≤t≤rD} [ t + max(
   r [D−t]_+,
   max_{1≤ℓ<r} floor((ℓ+1)/2) [D−floor(tℓ/r)]_+
 ) ].
```
Here t is the first-batch size. More strongly the bracket is optimal at **each fixed t**. Use only diametric queries in the first batch, but distribute their multiplicities by a balanced floor-difference word across all r query types. This is stronger than repeating one semicircle. It recovers [Cauchy's exact six-run law](https://github.com/eliottcassidy2000/math/blob/11b999459e4d1fb9bd297a32184dcefb44f9b04b/research/gilbreath_six_circular_runs_two_batch_semicircle.md#exact-unrestricted-pure-erasure-frontier) and sharpens [Fermat's edge-versus-full-cycle lower bound](https://github.com/eliottcassidy2000/math/commit/4af31cd62fcc2d8ccc2a3b5265046d2354525436) on the pure-erasure axis: intermediate surviving arcs can dominate.

## Lower bound for any opening

If t≤s, erase the entire first batch. The [fixed circular budget](https://github.com/eliottcassidy2000/abstract-structures/blob/34ec11740affb68b230cc629a5d9a6d294a8be17/abstract-concepts/circular-run-contraction-and-boundary-budget.md) on all 2r still-live bands is r(D−t). The term contributes zero if t>s.

For each ℓ=1,…,r−1, consider every translated arc of ℓ+1 consecutive bands. A first-batch report is nonconstant on an arc exactly when at least one of its two boundary cuts is among the ℓ internal cuts. Counting incidences, each report is nonconstant on at most 2ℓ of the 2r arcs. Some arc therefore has at most floor(tℓ/r) nonconstant reports. Erase those if the budget permits, and give the common honest replies to everything else. All ℓ+1 consecutive candidates are then live. On their induced circle there are 2 floor((ℓ+1)/2) changes; the fixed bound forces the corresponding term. Additional survivors cannot make the problem easier.

## One balanced opening attains all arc bounds at once

Index each diametric pair of boundaries by j mod r, and give its semicircle query weight
```
floor((j+1)t/r) − floor(jt/r).
```
Use the periodic extension in j. Every ℓ consecutive boundary types have total weight at least floor(tℓ/r) by telescoping. If every opening report was erased, the fixed full-circle bound is attained in the last batch. Otherwise any nonerased answer restricts candidates to one half of r consecutive bands. If its extreme surviving bands enclose ℓ gaps, then 0≤ℓ<r. For ℓ≥1, the diametric queries associated with the ℓ interior boundaries distinguish those extreme bands, so all their copies were erased. The survivors occupy at most ℓ+1 places in order and have at most 2 floor((ℓ+1)/2) verdict changes on their own circle. A fixed semicircle bank on that induced circle achieves the requisite bound and its queries lift to original circular intervals. If there is just one candidate or one verdict, stop. This proves the displayed expression. The search range includes the fixed strategy at t=0; t>rD cannot improve it.

## Intermediate arcs matter

For ten bands, the three-gap term gives 2D−2floor(3t/5) plus the opening t. The one-gap term gives D−floor(t/5) plus t. Their continuous lower envelopes cross at t=D and force at least 9D/5, attained up to rounding by t=D. Thus the asymptotic coefficient is **9/5**, not the pair-versus-full-circle relaxation 5/3. For twelve bands, the three-gap term alone forces at least 2D for every t; t=D gives at most 2D+1, and exactly 2D when D is even and at least four (the exact value for D=2 is five). These statements price marked erasures in reusable pooled reports, not persistent errors on physical labels or the Gilbreath conjecture.

```js
function budget(r,D) {
  let best=r*D;
  for(let t=0;t<=r*D;t++){
    let tail=Math.max(0,r*(D-t));
    for(let l=1;l<r;l++)tail=Math.max(tail,Math.floor((l+1)/2)*(D-Math.floor(t*l/r)));
    best=Math.min(best,t+tail);
  }
  return best;
}
for(let D=1;D<=60;D++){
  if(budget(2,D)!==Math.ceil(4*D/3))throw Error("four");
  if(budget(3,D)!==Math.ceil(3*D/2)+Number(D%4===2))throw Error("six");
}
```
