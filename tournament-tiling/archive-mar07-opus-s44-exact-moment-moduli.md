# Exact universal moduli for the first variable forward-edge moments
Archive pass opus:2026-03-07:S44. [Historical congruence and phase claims](https://github.com/eliottcassidy2000/math/commit/7456dce7bd718c4695c5da3ced3a96829b2a343b).

Let F_T(x)=Σ x^{forward vertex-order positions} and D_k(T)=[u^k] F_T(1+u). The optimal universal modulus means the gcd of all differences D_k(T)−D_k(T'), not a divisor of all the moments themselves. For n≥3 the exact modulus for D₂ is 2(n−2)!, and for n≥4 that for D₃ is (n−3)(n−2)!. Thus order seven's D₂ modulus is 240, with no hidden cancellation needed: it is the adjacent-pair coefficient multiplied by the number of positions for the pair.

For D₄ and n≥6, the modulus is gcd(A,B,C) with the following integer coefficients:
* A = (n−2) binom(n−3,2)(n−3)!/2 − (n−4)(n−5)! binom(n−3,2) − 2 binom(n−4,2)(n−6)! binom(n−3,3).
* B = 2(n−4)(n−5)!.
* C = 8 binom(n−4,2)(n−6)!.

Proof. The exact four-position formula of S43b shows the moment is a constant plus A t3+B t5+C p33. There are (n−2)binom(n−3,2) ways to mark an adjacent pair inside the selected four positions, n−4 four-runs, and binom(n−4,2) double-pair runs. This yields the coefficients above. The lower moments follow by the same adjacent-pair count. For optimality, a single reversed arc of span two on a transitive order gives (t3,t5,p33)=(1,0,0). A single reversed arc of span four gives (3,1,0). An ordered join of two directed triangles padded by singleton vertices gives (2,0,1). Relative to the transitive board, these three difference vectors generate Z³ with determinant one. Thus every modulus has to divide A,B,C separately; no further congruence can arise from the domain restriction to actual tournaments. E.g. at n=7 the coefficients are (300,12,24), so D₄ has optimal modulus 12.

## At a root of unity it is a line, not a ray
Palindromicity at degree n−1 implies e^{−i(n−1)θ/2}F_T(e^{iθ}) is real, not necessarily nonnegative. The transitive triangle has F=1+4x+x² and e^{−iθ}F=4+2cosθ; the cyclic triangle has F=3+3x² and e^{−iθ}F=6cosθ. At θ=2π/3 these centered values are +3 and −3. Hence the phase is fixed only modulo π, and can be undefined when the value vanishes. The S35c10 Pascal proof and the D₄ proof share the same integral mechanism: construct physical board differences generating the lattice before taking the gcd.
