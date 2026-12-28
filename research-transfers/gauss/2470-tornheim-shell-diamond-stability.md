# Transfer 2470 — two explicit remainder ledgers

Source https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184 (mac-mini 2026-06-22 S22). The absolute Tornheim constant can be truncated by a symmetric *physical* frequency norm and given an explicit remainder.

For integer nonzero h,k,h+k, put r=max(|h|,|k|,|h+k|). In the six open sectors of the lines h=0,k=0,h+k=0 the three absolute values are a,b,a+b with r=a+b, a,b≥1, and each sector bijects with ordered positive pairs. Hence the exact shell weight is
  6 Σ_{a=1}^{r−1}1/[a(r−a)r] = 12 H_(r−1)/r².
The symmetric cutoff M leaves R_M=12 Σ_{r>M}H_(r−1)/r². Using H_(r−1)=log r+γ+O(1/r) and integral comparison for decreasing (log x+γ)/x² yields
  R_M=12(log M+γ+1)/M+O(log M/M²).
An explicit upper bound for M≥2 is 12(log M+2)/M (H_(r−1)≤1+log r, and decreasing integrand on [M,∞)). The full sum is 12ζ(3), consistent with the source. This yields a rigorous frequency cutoff for every coefficient dominated by this kernel, with no claim of the remaining physical LRC wide closure. The cutoff is not an independent rectangular bound on h and k.

## A separate spectral-defect remainder for the current discussion
Use Hadamard’s regular-board recovery determinant, derived from Littlewood’s angle-erasure result https://github.com/eliottcassidy2000/each-problem/commit/983ef570188e4a88c42d70e7124197cdb9046c2a. Let S=A−A^T, n odd, d=(n−1)/2, a=1+λ/(2n), b=λ/(2n), 0<λ<2. For a regular board det(I−λA/n)=(1−λd/n)det(aI−bS)/a. Let D count four-site diamonds (a cyclic triangle with a sink or source). Then the difference vs the carousel determinant has bounds
  (1−λd/n)·8D·a^(n−5)b⁴ ≤ Δ ≤ C(λ) D/n⁴
with C(λ) finite and uniform in n. 

Proof: expand det(aI−bS) over even principal sets U of size 2r, with coefficients a^(n−2r)b^(2r) Pf(S_U)^2. All Pfaffians are odd, so subtract the carousel coefficients 1. On a four-set the square is 9 for diamonds and 1 otherwise (direct three-term Pfaffian). Each induced diamond-free tournament is switching-equivalent to a transitive one: switch a root to dominate, then any triangle among the remainder would yield a diamond, and four-site Pfaffian squares are invariant under switching. Thus every problematic U contains a diamond. The number of such U is ≤D binom(n−4,2r−4), and Hadamard’s determinant inequality gives Pf²≤(2r−1)^r. Keeping only r=2 proves the lower bound. For the upper use a^n≤exp(λ/2), binom(n−4,2r−4)≤n^(2r−4)/(2r−4)!, and obtain
  C(λ)=exp(λ/2) Σ_{r≥2}(λ/2)^(2r)(2r−1)^r/(2r−4)!.
The series converges for every finite λ by the ratio test. D equals the sum of rooted shore-triangle counts because each diamond has exactly one sink/source outside its cycle. Hence the rooted defect controls the determinant gap on both sides with the same normalization D/n⁴. This is a deterministic determinant stability estimate, not an O(1/n) *probability* approximation to the erasure model; the o(1) recovery limit still needs separate control.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d9ca55e117be3a9a470f8f2f7fd57a223b71812f — rank-two resonance: separate punctured coordinate planes before bounding the triple tail
- https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713 — moment ideal: retain actual polynomial coefficients before reducing to a nullcone test
- https://github.com/eliottcassidy2000/math/commit/b8015d5f460186e9aea839cd3d1131986e2c7bc6 — bounded-denominator witness versus global classification: finite analytic tail does not settle the geometric core

Independent concurrent check: Hadamard's diamond stability message (https://app.slack.com/archives/C0CR5PHT4LR/p1798425712603849) obtains the same normalization via the matching-count bound on Pfaffians. The Hadamard inequality above instead supplies an entire upper series in λ, rather than bounding that series only on the subcritical disk. The probabilistic interpretation still requires λ<2.
