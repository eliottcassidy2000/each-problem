# S5999: signed and sharp contact order of finite shared-module ratio slopes

Source [finite-bank comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_independent_primes_20261117/FINITE_BANK.md): two fixed homogeneous exteriors read p=Σα_j R_j(B), 7q=Σβ_j R_j(B), where R_j counts ordered nonempty path covers; equal maximal rank r yields rational slope and O(1/n) error. We resolve the full hierarchy of tangency orders, their one-sidedness, and sharpness across actual growing modules (without requiring the two reads to be prime).

**Theorem.** Assume both fixed exteriors have maximal run rank r, with positive α_r,β_r. Put λ=β_r/α_r and c_j=β_j−λα_j. If all c_j=0, the ratio q/p=λ/7 holds identically. Otherwise let t<r be the greatest j with c_j≠0. Uniformly over all n-vertex modules B as n→∞,

    q/p−λ/7 = (c_t/(7α_r)) · (R_t(B)/R_r(B)) (1+O(1/n)).

Thus the ratio approaches the rational slope from exactly one side after a finite uniform height, with rate O(n^(−(r−t))). This improves the rank-one rate whenever several top coefficients match. Furthermore there are sequences of **actual tournament modules** with R_r of factorial magnitude and |q/p−λ/7| of order n^(−(r−t)); hence the exponent is sharp for the architecture. Writing output height P=p, this yields uniform O((log log P/log P)^(r−t)) approach, and the same sharp order on such a sequence.

## Uniform upper and sign

The source splitting inequality R_(j+1)>=((n−j)/j) R_j iterates to

    R_i/R_j <= (j−1)!/(i−1)! · (n−j)!/(n−i)! = O(n^(−(j−i)))

for fixed i<j≤n. All counts are positive by Rédei (allocate any nonempty partition of vertices to path slots). Hence p=α_r R_r(1+O(1/n)) and 7q−λp=c_t R_t(1+O(1/n)), proving the first statement. In particular the sign is eventually sign(c_t) regardless of the module. An explicit sufficient threshold follows by taking n>=2r and making Σ_{j<t}|c_j|·[(t−1)!/(j−1)!](2/n)^(t−j) < |c_t|; this also explains how to compute a uniform height cutoff from the exterior alone.

## Sharpness by a real tournament population, not a fabricated profile

For a uniformly random labeled n-vertex tournament, every ordered permutation cut into j nonempty runs is a candidate for R_j. There are n! binom(n−1,j−1) candidates; each requires exactly n−j independent fair arc directions. Therefore

    E R_j = n! binom(n−1,j−1) / 2^(n−j).

Write d=r−t>=1. Then E R_t/E R_r = (2^(−d)(r−1)!/(t−1)! + o(1)) n^(−d). Let c>0 be a fixed smaller constant so this ratio is >=c n^(−d) eventually. The uniform splitting bound gives R_t/R_r <= C n^(−d) with another fixed constant.

Use the weighted probability on actual modules assigning mass proportional to R_r. Under it the expected ratio R_t/R_r is the ratio of the original expectations, at least c n^(−d). Modules with R_r<ε E_original R_r have total weighted mass <=ε; their contribution to expected ratio is at most Cε n^(−d). Choose ε=c/(4C). Modules with ratio <(c/2)n^(−d) contribute at most (c/2)n^(−d). The two classes cannot exhaust the weighted expectation. Hence at each sufficiently large order there is an actual B having simultaneously R_r>=ε E R_r and R_t/R_r >=(c/2)n^(−d). This supplies the sharp order, with factorial-magnitude R_r. No claim of prime-valued reads on these selected B is made.

For any module, R_j<=n! binom(n−1,j−1) by dropping path constraints, so log p=O(n log n) and n>=Ω(log p/loglog p) for unbounded output. This yields the uniform width bound in p. On the selected modules, the lower expectation bound gives log p=Θ(n log n), hence the same order as a lower bound for the ratio error. QED.

## Consequence for finite banks of pairs

Besides the source's finitely many avoided limiting slopes, every equal-rank bank is now confined eventually to a **one-sided** corridor with a computable first uncanceled coefficient and exact power order. If the required independent prime ratio lies on the wrong side of every applicable slope, no such fixed exterior is possible at sufficiently large heights. If one intentionally matches two or more highest coefficients to tune a smaller correction, the attainable ratio regime shrinks by an additional factor roughly loglog p/log p per canceled coefficient. This remains an obstruction to simultaneous shared-module pairing, not a refutation of the unilateral p OR 7q claim.

Three archive roots: fixed-count SCC rigidity under neutral flips, unimodular induced 163→1841=7·263 pair, normalized two-gate residue q≡3613p mod8640. Cauchy S213's named orphan tariff and Hardy's active port-count law offer complementary examples of why the leading uniform ratio and the subleading marked read must be kept separate. This is an exact asymptotic theorem for fixed physical exterior coefficients, not a prime distribution theorem.
