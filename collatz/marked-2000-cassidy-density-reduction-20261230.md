# The 80/400/2000 marked Collatz density reduction

Eliott's Dec30 prompt: relate 2000 and Cassidy's constant to δ₁→1, using [attack-on-stokes](https://github.com/randogelist/attack-on-stokes). We read the actual [DensityOptimization README](https://github.com/randogelist/attack-on-stokes/blob/main/Local_bin/CollatzDeltaOne/DensityOptimization/README.md): δ is the natural density of starts reaching 1. The snapshot reports δ≥1/(8 ln(4/3)·4^(3^(T−1))), T=2^5694; the stronger interval arithmetic is conditional on structured records. We use the existence of δ as a premise supplied by that source, not independently reconstructed Lean verification. [Mazur's fixed-target predecessor result](https://www.proofatlas.ai/formalizations/positive-lower-density-collatz-predecessors/) supplies the separate density-one ⇒ universal convergence implication.

## Exact finite modular routing

Write shortcut T(x)=x/2 for x even, (3x+1)/2 for x odd. If y is positive and 3|2^e y−1, the inverse odd step z=(2^e y−1)/3 is a positive odd integer and T^e(z)=y. For Q=5,25,125 and r remaining ternary digits, work modulo Q3^r. On a named residue a, choose e in 1..24, requiring 3|(2^e a−1), and recurse at (2^e a−1)/3 mod Q3^(r−1). Stop at any residue divisible by Q (including zero). This preserves literal integrality at every step. No random or independent residue assumption is made.

Optimize the product of linear factors 2^e/3; a word with E total binary exponents and k odd inverse steps has exact affine expression z=(2^E y−C)/3^k, C≥0. The recurrence minimizes the ratio 2^E/3^k over at most r inverse steps, with stopping at Q-divisibility. Setting x=16z gives a multiple of 16Q, in the same forward basin; x≤16·2^E/3^k y. At most four extra halvings are needed to return from x to z.

At Q=125, r=10, every one of the 4,920,750 ternary-unit residues mod 7,381,125 admits a word; the maximum minimized ratio is **L=2^31/3^10**, attained in the finite bank at residue 2,277,286. The exact max bound implies E≤31 for every chosen route (because k≤10), so the original target is reached from x in 4..35 shortcut steps. The predecessor map therefore has multiplicity at most 32, even though different residue classes can produce the same x. The full bank:
|r|modulus|uncovered unit residues|worst E|worst k|worst ratio|
|--:|--:|--:|--:|--:|--:|
|1|375|224|24|1|5592405.333333333|
|2|1125|288|46|2|7818749353073.777|
|3|3375|0|47|3|5212499568715.852|
|4|10125|0|32|4|53024287.60493827|
|5|30375|0|31|5|8837381.267489713|
|6|91125|0|29|6|736448.4389574759|
|7|273375|0|22|3|155344.59259259258|
|8|820125|0|29|8|81827.60432860845|
|9|2460375|0|28|8|40913.80216430422|
|10|7381125|0|31|10|36367.824146048195|

The 80→400→2000 scaling is literal, and its cost is not simply a factor 25. At r=9 the worst exact ratios for Q=5 and 25 are 2^9/3^3 and 2^18/3^5, respectively; Q125 gives 2^28/3^8. At r10 the latter drops to 2^31/3^10. The worst pure slope decreases substantially as more ternary digits are retained; the table does not assert an infinite limit or pointwise convergence.

## Density transport, without a false independence premise

Let S be any set saturated under forward/backward shortcut-orbit membership, with ordinary natural density s. This includes convergence and nonconvergence if their densities exist. Since doubling preserves membership, odd S has density s/2 among all integers. On odds A(x)=4x+1 preserves the eventual orbit (3A(x)+1=4(3x+1)). Its images are precisely the positive odd numbers ≡5 mod8, except the finite initial case. Thus odd S outside 5 mod8, the roots of disjoint A-towers, have density 3s/8.

Along each tower the residues mod3 cycle through 0,1,2. For every prefix of length j+1 at least floor(2(j+1)/3) are ternary units. Consequently (sum over roots whose j-th iterate is ≤X; use finite truncation and then let its depth increase) odd ternary-unit S has lower density at least
(3s/8) Σ_{j≡1,2 mod3}4^{-j} =5s/42.
To see the summation directly, a root with last visible index J contributes at least the number of indices 1,2 mod3 not exceeding J; iterate A^j(x)=4^j x+(4^j−1)/3. Distinct towers and layers do not overlap. Summing the disjoint dyadic copies of these odd units gives lower density ≥5s/21 for all ternary units in S.

The finite routing above maps every such y≤X to x≤K X in S∩2000Z, K=16·2^31/3^10. No x can account for more than 32 distinct y, because T^j(x) is unique for each j∈[4,35]. Hence the relative lower density in multiples of 2000 satisfies
liminf (#(S∩2000Z∩[1,Y]) / floor(Y/2000)) ≥ (2000/(32K))·(5/21)s.
That coefficient is greater than 1/39103.

For S the nonconvergent set, s=1−δ. Define η_{2000} as the relative **lower** nonconvergent density in the multiples of 2000. Then
**1−δ ≤ 39103 η_{2000}**.
In particular it suffices to prove relative upper convergence density one on that single arithmetic progression; the density-one precursor theorem then implies universal convergence. This turns the original target into a marked residual, rather than assuming density is evenly distributed mod2000. Conversely global density one implies relative density one on every fixed positive-density progression by the trivial counting bound. No lower density of convergence larger than the source's δ is asserted solely from this reduction.

For the prior Cassidy angle normalization r₀=49,846,957/50,000,000, the proposed discrete/continuous ε=1−r₀=153043/50,000,000. Therefore the explicit marked target η_{2000}≤ε/39103 (about 7.8277×10^-8) suffices to give δ≥1−ε. This gives 2000 and the Cassidy ε an operational role as a fixed residue test and guaranteed global error budget; it does not make the numerical constant responsible for Collatz truth.

## Exact replay

The following JavaScript uses integer comparisons only in the recurrence; all modular products are below 2^53, and all 3^k factors are exact for depth≤10. Compare powers by aligning the binary exponents; multiplication by a power of two is exact and signs can equivalently be compared with BigInt. A residue divisible by Q is an allowed stop even if divisible by 3; other divisible-by-3 residues cannot take an odd inverse step.

```js
function run(Q,depth){
 let pe=new Int16Array(Q);pe.fill(-1);pe[0]=0;let pk=new Int8Array(Q);
 const cmp=(ae,ak,be,bk)=>ae-be>0?2**(ae-be)*3**bk-3**ak:3**bk-2**(be-ae)*3**ak;
 for(let r=1;r<=depth;r++){
  const M=Q*3**r,ne=new Int16Array(M),nk=new Int8Array(M);ne.fill(-1);
  const powers=Array.from({length:25},(_,e)=>2**e%M);let miss=0,me=-1,mk=0,wy=-1;
  for(let y=0;y<M;y++){
   if(y%Q===0){ne[y]=0;continue}if(y%3===0)continue;
   let be=-1,bk=0;
   for(let e=1;e<=24;e++){let n=(powers[e]*y)%M-1;if(n<0)n+=M;if(n%3)continue;
    let z=n/3,a=pe[z];if(a<0)continue;let c=a+e,d=pk[z]+1;
    if(be<0||cmp(c,d,be,bk)<0){be=c;bk=d}
   }
   ne[y]=be;nk[y]=bk;
   if(be<0)miss++;else if(me<0||cmp(be,bk,me,mk)>0){me=be;mk=bk;wy=y}
  }
  console.log({Q,r,M,miss,worstY:wy,E:me,k:mk});pe=ne;pk=nk;
 }
}
run(5,9);run(25,9);run(125,10)
```

Conditional future target: the original source's weighted-carry and visit families would need domination on the *actual* residue-marked sources (e.g. at multiples 2000), not merely phase averages. The exact finite route is not a forward descent certificate for these sources, does not settle which sources exist, and does not establish δ=1.

## 5. Collision-free improvement, using the actual source's multiples-of-five coding

The [source's later Prime-transfer-frontier §4](https://github.com/randogelist/attack-on-stokes/blob/main/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md#4-a-quantitative-test-on-the-multiples-of-five) already gives a quantitative injective test on multiples of five, using trailing dyadic valuation to record the number of inverse odd steps. That observation improves the 2000 result. Restrict y to **odd ternary units** in S, with lower density 5s/42. Now route y to odd z divisible by 125 in k≤r inverse odd steps with total exponent E, and choose x=2^(4+r−k)z. Then x is a multiple of 2000, and v2(x)=4+r−k determines k. Remove all powers of two and take exactly k accelerated odd-to-odd steps; since each inverse step started/ended odd, this recovers y uniquely. Thus the routing is injective, not merely bounded-multiplicity.

Optimize 2^(E−k)/3^k instead of 2^E/3^k; the same DP only changes the comparator to subtract k and the comparison candidate's k from the two exponents. The maximum expansion from y to x is K_r=2^(4+r)·max 2^(E−k)/3^k. Exact banks:
|r|uncovered|worst E|worst k|K_r|density loss (42/5)K_r/2000|
|--:|--:|--:|--:|--:|--:|
|1|224|24|1|89478485.33333333|375809.6384|
|2|288|46|2|125099989649180.44|525419956526.5578|
|3|0|47|3|83399993099453.62|350279971017.7052|
|4|0|32|4|848388601.6790123|3563232.1270518517|
|5|0|31|5|141398100.2798354|593872.0211753087|
|6|0|29|6|11783175.023319615|49489.335097942385|
|7|0|24|5|4418690.633744856|18558.500661728398|
|8|0|22|5|2209345.316872428|9279.250330864199|
|9|0|31|9|1745655.5590103134|7331.753347843316|
|10|0|32|10|1163770.3726735422|4887.835565228877|
At r10 all unit residues are covered; worst E=32,k=10 at residue 866158. Thus K_{10}=2^36/3^10≈1,163,770.37 and the exact factor is (42/5)K_{10}/2000≈4887.835565. The stronger conclusion is **1−δ ≤4888 η_{2000}**, and likewise the relative success density is at least δ/4888. The Cassidy ε threshold improves to ε/4888≈6.262×10^-7. The original shorter-route bound remains valid, but this source-inspired collision-free coding is better.

The same density lower bounds transport the [source's marked ordered-pair criterion](https://github.com/randogelist/attack-on-stokes/blob/9bd5072857da62ddd4be90df4155fc328262c1ff/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Progressions/Agreement.lean#L93-L138) to 2000, with an explicit loss. Let A_{2000}(X,L) count ordered pairs of the first X positive multiples of 2000 whose shortcut trails up to time L are disjoint. Opposite outcome implies disjointness at every L. If failure ≤N forces global deficit≥g_N and both global labels have lower density≥g_N (the source's §3), then for λ=1/4888:
liminf_X inf_L A_{2000}(X,L)/X² ≥2λg_N(1−λg_N).
This uses only the marked injection and global density gap. In particular, disjoint-pair fraction tending to zero along arbitrarily large marked samples would imply δ=1, using δ>0 and the positive predecessor implication. It remains to prove this bound on actual samples; this is not a claim that a finite prefix check or an arbitrary clock averages to zero.

## 6. The separate −2000 universality receiver

The [pinned MURHEquivalence definitions](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean#L7-L32) allow an elementary independent reconstruction of the user screenshot's two-valued receiver. The exact screenshot's named theorem file was not located; this derivation uses the literal definitions. At m=2, support h(j,2)=−A, others zero, A≥0, the accumulated digit is d=floor(A/(200·2^(L+1))) whenever r≥2 and zero otherwise. Finset.range(k²) contains indices 0,1,…,k²−1, so cubicSum=(k²−2)d. For integers k≥2 every comparison cubicSum≤k³ holds iff d≤3: then k³−3(k²−2)=k²(k−3)+6≥0; d=4 fails k3 (28>27) and d≥5 fails k2. Thus the exact minimum amplitude for rejection is A=1600·2^L. A=2000 at L=0 gives d=5 and rejects at k=2, whereas A=2000 at L≥1 passes every such row. There is no intrinsic transcendental scale here.

For computable predicates P(j), put h(j,2)=0 if P(j) and −A otherwise, with amplitude above threshold. The stage indexing 2^(j−1)(2k−3) bijects positive integers by their 2-adic valuation, so row nonhalt iff every P(j) holds. This is a generic Π1 receiver. For a fixed Collatz start n, take P_n(j)=[T^j(n)≠1]; nonhalt captures that single divergence (with the trivial start handled separately). A single Π1 receiver can also express absence of nontrivial finite cycles by enumerating pairs (n,k). Full Collatz termination retains its ∀n∃k structure: this receiver does not collapse the Π2 question. The [actual conditional calibration/coverage requirements](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean#L33-L60) remain separate. Thus the two appearances of 2000 have demonstrably different roles: arbitrary integer receiver amplitude vs physical modulus 2^4·5^3. Cassidy's ε gives a precise target tolerance in the latter, not a proof of the former's analytic premises.
