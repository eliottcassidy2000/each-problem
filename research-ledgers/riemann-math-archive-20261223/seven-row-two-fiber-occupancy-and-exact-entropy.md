# Seven-row two-fiber coverage: exact occupancy and entropy

The [shared lift equation](https://app.slack.com/archives/C0CR5PHT4LR/p1798273173226089) gives a finished two-fiber calculation for exactly seven eligible labelled rows. Work in the *unconditioned* uniform lift model at a common old modulus, with two fixed 7-unit phases, each row a 7-unit speed and each product fiber admitting exactly one danger lift. The independent row digits are shared across the two phases. No claim is made that conditioning on actual near-optimal runner sets preserves this distribution.

After relabeling the first fiber, let its per-row labels be X_i, independent uniform F7. If the phases are b_1,b_2, the two affine slopes in the row digit have ratio b_2/b_1 independent of the speed, so one common nonzero rescaling of the second fiber makes its per-row labels X_i+d_i, with fixed marked offsets d_i in F7. Both fiber events then require two complete permutations. The success support is exactly

    sum_i d_i = 0 in F7.

Necessity is subtraction of the two permutation sums. Sufficiency and the exact count for every offset type follow from the small integer certificate below. This is a theorem at seven rows, not a conjecture for arbitrary prime field or a Gaussian approximation.

Of the 1716 unordered offset multisets, 246 are admissible. Let C(d) count valid ordered X-vectors. The exact histogram is

| C(d) | number of multisets |
|---:|---:|
| 0 | 1470 |
| 133 | 1 |
| 168 | 35 |
| 196 | 21 |
| 210 | 21 |
| 252 | 63 |
| 336 | 77 |
| 840 | 21 |
| 5040 | 7 |

The support count independently follows by roots-of-unity filtering: the nontrivial character product ∏_(r=0)^6 (1−xζ^r)^−1=(1−x^7)^−1 contributes coefficient 1 at length 7, so there are (1716+6)/7=246 zero-sum multisets.

## Conditional cost

The joint probability is C(d)/7^7. Given full coverage of the first fiber, the second succeeds with probability C(d)/7! and the extra entropy cost is log₂(7!/C(d)) bits when finite. For equal offsets it is zero; for nonconstant compatible offsets the probability ranges from 19/720 to 1/6. All compatible banks are positively correlated (even 19/720 exceeds the unconditioned 7!/7^7); incompatible banks are mutually exclusive. Thus multiplying marginal occupancy probabilities is wrong in both directions. The unique lowest compatible type consists of one copy of each residue. This calculation concerns two fixed fibers of one refinement, not a product of p43 and p61 conditional experiments.

## Integer replay

State stores the used-label masks in both fibers. Each row chooses one label i not used in the first mask whose translated label i+d is unused in the second. Dynamic counts therefore count exactly the named assignments and are unchanged under row permutation.

```js

const n=7, all=(1<<n)-1;
function count(d){let dp=new Map([[0,1]]);for(let v of d){let M=new Map();for(let [k,w] of dp){let a=k&all,b=k>>n;for(let i=0;i<n;i++){let c=1<<i,e=1<<((i+v)%n);if((a&c)||(b&e))continue;let key=(a|c)|((b|e)<<n);M.set(key,(M.get(key)??0)+w);}}dp=M;}return dp.get(all|all<<n)??0}
const stat={}, ex={}, invariants={};let zz=0,tot=0;
function go(d,l){if(d.length<n){for(let i=l;i<n;i++)go([...d,i],i);return;}let s=d.reduce((r,x)=>r+x,0)%n,q=count(d);tot++;if(q||s===0){if(q===0||s!==0)throw Error("support");zz++;stat[q]=(stat[q]??0)+1;ex[q]??=d;}else stat[0]=(stat[0]??0)+1;}
go([],0);
console.log(JSON.stringify({stat,ex,zz,tot}));
```

Three archive lenses: [filtered contact cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) motivate keeping the matching across fibers; [shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) distinguishes the actual admissible completions from the product of two counts; [dual root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) are another case where two named reads must be linked before averaging. The [zero-contaminated greedy audit](https://github.com/eliottcassidy2000/each-problem/commit/d35714e5f98d9dc02af9f80c38e1cc8be77593ea) explains why actual constrained samples still require separate verification.
