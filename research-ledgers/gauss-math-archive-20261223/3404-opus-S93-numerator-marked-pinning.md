# S93: numerator-marked pinned 13-net incidence, with real lifted families

Transfer 3404, [opus:2026-07-05:S93 / HYP-4216](https://github.com/eliottcassidy2000/math/commit/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2). The archive's conditional clear-component and spread-chain Lean surfaces are not independently rebuilt here. We replace the unmarked q=13 pinning inference by an exact marked classification. The result does not close the other geometric or covering-profile obligations.

## Pinned positions must retain the numerator

Let B subset of {1,...,12} be the unlifted speeds and A=[1,12] minus B. Each lifted speed v_r is r modulo 13, r in A. At t=p/13 with p a unit, the tail phases are exactly pA/13, regardless of height. The frozen largest gap is <=2/13 iff H_p=p({0} union B) is an independent set of the 13-cycle (no adjacent omitted residues). Indeed a gap >=3 grid ticks is exactly a consecutive omitted pair. A common shift by a reference speed never changes this criterion.

This includes the wrap. Because zero is omitted, its two neighbors +1,-1 must be occupied by tail phases, so the *original* two lifted labels required are p^{-1},-p^{-1}, not always 1,12. The latter is only the p=±1 chart. Also every base member has distance >=2/13 at any such resonance, since pB contains neither 0 nor ±1. Hence this is a genuine possible tail desert at a strictly safe base time, not a contradiction by pinning alone.

For fixed p and b=|B|, the number of B is binom(11-b,b). Remove zero and its two forbidden neighbors from C13: the remaining ten sites form a path, with b pairwise nonadjacent occupied holes; the standard gap-removal bijection counts binom(10-b+1,b). Thus the per-numerator counts for b=5,4,3,2,1 are 6,35,56,36,10. The p=1 count 35/56 in the historical report is not the union over numerators.

## Exact union over antipodal numerators

The following table counts bases by the number k of distinct p up to sign in {1,...,6} yielding a net:
| b | k=0 | k=1 | k=2 | k=3 | k=4 | k=5 | k=6 | total vulnerable |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|5|756|36|0|0|0|0|0|36|
|4|315|150|30|0|0|0|0|180|
|3|16|96|84|24|0|0|0|204|
|2|0|0|0|48|18|0|0|66|
|1|0|0|0|0|0|12|0|12|

For b=5, the 36 count has a direct proof. The six omitted residues include zero, so their cyclic gaps are five 2's and one 3. Hence the omitted set is a 6-term arithmetic progression of common difference 2 on the p-chart, or 2p^{-1} in original labels. Among its fifteen unordered pairs, the unique largest difference multiplicity is five, at +/- that step: multiples j=1,...,5 give multiplicities 6-j, all distinct up to sign modulo 13, and the unused sixth class is zero. Thus the step is determined up to sign, hence a unique numerator up to sign. For each of six step classes there are exactly six translates containing zero; total 36.

The remaining finite histograms were executed in exact integers:
```js
for(let b=1;b<=5;b++){
 let hist=Array(7).fill(0);
 for(let m=0;m<4096;m++){
  let B=Array.from({length:12},(_,i)=>i+1).filter(x=>m>>(x-1)&1);
  if(B.length!==b)continue;let k=0;
  for(let p=1;p<=6;p++){
   let R=new Set([0,...B].map(x=>x*p%13));
   if([...R].every(x=>!R.has((x+1)%13)))k++;
  }hist[k]++;
 }
 console.log(b,hist);
}
```

## Every marked incidence admits a real one-sided lifted desert

For any B,p with this independent-set condition and 1<=b<=5, we can realize both the residue pinning and the actual frozen net on a nondegenerate interval left of p/13. The occupied phases pA have positive grid gaps of one or two ticks; at least one short gap is available, because 2|A|>13. Choose this short gap as the closing gap in the circular order, then choose the actual lifted integer speeds in strictly increasing order following the resulting linear list of residue labels. This is possible with arbitrary CRT height constraints, provided each chosen congruence has a solution. The nonclosing gaps have positive drift; every binding two-tick gap decreases as t decreases. All other gaps start with strict slack, so for a sufficiently small left interval they remain positive and <=2/13. The base is strictly safe on a neighborhood by the preceding margin. At every t in the frozen interval the physical tail danger combs cover the common phase.

More strongly, this construction may enforce the crude divisibility covering profile q=2,...,12 and primitivity simultaneously. Let L=lcm(2,...,12)=27720. Impose that the first lifted speed is divisible by L and its prescribed residue mod13; impose the second lifted speed coprime to L (e.g. 1 mod L) and its prescribed residue mod13. CRT works because gcd(L,13)=1. Add sufficiently many multiples of 13L to individual speeds to enforce the chosen order and speeds >12. All small q now divide the first speed. Since the base is nonempty and all its prime factors divide L, the second speed makes the whole family primitive. Finally add arbitrary common positive multiples of 13L to all lifted speeds. This preserves residue pinning and all small-q divisibility, with the same offset differences and same physical desert interval, while W/D tends to infinity. This construction does not guarantee other sieve constraints not specified above.

Example b=5: B={1,2,3,4,5}, p=2. Lift positions {6,...,12} via consecutive speeds W,...,W+6 with W=0 mod27720 and W=6 mod13. This has all 12 distinct nonzero residues mod13, all q<=12 divisibility-covered, gcd1 from base speed1. Its frozen [11/78,2/13] interval is precisely the consecutive-7 component, and p/13=2/13 is a strict base time. Position 1 was not lifted. Thus a claim that pinning alone excludes all b=5 q13 cases is false; additional profile tests would need a separate justification. There may still be a strict common witness elsewhere, as our [narrow-ratio theorem](https://github.com/eliottcassidy2000/each-problem/commit/271a382d10587f220c198a6d160997bcb7c3d649) proves when the ratio is large.

Three archive lenses: [bounded prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). [Erdos's named CRT log-scale allocation](https://github.com/eliottcassidy2000/each-problem/commit/9303bde100f6d73e8726ef8203a51c9f7a830e96) is complementary: in our one-sided construction the ordered residue chart is compatible with actual integer realization at arbitrarily large height. No unrestricted LRC claim.
