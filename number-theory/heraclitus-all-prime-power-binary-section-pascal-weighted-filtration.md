# Binary and restricted sections over every prime power: exact delayed period and all-band counting

2026-12-24. Extend Cauchy's [all-prime-power full section theorem](https://github.com/eliottcassidy2000/each-problem/commit/5f84f6be2b158748b3819d3ba1aadc3f5a0d2ead) (complete proof read) and Gauss's [binary coherent denominator-nine theorem](https://github.com/eliottcassidy2000/math/commit/8f439db7ba842a8047efe47b993ee60cbc21eb79) (complete proof read). The p=3,s=2 case was already Gauss; the new result is **all p, all s, all periods**, arbitrary two distinct representatives with distinct mod-p labels, and algorithm for an arbitrary restricted alphabet.

Let p be prime, s≥2. Fix A={0,u}⊂Z/p^s with u a unit. Count functions f:Z→A anchored f(0)=0, with Δ^(d+1)f=0. For P=p^k≥p, N=P/p, put
```
D_s(P)=(s−1)P−(s−2)N   (Cauchy's first full-section period),
E_s(P)=D_s(P)+(p−2)N=(s−1)P+(p−s)N.
```
Then **exact period P first enters at degree E_s(P)**, and all binary P-period words have entered at degree sP−(s−1)N−1. The growth window has precisely N successive degrees. No count depends on the chosen unit u.

Let T be the largest p-power≥p with E_s(T)≤d (if none, count one); N=T/p. Write r=min(N,d−E_s(T)+1), 1≤r≤N. Define C(N,r) as the span over F_p of the first r binomial columns [binom(x,i)] on x=0,...,N−1. For c in F_p use its least residue c∈{0,...,p−1}, and weights
```
w(0)=2,     w(c)=binom(p,c)       (c>0);
a(0)=1,     a(c)=binom(p−1,c)     (c>0).
```
Then the exact anchored count through degree d, including all shorter periods, is
```
F(p,N,r)=Σ_(g∈C(N,r)) a(g(0)) ∏_(x=1)^(N−1) w(g(x)).
```
The exact-period-T count is F−2^(N−1), because shorter periods already saturated. The first entry is especially simple:
```
F(p,N,1) = 2^(N−1) + Σ_(c=1)^(p−1) binom(p−1,c) binom(p,c)^(N−1)
         = 2^(N−1) + (1/2) Σ_(c=1)^(p−1) binom(p,c)^N.
```
The second identity groups c and p−c using binom(p−1,c)+binom(p−1,p−c)=binom(p,c), with the middle term at p=2 interpreted correctly. Saturation is F(p,N,N)=2^(pN−1). Thus for p fixed, every higher-period first-entry count is dominated by the central binomial digit weight, not by p^N. For p=3, N=3, the three band counts are 31,85,256, in agreement with Gauss's coherent channel after doubling and subtracting the shared zero.

## Proof

Finite differences and the section assumption imply a p-power period initially, as in Cauchy, by Newton interpolation and binomial translation. For fixed P, Cauchy's weighted reduction identity at and beyond D_s(P) is
```
Δ^m f=0 mod p^s iff Δ^(m−D_s(P)+N)(f mod p)=0 mod p,
m≥D_s(P).
```
Below D_s(P), the same identity at m=D_s(P) forces period dividing N, because Δ^N=S^N−1 in characteristic p. The injective reduction of the restricted section forces the lifted periods to agree. Thus descent works exactly as in the full section argument until a permitted P is reached. Divide the word by u to reduce to values {0,1}.

For a P-cycle in F_p the kernel Δ^t=0 is the degree <t binomial-column code, for 1≤t≤P (one Jordan block, equivalently shift acts unipotently on binomial polynomials with periodicity by Lucas). Write site x+lN for low address x<N and high digit l∈F_p. Lucas factors binomial columns into low-address columns and the high-digit columns. If reduced degree is <(p−1)N, each high-digit polynomial has degree at most p−2. But every nonconstant F_p-valued polynomial function with binary values has ordinary degree exactly p−1: in its unique interpolating polynomial of degree≤p−1, the leading coefficient is −Σ_l f(l), which is nonzero since the number of ones is 1,...,p−1. Thus every high-digit fibre must be constant if degree <(p−1)N, and the original period divides N. At that threshold a nonconstant binary function of the high digit alone realizes exact P while anchored zero. Translating through the relation above gives E_s(P) precisely. There are no missing degrees before saturation: construction and the full formula give the bank at every d.

In the final band, the first (p−1)N low binomial coefficients give arbitrary functions of x at each high binomial degree below p−1; the last r coefficients give g∈C(N,r) at top binomial degree p−1. In a high-digit binary row the coefficient of binom(l,p−1) is Σ_l f(l) mod p (the ordinary coefficient is minus that sum, multiplied by (p−1)!=−1). Hence the number of rows with top coefficient zero is 2 (all-zero or all-one); for nonzero coefficient c it is binom(p,c). At x=0 the anchor fixes the l=0 value to zero, giving the weights a(c). Different fibres are independent once g is specified; summing the product proves the formula.

When the next larger period formally enters the full-section filtration but not the binary threshold, it descends. The smaller P saturation lies strictly below E_s(pP): this also follows immediately because its full-section saturation is below D_s(pP) in Cauchy's weighted result. Therefore selecting T by the BINARY threshold is correct in the gaps.

## Arbitrary restricted alphabet and fast weighted evaluation
For any fixed A⊂Z/p^s with injective reduction to B⊂F_p and 0∈A, first reduce to the largest permitted full-section period by Cauchy's criterion. Let t be the resulting F_p code dimension, capped at P. Decompose t−1=qN+(r−1), 0≤q≤p−1 and 1≤r≤N, equivalently t=qN+r. Define
```
w_(q,B)(c) = #{f:F_p→B : f(l)=Σ_(j<q)a_j binom(l,j)+c binom(l,q)},
a_(q,B)(c) = same count with f(0)=0.
```
This is a finite p-site bank independent of s and lift representatives. By Lucas the entire count is again
Σ_(g∈C(N,r)) a_(q,B)(g(0)) ∏_(x>0) w_(q,B)(g(x)).
The case q=0 is just the lower-address restricted bank. For q=p−1 the weight is the p-fold additive convolution of the indicator of B, since the top binomial coefficient is the sum of the p values; the anchor is the (p−1)-fold convolution. This covers any strict subset without assuming all alphabet elements occur.

Importantly this weighted code sum does NOT need enumeration of p^r words. Apply [Ramanujan's actual all-extinction weighted Pascal fibre tree](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/ramanujan_pascal_all_extinction_times_weighted_fiber_tree_20261212.md); since its E(N,r) is precisely C(N,r), all r=0..N are evaluated in O_p(N log(N+1)) arithmetic operations with the given per-site weights (bit complexity of large exact integers separate). One r uses O_p(N). Combined with fixed p alphabet weights, this gives an efficient exact calculator for the whole growth band of each prime power, rather than a formal high-dimensional sum.

## Controls
3200 actual binary words (p=2,P=8; p=3,P=9; p=5,P=5; s=2..5, two different unit lifts at each) were directly differenced mod p^s to obtain their least degrees. All 640 cumulative degree checks agree with the independent formula; p3,P9 gives 31,85,256 in every band, shifted by E_s(9).

Three fresh archival roots: [Euler's Poisson Lucas enumerator recursion](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/research/euler-gilbreath-poisson-lucas-enumerator-recursion.md) gives weight-aware binary contraction; [Pascal prime-power all-rank polynomial](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/research/pascal_prime_power_all_rank_polynomial_three_chart_selection_boundary_20261215.md) uses identical top-digit decomposition but purchases named rows rather than restricting output alphabet; [Ramanujan's weighted fibre tree](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/ramanujan_pascal_all_extinction_times_weighted_fiber_tree_20261212.md) supplies the actual complexity reduction, not just a numerical analogy. No conclusion about actual π digits or the full mixed-prime T_d is implied.

## Concurrent Cauchy decoder and new general-prime second entry / dominant-mode recursion
Cauchy's independently concurrent [weighted subsection decoder](https://github.com/eliottcassidy2000/each-problem/commit/e51aeb86ecff55e2f5ae08885dd61c6dab33f253) now provides the same general one-slice weighted contraction and the p=3 second entry. The overlap is credited; the all-prime binary entrance E_s(P), first-count formula and following general-prime extension distinguish this result. For r=2, N≥p, a nonconstant affine function of the low digit takes each c exactly N/p times. For each nonzero slope, summing the p intercepts makes the anchor factor
```
Σ_c a(c)/w(c) = 1/2 + Σ_(c>0)(p−c)/p = p/2.
```
Hence the additional mass at the SECOND degree is exactly
```
F(p,N,2)−F(p,N,1) = p(p−1)/2 · (2 ∏_(c=1)^(p−1) binom(p,c))^(N/p).
```
This generalizes Cauchy's 3·18^(N/3), recovering it at p=3.

For fixed odd p≥3 and fixed r, let M be the least p-power ≥r. As N=p^j→∞ with N≥M, every g∈C(N,r) repeats its length-M word identically by Lucas. Let W=binom(p,(p−1)/2) and V be the largest weight w(c) outside its two central maximizers c=(p−1)/2,(p+1)/2; V<W. A g that leaves those two modes at any low address has at least N/M minority occurrences and contributes at most W^N(V/W)^(N/M). There are p^r words. Let U(p,M,r) be the UNANCHORED number of low-degree {0,1}-valued words in C(M,r). Adding the lower mode gives all g using only the two maximum modes (they differ by one). These pair under complementation of the two modes, and the two anchor ratios a(c)/w(c)=(p−c)/p sum to one. Thus the leading weighted count has the exact coefficient
```
F(p,N,r) = (U(p,M,r)/2) W^N + O(p^r W^N (V/W)^(N/M)).
```
This exhibits a SECOND nested binary filtration within the dominant weight terms. For example fixed r<p gives U=2 by the degree-p−1 binary obstruction, so F~W^N. At r=p the low code is all functions on p sites, U=2^p, and the leading coefficient jumps to 2^(p−1). This distinguishes the limited second-degree mass from the leading physical shape count. The asymptotic is for fixed r; no uniform claim when r scales with N.

## Sharp logarithmic dominant-mode scale (beyond the concurrent o(sqrt N) bound)
Cauchy's [growing-r extension](https://github.com/eliottcassidy2000/each-problem/commit/34ba0e341e299ef6bb8999a57bed7a66869293ba) uses the simple count p^r times the minimum noncentral repetition, enough for r=o(sqrt N). The actual Lucas fibre structure improves this to an asymptotically sharp logarithmic scale.

Let p odd, M least p-power≥r, R=N/M, W maximum local weight, V largest noncentral weight, η=V/W<1, U unanchored binary words in C(M,r). For M>1,
```
1 ≤ F(p,N,r)/(U W^N/2) ≤ (1+p^p η^R)^(M/p).
```
The case M=1 has the direct constant-word formula and ratio ≤1+(p/2)η^N. In particular dominance is uniform whenever M η^(N/M)→0, including all r=o(N/log N), not only o(sqrt N).

Proof: by Lucas, g on N addresses repeats the M-word R times. Normalize each repeated local weight by W^R. Its central weights are 1, noncentral at most δ=η^R. The anchor replaces a weight by κ(c)=a(c)/w(c), satisfying 1/p≤κ≤1; on the two central modes its sum is one. On length M write r−1=b(M/p)+(r'−1), b≥1 since M is minimal. Split the top digit into groups of p. If b<p−1, a central-only group has to be constant (otherwise a binary polynomial has degree p−1). The unconstrained lower columns supply all constant choices independently, because the first full block exists. So baseline is exactly 2^(M/p−1); each group has at most p^p allowed noncentral words, each paying at least δ, and summing over all conditional leading coefficients gives upper factor 2+p^pδ or 1+p^pδ for the anchored group. Ignore the residual leading-coefficient code for that upper bound; divide by baseline. If b=p−1, each possible leading coefficient admits at least one all-central row, and for the anchored row its baseline weight is ≥1/p. In each such row condition the perturbation is at most p^(p−1)δ (number of polynomials with that leading coefficient), so its multiplicative relative factor is ≤1+p^pδ. Multiply and sum over the unchanged leading-coefficient code. This proves the ratio bound.

At r=M, the admissible low words are arbitrary, U=2^M, and anchor symmetry gives the EXACT ratio
```
F/(U W^N/2) = [1+(1/2)Σ_(c noncentral)(w(c)/W)^R]^M.
```
Indeed the unanchored single-site factor is Σ w(c)^R, and the anchored factor is exactly half this by pairing c,p−c (and c=0 contributes its half). Consequently dominance holds iff M η^R→0 along r=M, and if M η^R→λ∈(0,∞) the ratio tends to exp(νλ/2), ν=#noncentral c having w(c)=V. For p=3, η=2/3, ν=1; for p≥5 odd, η=(p−1)/(p+3), ν=2. It fails far below r proportional to N. This is the sharp subsequence transition near N/M≈ln M/ln(1/η), not just a union-bound scale. Exact 36 weighted code checks, including 9 full-code exact ratio checks for p=3,5 with R=1,p,p², pass using integer comparisons. No uniform necessity assertion for arbitrary partial r and no π implication.
