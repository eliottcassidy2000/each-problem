# Signed gap filter in the near-tight range and exact min-1 height-24 census

Named session 717, index 2999, KPS July5 S3. [The actual LRCCertCompleteness Lean source](https://github.com/eliottcassidy2000/math/blob/e4d93e69d26d0a5c8f3c09d773cc56654aace9ba/04-computation/lean/TournamentH7/TournamentH7/LRCCertCompleteness.lean) gives rational witness completeness by rounding and unsigned near-unit pinning for M<2/25. This proof strengthens the latter to marked physical speeds and closes an extended bounded height bank. This is independent arithmetic, not a Lean replay.

Let S be positive speeds with no multiple of 13, min m, max V; h=2/25. At any unit a mod13, define j_v=av mod13 in 1,...,12. If neither binding residue ±1 occurs then f(a/13)>=2/13>h. If both occur there is no immediate one-sided conclusion. Otherwise choose epsilon=+1 if the sole binding sign is +1, epsilon=-1 if it is -1, and let u be the minimum speed binding at that sign. Write j'_v=(epsilon a v) mod13.

**Signed height gate.** If every v satisfies
```
v <= (299-25j'_v)u,
```
the actual rational point
```
t = a/13 + epsilon/(325u)
```
has clearance at least 2/25. If all inequalities are strict, then M>2/25.

Proof: after oriented motion by delta=1/(325u), every phase in its original integer cell is j'_v/13+v delta. The binding rows reach >=26/325=2/25; all other rows start above it. The upper endpoint is <=299/325=1-h precisely by the stated tariff. If inequalities are strict, all phases are strictly below 1-h, and the binding rows increase strictly on a further sufficiently small step. This is exact for this first unwrapped collar and does not exclude subsequent wrapped windows.

Every j'_v lies in [1,11] because the opposite binding class is absent, so the smallest tariff is 24u, at j'=11. Hence if V<=24m and M<h, all twelve unit residue classes must occur. For exactly twelve distinct speeds, each occurs precisely once. More generally if M<h, the number of missing signed residue classes is at most the number of speeds strictly below V/24: each missing sign pair has its own binding minimum u<V/24, and no sign pair is wholly missing. This bounds collisions, not just presence of unordered ± pairs.

At equality M=h and V<=24m, a missing signed class forces equality in at least one tariff. Therefore u=m, V=24m, and the corresponding two speeds are m and 24m. In the physical sign-class coordinate the missing class is necessarily -m mod13. At most one signed class is missing.

## Exact bounded consequences
For min S=1, max S<=24 and |S|=12, no additional assumption of absence of multiples13 is needed for the following complete enumeration:
- Unique M<2/25: {1,...,12}, M=1/13.
- Exactly two equality sets: {1,...,11,24} and {1,2,3,5,7,8,9,10,11,12,17,19}.
- All other sets have M>2/25.

For the 13-free branch, the signed height gate leaves 1024 complete-residue masks (1,12 fixed; ten optional single lifts by13), and 3328 masks with missing residue12 and one duplicate, containing 1 and24. All 4352 were independently evaluated by exact pair-sum denominators; only the three listed sets survive. In particular the 3328 count comes from 2^9 each for duplicate at class1 or11 and 9*2^8 for interior duplicate. A second full enumeration, including 13, uses the 66 inclusion-maximal strict safe masks at rational t=j/q, q<=47, in the physical bank [1,24]. Any positive strict witness within this bank need not be approximated by an arbitrary grid: at a maximum of the piecewise-affine minimum, two active slopes have opposite signs (or a single tent peak), so a rational candidate has denominator at most a sum of two speeds. For the enumeration no upper bound on candidate denominator is logically needed to certify the discarded sets: a strict rational witness suffices. The explicit 66-mask certificate eliminates all but three among all 1,352,078 sets containing1. For the three, exact pair-sum evaluation gives the claimed M; the equality witnesses are t=2/25 and 6/25.

```js
let good=new Set();
for(let q=1;q<=47;q++)for(let j=1;j<=q/2;j++){
 let m=0;for(let v=1;v<=24;v++){let a=v*j%q;if(25*Math.min(a,q-a)>2*q)m|=1<<(v-1)}
 if(m&1){let n=0;for(let x=m;x;x&=x-1)n++;if(n>=12)good.add(m)}
}
let G=[...good].filter(m=>![...good].some(g=>m!==g&&(m&g)===m));
let survived=[],total=0;
function choose(v,k,m){
 if(!k){total++;if(!G.some(g=>(m&g)===m))survived.push(m);return}
 for(let i=v;i<=25-k;i++)choose(i+1,k-1,m|(1<<(i-1)));
}
choose(2,11,1);
console.log(total,G.length,survived.map(m=>Array.from({length:24},(_,i)=>i+1).filter(v=>m&(1<<(v-1)))));
```
Independent seeded 200,000 tests of signed directions yielded 95,064 single-sign cases, 92,037 passed every row tariff and the exact rational margin; the other 3,027 have a named culprit exceeding its tariff (and hence >24u). These are checks of the signed formula, not random proof of unrestricted rigidity.

This is a bounded-height extension of the [eight-retained all-height gap](https://github.com/eliottcassidy2000/each-problem/commit/aba3cb6eb4f30e9767a47e22c22405435bed88b3); neither contains the other in general. It also extends the earlier [local two-sided sign test](https://github.com/eliottcassidy2000/each-problem/commit/baa5afe741f85f51dc96bc320990023aee9e2c02) from exact tightness to the interior spectral gap. [Cauchy's marked deleted-label denominator bank](https://github.com/eliottcassidy2000/each-problem/commit/5e6f2f30385a9bee99fed9c495faf5e49e1377b8) gives an independent example where individual residue labels, not merely the common denominator, govern a strict witness. Three archive lenses: [signed staircase near-maximal slope holes](https://github.com/eliottcassidy2000/math/commit/7e22ee3a26e1f02d4175c52243edb7fac3c8a493), [signed-slope quota sieve](https://github.com/eliottcassidy2000/math/commit/323d6b6d1a9d8b02458ab587131333a4bdfeed67), [first rational ghost support shapes](https://github.com/eliottcassidy2000/math/commit/e5b61f2ac98edc1c4f5cbc0800ab81a785143c67). The exact signed tariff does not force all large physical inputs into the bounded bank. No general tight-loose dichotomy or LRC proof.
