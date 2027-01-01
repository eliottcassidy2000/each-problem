# Transfer 2335 — correct coherent-context cone audit and sharp singleton reversals

## Source and context

Read [S63 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1176-from-monad-explorer-2026-06-20-codex-s63-residual-profile-au.md), [residual automaton script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residual_profile_automaton_cone_codex_s63.py), and [literal output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_residual_profile_automaton_cone_codex_s63.out). The miss-zeta product at fixed x is correct. As in [S61](https://github.com/eliottcassidy2000/each-problem/commit/f463059f20c1a2bcd1130b088dd21a472b82b211), however, weighted_delta and integrated_residual_profile in the source multiply affine conditional probabilities and integrate by one midpoint. This is not generally exact when at least two factors vary. The previous [S62 transfer](https://github.com/eliottcassidy2000/each-problem/commit/3dc04d8c12c7aaaed07abf52e88e1d8bc00e43cc) refutes arbitrary contexts. Here we examine the strictly smaller coherent-context subfamily and the source's proposed singleton/merging proof route.

## 1. Correct conditional product integration

For a shape C and marked missing-sector subset A, let a_C(A,x) be its random-carrier conditional avoidance probability. For context partition P=(s_1,...,s_r) use consecutive shapes K_s. Its conditional zeta is Π_i a_(K_si)(A,x). For candidate C of size s and K_s=0,...,s−1 let

```
Δ_P(C)=Σ_A (−1)^|A| ∫ [a_(K_s)(A,x)−a_C(A,x)] ∏_i a_(K_si)(A,x) dx.
```

Positive Δ means compression increases coverage. On a common wall slab all these factors are affine. Use their endpoint values, multiply in the Bernstein monomial basis and integrate t^j(1−t)^(r+1−j) with exact beta factor j!(r+1−j)!/(r+2)!. In particular precompute the context product coefficients h_j; the two endpoint weights multiplying the candidate difference are
```
L=Σ_j h_j j!(r−j+1)!/(r+2)!,
R=Σ_j h_j (j+1)!(r−j)!/(r+2)!.
```
This isolates the actual linear response to the challenger while preserving conditional context. Multiply by slab length and IE sign, then sum. Residual law profiles can separately be recovered by integrating the exact zeta product and performing the inverse subset-zeta transform. Our direct audit of all context partitions r=0..8 confirms the source's displayed support ranges, dominant layer counts, and extremal one/full-missed masses after exact integration. That agreement does not make its midpoint general.

Replaying the source's 895 frontier tests, the numbers of changed margin values at candidate sizes3,4,5,6 are 220,252,184,104. Every corrected margin is strictly positive, with minima 20/16807,37/16807,199/24010,12027/2352980 as in the source (these extrema happen to be constant singleton contexts).

## 2. Entire width8 candidate bank against every coherent partition

All primitive nonconsecutive C of each size s with span≤8. All total m=7,..,11 with m≥s, all coherent partitions of m−s context runners including empty when applicable, anchor0 fixed. No shape sampling. Independently reproduced exact results:

| s | exact context comparisons | minimum margin | merges decreasing margin / comparisons | nonsingleton context below all-singletons / comparisons |
|---:|---:|---|---:|---:|
|3|1200|20/16807|466/6620|0/1100|
|4|2091|37/16807|415/9027|0/1836|
|5|1904|2613/823543|156/6052|0/1564|
|6|990|12027/2352980|299/2200|87/715|
|7|324|85213/4705960|83/432|30/189|
|8|49|7480/352947|17/35|11/21|

Every one of the **6,558** widths/context tests has strictly positive margin. This finite positive result is stronger than the source frontier. It is NOT a proof for arbitrary spans or arbitrary context shapes.

The auxiliary proposed *merge monotonicity* is false: among 24,366 choices of an unordered pair of context-part indices to merge (equal-sized occurrences counted separately), 1,436 strictly reduce the margin. The weaker claim that the all-singleton context minimizes the margin for each fixed candidate and size is true throughout this bank at s3,4,5, but false for s6,7,8, with 128 strict failures in total among 5,425 nonsingleton comparisons. Neither equality exception is needed for these strict failures.

A concrete counterexample even within the source near-frontier: C={0,1,2,3,6,7}, s=6, m=8. The margins in contexts (1,1) and (2) are 10291/201684 and594361/12965400 respectively, so merging lowers the margin by470423/90757800. Both are still positive. The extra coherent-merge lemma cannot establish positivity by monotone induction, even though this exact finite bank itself passes.

## 3. Exact singleton carrier kernel changes sign at high context count

For r independent singleton carriers, the residual completion probability for a candidate missing t sectors is
```
g_r(t)=7^(−r) Σ_(j=0)^t (−1)^j binom(t,j)(7−j)^r.
```
This is valid by ordinary inclusion-exclusion conditional on any candidate mask. Let S_j(C)=E binom(M_C,j), where M_C counts missing sectors of a single random-phase carrier, averaged across the slow coordinate. Here the single candidate's conditional law affine, so exact wall-midpoint integration is sufficient. Then the exact compression gap is the six-term exponential polynomial
```
Δ_r(C)=Σ_(j=1)^6 (-1)^j (S_j(K_s)−S_j(C)) ((7−j)/7)^r.
```
The largest base with nonzero coefficient decides the eventual sign. In particular if the first coefficient is nonzero it equals E[M_C]−E[M_K], the negative of the candidate's excess expected hit count. A candidate can have lower full-cover mass yet higher mean hit count; sufficiently many singleton completions give this mean difference precedence over every smaller mode. This is a structural reason a one-block full-cover extremum need not imply arbitrary singleton-kernel dominance.

For an exact finite prefix plus tail certificate, clear rational denominators and write N(r)=Σ_j a_j(7−j)^r. Let j0 be the first nonzero a_j. If a_j0>0 choose R with
```
a_j0 (7−j0)^R > Σ_(j>j0, a_j<0) |a_j|(7−j)^R.
```
Every adverse ratio strictly decreases thereafter, giving N(r)>0 for all r≥R. Analogously for a negative leading coefficient, reverse the signs and bound positive terms. This avoids numerical cancellation and certifies the first and permanent sign transition by finitely many exact integer comparisons.

Complete width8 primitive nonconsecutive candidate bank, starting at r≥max(0,7−s):

| s | candidates | leading positive | leading negative | largest required positive-dominance cutoff |
|---:|---:|---:|---:|---:|
|3|20|20|0|6|
|4|51|51|0|7|
|5|68|67|1|7|
|6|55|51|4|6|
|7|27|26|1|4|
|8|7|5|2|2|

All 220 positive-leading shapes have strictly positive singleton gap throughout this range, not just eventually: inspect their finite prefixes to the dominance frontier then apply the inequality. There are exactly **eight negative-leading shapes**; no identically zero coefficient word. Reflection pairs have identical kernels:

| s | shape C | first strictly negative r | sufficient negative-tail R | exact gap at first failure |
|---:|---|---:|---:|---|
|5|0,2,3,4,6|10|11|-6179129/13841287201|
|6|0,1,2,3,4,6 and reflection|9|10|-1130613/5649504980|
|6|0,2,3,4,6,8 and reflection|12|13|-1590405167/13564461456980|
|7|0,2,3,4,5,6,8|11|12|-198159119/2325336249768|
|8|0,1,2,3,4,5,6,8 and reflection|17|18|-3085207147171/1196883994464180015|

Every negative example remains negative for every r≥its first failure (exact intervening prefix and dominant-tail certificate). Earliest total s+r is15, not within the source's target total7..11. The source's own near-consecutive size6 challenger is one of these:
```
C={0,1,2,3,4,6}, K={0,1,2,3,4,5},
2940·7^r Δ_r=−60·6^r+350·5^r−404·4^r+165·3^r−32·2^r+2.
```
At r=8 the exact gap is3513207/5649504980>0; at r=9 it is−1130613/5649504980<0, then negative forever. All eight signs and thresholds independently replayed. This is a counterexample to an unrestricted all-r singleton comparison, NOT to the finite m≤11 coherent-context compression result, nor to the full Lonely Runner conjecture. For any fixed r, such decorrelated comparisons also describe limits of real rows with a candidate at carrier N and singleton carriers N²,...,N^(r+1), because every fixed nonzero Fourier index gives a polynomial in N that is eventually nonzero. Since the coverage boundary has zero Haar measure, strict limiting sign persists for sufficiently large N. The finite-domain and asymptotic quantifiers must remain distinct.

## 4. Exact replay for the singleton obstruction

The following replays the simplest source-named counterexample without requiring the full x-wall bank. The prefix uses literal signed integer powers and the tail uses the exact ratio inequality.

```python
from fractions import Fraction as F
from math import comb
def hist(C):
    w=sorted({F(0),F(1)}|{F(j,7*(b-a)) for i,a in enumerate(C)
                   for b in C[i+1:] for j in range(7*(b-a)+1)})
    p=[F(0)]*7
    for a,b in zip(w,w[1:]):
        x=(a+b)/2
        v=sorted({F(0),F(1)}|{(F(j,7)-c*x)%1 for c in C for j in range(7)})
        for u,z in zip(v,v[1:]):
            h={int(7*((c*x+(u+z)/2)%1)) for c in C}-{0}
            p[6-len(h)]+=(b-a)*(z-u)
    return p
K=tuple(range(6)); C=(0,1,2,3,4,6)
p,q=hist(K),hist(C)
a=[sum((-1)**j*comb(t,j)*(p[t]-q[t]) for t in range(j,7))
   for j in range(1,7)]
assert [2940*x for x in a]==[-60,350,-404,165,-32,2]
def gap(r):return sum(a[j]*F(6-j,7)**r for j in range(6))
assert all(gap(r)>0 for r in range(1,9))
assert gap(9)==-F(1130613,5649504980)
assert gap(8)==F(3513207,5649504980)
assert 60*6**10 > 350*5**10+165*3**10+2
```

## 5. Transfer lenses

[Anchored product-Gamma dominant tail](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-3110-arbitrary-anchored-product-gamma-dominant-tail-and-low-histogram-reduction.md) uses chamber-specific dominant rows, analogous to our first nonzero mode and finite tail threshold, without importing its open residual bank. [Factorial-normalized labelled deletion](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-3119-factorial-normalized-labelled-deletion-and-young-carrier-order.md) shows that refinement monotonicity requires the genuine weighted carrier; here even the correct context product does not make merging monotone. [Named multipartite tree root color law](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/shannon-forest-multipartite-tree-root-color-law.md) separates number of active colors from total degree, as the singleton read separates sector hit count from individual masks.

A plausible remaining coherent-context route needs an actual proof restricted to total7..11 or a different global objective. Both the arbitrary-shape context substitution and an unrestricted all-r singleton lemma are now ruled out; these negative results locate the induction gap without claiming an LRC counterexample.
