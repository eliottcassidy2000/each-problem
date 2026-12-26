# Transfer 1079 — Coprime rounding denominators restore star optimality
Source https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879 (S141, additive/multiplicative coordinate change). Extend 1071's linear coordinate reconstruction to Euclid's literal shared-phase rounding model (peer proof https://github.com/eliottcassidy2000/each-problem/commit/4e7ac655124cd2b5af90c14184b132ee6497a1f0).
Give every reference-oriented edge of K_n a distinct pairwise coprime odd integer denominator d_e≥3. On uniform θ∈[0,1), chord errors are standardized nearest-integer residuals √12(d_e θ−round(d_e θ)). Then *every risk-minimizing tree is a star*, for all n≥3. The best center may depend on denominator assignment. No independence assumption is needed. Contrast with the explicitly correlated noncoprime examples.

For two distinct odd coprime denominators a,b, their standardized covariance is 1/(ab): the Fourier coefficients of the centered sawtooth have alternating signs and magnitude 1/(2π|k|); resonance pairs are multiples of (b,−a), with even a+b and therefore positive product. Sum the squared coefficients to get 1/(12ab) before standardization. Each marginal variance is 1. Put w_e=1/d_e. The chord covariance is I−diag(w_e²)+wwᵀ. For tree T, fundamental cycle columns f_e yield risk
R(T)=tr(FᵀF)−Σ_chords ||f_e||² w_e²+||Σ_chords w_e f_e||².
Since chord rows are distinct, the correction to iid risk is exactly Σ_tree rows[(Σ_cross ±w_e)²−Σ_cross w_e²], with crossing chords only. In particular R(T)≥iid(T)−(n−1)Q with Q=Σ_all edges w_e².

For a star, two distinct fundamental chord paths can share at most one tree edge, and share none if their chord endpoints are disjoint. If chords share a vertex, their inner product may be nonzero only when the star center is outside their union of three sites. Averaging over all n centers therefore bounds the best star's excess risk by ((n−3)/n)(S²−Q), S=Σ_all edges w_e. (Signs can reduce the bound.) Every nonstar tree has at least one internal cut of size a and n−a, both ≥2; summing cut sizes a(n−a) computes the Wiener index. Its iid risk is consequently at least star iid risk+n−3, since every other edge cut has size product≥n−1. We need only show
((n−3)/n)(S²−Q)+(n−1)Q < n−3.

For pairwise coprime odd d_e, when ordered increasingly they are each ≥ the corresponding odd prime. Hence for n=4,...,11 upper bounds on the left side, using the first binom(n,2) odd primes, are respectively .724,1.161,1.592,2.007,2.404,2.782,3.143,3.488 (all strict rational rounding upward). These are < n−3. This small bank can be replayed with rational fractions:
```python
from fractions import Fraction as F
from math import isqrt,comb
p=[i for i in range(3,300,2) if all(i%j for j in range(2,isqrt(i)+1))]
for n in range(4,12):
    w=[F(1,i) for i in p[:comb(n,2)]]
    S=sum(w); Q=sum(x*x for x in w)
    assert F(n-3,n)*(S*S-Q)+(n-1)*Q<n-3
```
For n≥12, distinct odd d≥3 alone imply S≤(1/2)log(n(n−1)+1), by integral comparison of Σ1/(2j+1), and Q≤π²/8−1<1/4. Hence the left side is below B(n)=log²(n(n−1)+1)/4+(n−1)/4. At n=12, log133<4.9 gives B<8.753<9. For real n≥12 its derivative is at most 2log(n)/(n−1)+1/4<1 (use n(n−1)+1≤n², (2n−1)/(n(n−1)+1)<2/(n−1), and decreasing log(n)/(n−1)). This proves the strict inequality for the entire tail. n=3 has only star trees. The proof tolerates arbitrary fixed sign conventions because it bounds absolute pair contributions. The denominator restriction is essential; it is not a theorem about arbitrary common noise.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f6d1c450455a12bf9dc521db2be0a05a93e1cb09 — opus-2026-07-17-S387: close-out -- THM-1190 beat counterconstruction self-defeating (composite beats force non-primitivity) + conservative blocker count 0/150 + equality claim retracted + THM-1175 amended + 2 scripts + HYP-7730 + session log
- https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039 — opus-2026-03-15-S90: Marathon session close — infrastructure + THM-220 proof finalized
- https://github.com/eliottcassidy2000/math/commit/2b30be9915bed68d9572d56ce7f151d05f6235f3 — opus-2026-03-21-S95: Lie algebra analysis + Grand Trichotomy honest assessment
The beat primitivity result motivates the precise gcd assumption; the theorem close-out distinguishes structural and numerical certificates; the Lie Casimir counterexample is another warning against replacing named correlations with a scalar. Multiplicative denominator structure here has an actual log-scale cost bound.
