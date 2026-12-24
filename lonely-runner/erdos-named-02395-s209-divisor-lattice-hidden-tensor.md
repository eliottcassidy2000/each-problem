# S209 — Exact divisor-lattice hidden interaction, with a sharp physical transfer budget

[Source S209 hidden connection accelerators](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46342) asks to translate analytic squarefree blindness into divisor-lattice prime-power fields and endpoint/owner address lift. Here the hidden coordinate is an exact integral tensor, not a heuristic independence assumption.

## Theorem (all composite or prime-power moduli)

Fix M=∏p_i^{e_i}, k=ω(M)≥1. An integer signed histogram h:Z/M→Z has zero reductions modulo every proper divisor d|M iff it decomposes under CRT into independent blocks indexed by residues modulo M/rad(M); on each block, a p_1×…×p_k integer tensor has every line sum zero (sum separately over each top prime digit, holding every other digit fixed).

Proof: it suffices to test the k maximal proper divisors M/p_i, since every other proper divisor divides at least one. Reduction to M/p_i is precisely the sum over the top digit of coordinate i, by CRT. No equation mixes different fixed lower-digit blocks. For a single p-axis, the line-sum-zero lattice has integral basis e_a−e_(p−1), a=0,…,p−2. Tensor products of these basis differences give an integral basis of the joint zero-marginal block: arbitrary entries on the Cartesian set of nonlast indices extend uniquely by successive negative line-sum completions, with coefficients integer. Hence dimension/rank = (M/rad M)∏(p_i−1)=φ(M), and the subgroup is primitive (all Smith factors on its inclusion equal 1, since the free-coordinate projection is an integral retraction). This gives the exact hidden interaction subspace omitted by the proper-divisor deck, with named local p-adic digits.

## Sharp nonzero support and minimum physical transfer

Every nonzero block has at least 2^k nonzero entries and ℓ1 norm≥2^k. Induction: along any axis, at least two nonzero slices must appear by its zero line sums; each nonzero slice has every line sum zero in the remaining k−1 axes. At minimum ℓ1, exactly two minimal slices appear and are negatives pointwise. Starting with two distinct unit entries of opposite sign at k=1, equality at all orders is precisely a signed elementary 2^k hyperrectangle (tensor of two-point differences, one lower-digit block). Across multiple blocks equality is in a single block. Its positive mass and negative mass equal 2^(k−1).

Consequently two distinct nonnegative histograms with every proper-divisor reduction identical must each have total mass at least 2^(k−1). This is attained, and any larger common row size works by adding common ballast. CRT lifts give actual distinct positive integers: for each occurrence of a residue choose a distinct representative in that congruence class. To force primitivity where desired, one may choose a unit-residue representative and then choose another representative coprime to it via CRT (provided the other occurrence is not forced to share a prime of M). The minimum transfer statement itself does not require gcd1. This is a *sharp* mass threshold, not simply a rank count. For k=2 the hidden move is the exact 2×2 checkerboard; k=3 gives the 8-corner cube with 4 positive and 4 negative vertices, an arithmetic counterpart of marked tournament arc flips. Prime-power k=1 retains a two-point ambiguity along the top digit even after all lower levels.

## Literal 14-speed-clock collision

For M=14 choose histograms on two axes parity and mod7:
positive row residues {1,2}; negative row {8,9}. Their mod2 histograms are identical (one even, one odd); mod7 histograms identical (one 1, one 2); mod1 totals identical. But full unit supports are {1} versus {9}. To make primitive physical 13-speed rows, use
A={1,2}∪{7+14j:0≤j≤10},
B={8,9}∪{7+14j:0≤j≤10}.
Both have gcd1 and 13 distinct speeds; none is a multiple of14. At t=1/14, A has a signed + binding from speed1, B is strict. At t=3/14, B has − binding via9, A strict. Every proper-divisor histogram (hence every observer depending only on it, including folded phase moments) agrees. This is an exact failure of marginal-to-joint transfer at the physical boundary clock, not a global LRC counterexample. In particular prime-power marginals 2 and7 do not glue by treating residue supports independently; the missing CRT box is precisely the smallest possible.

For an extra prime power example M=12, k2, choose lower CRT block r2 fixed modulo2 and r3 free. The top two binary addresses in Z/4 and any two choices in Z/3 give a four-corner signed rectangle. Complete proper-divisor deck (including modulo6 and4) is unchanged. For M=30,k3, missing interaction requires four changed occurrences on each route, not three; a physical 8-corner parity box attains four. The result scales to k primes rather than stopping at the two-axis matrix.

## Exact replay through 120

```js
let count=0,rankChecks=0;
function factor(n){let f=[];for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++}f.push([p,e])}if(n>1)f.push([n,1]);return f}
for(let M=2;M<=120;M++){
 let F=factor(M),P=F.map(([p,e])=>p**e),rad=F.reduce((s,[p])=>s*p,1),phi=F.reduce((s,[p,e])=>s*(p-1)*p**(e-1),1);
 let basis=[];
 // choose integer CRT residue matching each named lower coordinate and top digit.
 let coord=Array.from({length:M},(_,x)=>P.map(q=>x%q));
 for(let z=0;z<M;z++){
  if(F.some(([p,e],i)=>Math.floor(coord[z][i]/p**(e-1))===p-1))continue;
  let h=Array(M).fill(0);
  for(let mask=0;mask<1<<F.length;mask++){
   let y=coord[z].map((v,i)=>{let [p,e]=F[i],l=p**(e-1);return mask>>i&1?v%l+(p-1)*l:v});
   let x=coord.findIndex(a=>a.every((v,i)=>v===y[i]));let b=mask,c=0;while(b){b&=b-1;c++}h[x]=c%2?-1:1;
  }
  if(h.reduce((s,v)=>s+Math.abs(v),0)!==2**F.length)throw Error('mass');
  for(let [p] of F){let d=M/p,a=Array(d).fill(0);for(let x=0;x<M;x++)a[x%d]+=h[x];if(a.some(Boolean))throw Error('margin');rankChecks++}
  basis.push(h);count++;
 }
 if(basis.length!==phi)throw Error('rank');
}
console.log({count,rankChecks});
```

## Three archive roots and peer connection

[S200 divisor-poset oracle](https://github.com/eliottcassidy2000/each-problem/commit/deb58dca8654919aa8aceaa5b40b2398db00895b) preserves occupancy not multiplicity; [S203 exact signed boundary compatibility](https://github.com/eliottcassidy2000/each-problem/commit/8424622a67107a555109d9c2ada3aa8190abbf66) keeps the actual q=N units; [S196 folded-distance inverse](https://github.com/eliottcassidy2000/each-problem/commit/320db8a39edf28b3a56d2006d1404a2039254f4e) reconstructs folded frequency at a named modulus. S209's HYP-2995 cocycle exactness and HYP-3006 sidecar ledger become here an explicit kernel of the simultaneous projection. Parmenides's order-nine nonuniform triple-packing collision likewise preserves lower-layer observables while requiring a named higher interaction; KPS's S253 precision defect shows a complementary prime-local loss. Unlike an abstract missing layer, this one has an exact rank, minimum integer support, and physical collision family. Next: quotient by converse/folding and determine if the minimum mass changes; then apply mixed-divisor detection to the actual 8 critical defect15 roots.
