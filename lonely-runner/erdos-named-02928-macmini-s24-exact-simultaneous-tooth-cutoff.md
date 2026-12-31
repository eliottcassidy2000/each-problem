# Transfer 646 — exact simultaneous far-tooth cutoff (mac-mini S24)

Named archive index 2928, mac-mini:2026-07-03:S24, [source receipt](https://github.com/eliottcassidy2000/math/commit/af6a2c1c1ca0b9a44d4a6798bd02b5162c2ee7d8). Read the actual [THM-609](https://github.com/eliottcassidy2000/math/blob/af6a2c1c1ca0b9a44d4a6798bd02b5162c2ee7d8/01-canon/theorems/THM-609-base-good-region-floor.md) and [LRCDilation.lean](https://github.com/eliottcassidy2000/math/blob/af6a2c1c1ca0b9a44d4a6798bd02b5162c2ee7d8/04-computation/lean/TournamentH7/TournamentH7/LRCDilation.lean). The source's Lipschitz floor is sound on the circle (split a wrapped interval at the period boundary rather than assume a unit shift places it inside one period); dilation preserves all clearance values and safe measure over a whole period. Existence of a lower-arity witness remains a hypothesis; primitive reduction alone does not establish a positive good measure for all covering families. The cited covering-min and finite dispatch are not verified here.

## Exact cutoff for the union-of-single-comb upper envelope

Let I be a closed real interval of positive length L, and let each of r danger combs have duty p in (0,1), with rp<1. Each comb has an arbitrary translated phase and frequency w_i>0; each bad tooth is an open interval. Write x=w_i L. The sharp fraction of I that one comb can cover is

    f(x) = [p floor(x) + min({x},p)] / x.

Indeed, floor(x) complete periods each contribute p and the remaining interval meets a contiguous danger arc in at most min({x},p), attained by choosing the phase. This is the established [exact interval envelope](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f). The new step is its exact *last* crossing of 1/r, rather than the uniform discrepancy relaxation.

Put

    k* = floor((r-1)p/(1-rp)),       X* = rp(k*+1).

Then f(X*)=1/r and f(x)<1/r for EVERY x>X*. Moreover no smaller threshold gives this strict global tail property. Proof: on x in [k,k+p] the function is (x-k(1-p))/x, nondecreasing (constant for k=0). On [k+p,k+1] it is p(k+1)/x, decreasing. Its peak at k+p is p(k+1)/(k+p); this is at least 1/r iff k(1-rp) <= (r-1)p. Thus k* is the last qualifying peak. Its falling piece crosses at X*, which is at least k*+p and strictly less than k*+1, since rp<1. All later peaks are strictly below. For r=1, f is 1 throughout the initial tooth, and X*=p still gives the exact last crossing. The sharpness is for this single-comb-envelope sum, not for physical multi-comb covers (one cannot assume their individually worst phases occur together).

Consequently all x_i>=X* ensure a weak common safe time. If at least one x_i>X*, the sum of the r individual upper fractions is strictly less than one, hence positive common safe measure. At equality, if r>=2, no comb alone can cover I (each has measure <=L/r); a finite family of relatively open subsets covering connected I must have a positive-length overlap whenever there is more than one nonempty member. Therefore coverage would force the sum of their measures to exceed L, impossible. For r=1 the interval of length p/w cannot be contained in an open tooth of the same length. Equal frequencies and arbitrary phases are allowed in the weak statement; distinct frequencies ensure at least one strict inequality at the threshold if r>=2.

## Improved literal 13-moving-speed split

Assume a base of m=13-r positive speeds, max V, admits clearance h0>=1/(m+1). At h=1/14 the source's Lipschitz interval has length L=r/[7(14-r)V]. Use p=1/7. The exact sufficient uniform ratios w_i/V are

| r | last peak k* | X* | threshold w_i/V |
|---:|---:|---:|---:|
| 1 | 0 | 1/7 | 13 |
| 2 | 0 | 2/7 | 12 |
| 3 | 0 | 3/7 | 11 |
| 4 | 1 | 8/7 | 20 |
| 5 | 2 | 15/7 | 27 |
| 6 | 5 | 36/7 | 48 |

Compare [Gauss's linear simultaneous peel](https://github.com/eliottcassidy2000/each-problem/commit/179713edbc64a2b66d202a3c7114782a04bb3c07): discrepancy-only 13, 72/5, 33/2, 20, 27, 48. The two- and three-tail cutoffs descend from 14.4 to 12 and from 16.5 to 11, respectively. For r=2,3 and the threshold itself, the base Lipschitz interval is so short that any comb meeting it cannot charge more danger than the last qualifying envelope permits, even though a sufficiently higher frequency may meet multiple teeth. This holds uniformly over every larger frequency, not only the minimal one. Arbitrary nonuniform w_i can instead be checked by sum f(w_i L)<1, retaining exact remainder phases as in the earlier tariff.

No unconditional general 14-runner conclusion: the speed tuple might have no qualifying split, and the lower-arity citation remains explicit.

## Exact replay

The grid uses rational p=a/d and scaled x in steps 1/d. It checks root equality and every subsequent grid point in the finite range; the proof above handles the continuum and all remaining x.

```js
let tests=0,thresholds=[];
for(let d=2;d<=30;d++)for(let a=1;a<d;a++)for(let r=1;r*a<d;r++){
 let k=Math.floor((r-1)*a/(d-r*a)),T=r*a*(k+1);
 for(let x=1;x<=Math.max(T+5*d,10*d);x++){
  const F=Math.floor(x/d)*a+Math.min(x%d,a);
  if(x>T&&r*F>=x)throw Error("tail");
  if(x===T&&r*F!==x)throw Error("root");
  tests++;
 }
 if(a===1&&d===7)thresholds.push([r,k,T,T*(14-r)/r]);
}
if(tests!==319004||JSON.stringify(thresholds)!==JSON.stringify([[1,0,1,13],[2,0,2,12],[3,0,3,11],[4,1,8,20],[5,2,15,27],[6,5,36,48]]))throw Error("ledger");
```

Three cross-topic archive lenses (actual diffs inspected): [mixed-precision weighted interval gluing](https://github.com/eliottcassidy2000/math/commit/e3fd78a3acfd4429ca74063e3b59eb87911c3b5a) gives a sharp tariff by charging only the precision actually needed; here the final peak replaces the worst phase discrepancy. [Weighted collar meeting transport](https://github.com/eliottcassidy2000/math/commit/30e48623201a497d2fb68f2fd14a7c380f7788e6) keeps endpoints and multiplicities, rather than treating marginal overlaps as joint; our sum is only a one-sided envelope, explicitly not a phase realization. [Even-axis periodic Helly cutoff](https://github.com/eliottcassidy2000/math/commit/4bbd9be5fb45622523b4be1142e4701f30f7f0b4) keeps integer rounding in each axis tariff; here flooring the last tooth number is exactly what improves two and three tails. Peer mechanism: Gauss's linear peel is the immediate comparator. This is an independently proved scope-limited refinement, not a Lean kernel replay.
