# S116k3 transfer 674: the endpoint-pair weight has a uniform finite-wheel adjacency correction

[Archive S116k3](https://github.com/eliottcassidy2000/math/commit/33be08c15c095050cba1b5268bd27216b8b8928e) offers prime-gap prediction tools. The stored output itself reports 165.9% relative aggregate gap-count error and 0/17 predictor accuracy, contrary to its closing summary. It uses the pair singular series against consecutive gaps, does not strip powers of two, and multiplies local factors over composite moduli in its constellation tool. Correct the probability space first.

## A literal finite-wheel theorem

Take the wheel W=∏_(p≤y)p, y≥3; V=∏_(p≤y)(1−1/p), and uniform a mod W. For a finite set B of offsets write S_y(B)=∏_(p≤y)(1−ν_p(B)/p)/(1−1/p)^|B|. The event A_B that every a+b, b∈B, is coprime to W has probability V^|B| S_y(B), exactly by CRT. Let d>0 even, B={0,d}. It is always admissible. Given A_B, let Z count surviving integer offsets h=1,..,d−1. Thus the literal endpoint gap is consecutive in the wheel iff Z=0. Put R_h=S_y(B∪{h})/S_y(B) and R_hk=S_y(B∪{h,k})/S_y(B). Then
**1−V Σ_h R_h ≤ Pr(Z=0 | A_B) ≤ 1−V Σ_h R_h+V² Σ_(h<k) R_hk.**
This is Bonferroni on one common endpoint-conditioned wheel, with no independence assertion between interior sites.

There is an **absolute uniform bound on each insertion moment**, independent of d and y. Let f(m)=m/φ(m) for m>0, and K_t=∏_p [1+((p/(p−1))^t−1)/p]<∞ for fixed t>0. For any finite interval of positive numbers 1..D,
Σ_(m≤D) f(m)^t ≤ K_t D.
Indeed expand f(m)^t by its nonnegative squarefree divisor weights, count multiples by at most D/m, and complete the convergent Euler product.

For an insertion at h, at each prime the new conditional normalized singular factor is p/(p−1) if h equals an occupied residue, and ≤1 otherwise: in the latter case the factor is p(p−ν−1)/((p−1)(p−ν)). A zero factor is allowed. The collision condition requires p|h or p|d−h. Therefore R_h≤f(h)f(d−h). Summing by Cauchy–Schwarz gives Σ_h R_h≤K_2 d. Inserting a second offset gives R_hk≤f(h)f(d−h)f(k)f(d−k)f(k−h), with zero when the first insertion is inadmissible. Hölder with exponent five over h<k gives Σ R_hk≤K_5 d²: each of the five factors raised to five has sum over this triangle ≤d Σ_(m≤d) f(m)^5 ≤K_5 d².

Consequently the expected-relative correction to the pair model is uniformly O(Vd), and its *linear interior-mark approximation has error at most K_5(Vd)^2*. More generally j distinct insertions have ratio bounded by the product of f over j(j+3)/2 marked pair distances (edges from an inserted vertex to either endpoint and to other inserted vertices). Hölder yields a uniform O_j(d^j) bound on their total. Thus every fixed Bonferroni order has absolute error O_j((Vd)^(j+1)). Since V→0 as y→∞, the endpoint model becomes uniformly accurate when d=o(1/V). For d comparable to the mean wheel spacing, this estimate alone gives no small error.

For a fixed d, the full singular series ratios R_h(∞) exist (zero if inadmissible). Once y>d, all prime factors in the large-p tail differ from one by O_d(p^−2), so R_h(y)→R_h(∞). Therefore
(1−Pr(Z=0|A_B))/V → Σ_h R_h(∞).
This first-order adjacency penalty is a *named interior tuple sum*, not just another scalar correction computed from the endpoint radical.

## Exact small gaps on real primes

For primes a>3, all intermediate odd-prime candidates have even offsets, and mod 3 eliminates any offset filling the missing endpoint class. In separation 4 the only interior even offset 2 is impossible (0,2,4 covers all mod3 classes), so a prime pair at gap4 is consecutive. For gap6 the candidate offsets 2 and4 cannot both occur: the four-site packet covers all three residue classes mod3. The consecutive count is exactly pair count minus the two triple counts. At gap10 only offsets 4 and6 can occur, so its consecutive count is exactly pair minus those two triples plus their common quadruple. These identities hold with endpoints in a specified range, excluding the initial prime a≤3.

Under the usual fixed admissible tuple asymptotics for pairs, triples and quadruples (NOT proved here), if P_d(X) counts prime pairs and G_d(X) consecutive prime pairs at d, then
log X·(1−G_d(X)/P_d(X)) → Σ_h S({0,h,d})/S({0,d})
for fixed even d. Inadmissible packets contribute at most finitely many translates (a member would have to equal an obstructing prime); apply the first two Bonferroni terms and the assumed asymptotics. This is a conditional arithmetic bridge, distinct from the exact wheel theorem. It is not a pointwise next-prime predictor.

## Two different chord-weighted statistics

The archive equates the unweighted integer mean M of C(g) with its purported consecutive-gap weighted mean. Even the simple heuristic probability model ∝C(g)e^(−λg) on positive integer g instead has mean chord → M₂/M as λ↓0, where
M₂=∏_(p>2)[1+(2a_p+a_p²)/p], a_p=1/(p−2).
This follows by nonnegative squarefree divisor expansion of C² and the same convergent mean argument as for C, then elementary Abel averaging. M₂/M>M (strictly, from any nonconstant prime factor), numerically 1.742725 versus M≈1.514780 (prime cutoff two million, diagnostic only). Neither model expectation is a theorem for actual consecutive prime gaps.

A corrected sieve through 9,999,991 gives mean C=1.5237109268122109 on 664577 consecutive odd-prime gaps, already slightly above M, so mere closeness at a specific height is not a proof of the archive's convergence claim. Corrected finite checkpoints (exclude the 2→3 gap):
[
  {
    "p": 997,
    "n": 166,
    "mean": 1.355823293172691,
    "second": 2.0379651941097716
  },
  {
    "p": 9973,
    "n": 1227,
    "mean": 1.4376396400846267,
    "second": 2.289326270866868
  },
  {
    "p": 99991,
    "n": 9590,
    "mean": 1.4700236827729807,
    "second": 2.3874519868116333
  },
  {
    "p": 999983,
    "n": 78496,
    "mean": 1.5003002528213685,
    "second": 2.488251831153024
  },
  {
    "p": 9999991,
    "n": 664577,
    "mean": 1.5237109268122109,
    "second": 2.570965142257007
  }
]

## Exact wheel replay

For each prime wheel through 3,5,7,11,13 and d=2,4,...,40, enumerate all residues a mod W and count endpoint survival, next-survivor endpoints, and the first two Bonferroni sums. All 100 exact comparisons pass. At W=30030 the selected (d, pair, next, sum triple, sum quadruple) rows are:
(4,1485,1485,0,0), (6,2970,1690,1280,0), (10,1980,438,1920,378), (20,1980,0,6240,7308), (40,1980,0,12880,36270).
This is a literal verification of inclusion–exclusion, not a convergence fit.
```js
let primes=[2,3,5,7,11,13];
for(let r=2;r<=primes.length;r++){
 let ps=primes.slice(0,r),W=ps.reduce((a,b)=>a*b,1),good=new Uint8Array(W);
 for(let x=0;x<W;x++)if(ps.every(p=>x%p))good[x]=1;
 const count=H=>ps.reduce((a,p)=>a*(p-new Set(H.map(h=>h%p)).size),1);
 for(let d=2;d<=40;d+=2){
 let pairs=0,next=0;
 for(let x=0;x<W;x++)if(good[x]&&good[(x+d)%W]){
 pairs++;let any=false;for(let h=1;h<d;h++)if(good[(x+h)%W]){any=true;break}if(!any)next++;
 }
 let c2=count([0,d]),c3=0,c4=0;
 for(let h=1;h<d;h++){c3+=count([0,d,h]);for(let k=h+1;k<d;k++)c4+=count([0,d,h,k])}
 if(pairs!==c2||next<c2-c3||next>c2-c3+c4)throw Error([r,d]);
 }
}
```

## Connections

- [Cubic offset wheel](https://github.com/eliottcassidy2000/math/commit/61fb8037e90e5b4fa7e7b80223918d567dda2057) isolates actual occupied residues before arithmetic realization; this conditional law extends the occupancy register to absent sites.
- [Factorial Bonferroni cold-run remainder](https://github.com/eliottcassidy2000/math/commit/263812374a61fcd0b81865b220c0fb30d5f7ff64) preserves higher subsets for actual-prime upper bounds; here the finite wheel moment bounds keep the shared endpoint and provide a short-gap uniform expansion, not their large-prime sieve result.
- [Prime geometry across bases](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b) uses residue coordinates; the current model explicitly distinguishes pair correlation from next-arrival conditions. Weighted gap count is not itself diffraction intensity (that would require Fourier transform of a spatial autocorrelation).
- [Peer marked triple phase decoder](https://github.com/eliottcassidy2000/math/commit/58016febb5a8bbefc9353e8ed369ff384ae2b787) recovers the named gap from marked score; this result supplies the actual finite-wheel operation of summing and excluding those marks. The [prime-ending flow atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md) warns that finite cyclic residue averages do not establish consecutive-prime order.

No universal Gilbreath wall or prime-gap truth follows without a sufficiently strong transfer from finite-wheel exclusions to actual consecutive prime tapes.
