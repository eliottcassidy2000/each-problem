# Transfer 590 S108: all-fugacity anti-succession recurrence

Source read: https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a. The session's proposed identity for D_n(2), a weighted count of permutations avoiding reverse consecutive successions, was unresolved and in fact fails at n=8 (transfer 586, compatible-pair integer Q_8=49752). Its A000255/Hertzsprung connections motivate a uniform recurrence for the entire polynomial D_n(q), rather than evaluation at one fugacity.

Define D_n(q)=Σ_{π∈S_n, no consecutive descending i+1,i}q^{#consecutive ascending i,i+1}. Set u=q−1. Expand each possible adjacency event using forward weight u, reverse weight −1. A marked subset of the n−1 backbone edges decomposes into runs. A run of ℓ≥1 edges may be oriented forward or backward as one block (mixed orientations impossible for a permutation); its total weight is u^ℓ+(−1)^ℓ. An isolated singleton has weight1. After contraction the ordered blocks can be permuted in g! ways, where g=n−#marked edges. Thus, for the ordinary formal generating function D(z)=Σ_{n≥0}D_n(q)z^n,
  D(z)=Σ_{g≥0} g! f(z)^g,
  f(z)= z[1+Σ_{ℓ≥1}(u^ℓ+(−1)^ℓ)z^ℓ]
      = z(1+u z²)/[(1−uz)(1+z)].
This is an exact coefficientwise identity, not a convergent analytic series.

Let N=z+u z³, P=1+(1−u)z−u z², R=N'P−NP'=1+4u z²+2u(1−u)z³−u² z⁴. The formal factorial series G(t)=Σg!t^g satisfies t²G'=(1−t)G−1. Chain rule gives the polynomial differential equation
  P N² D'−R(P−N)D=−P R.
Since R(P−N) has constant term1, coefficient comparison at every n determines D_n from at most seven preceding values, with polynomial coefficients in u and affine dependence on n. Explicitly write L_j=[z^j]PN² and M_j=[z^j]R(P−N). For n≥7:
 D_n=Σ_{j=2}^{8} L_j (n−j+1)D_{n−j+1} −Σ_{j=1}^{7}M_jD_{n−j},
with any negative-index terms zero. For smaller n add [z^n]PR to RHS, with D_0=1. This resolves the archive's stated recurrence gap in all fugacities, including q=1 and q=0.

At q=2 the formula agrees with the earlier exact recurrence; at q=1 f=z/(1+z), reflecting avoidance of reverse successions; at q=0 f=z(1−z)/(1+z), the Hertzsprung no-adjacent-consecutive count. The old grand formula's coefficient shortcut remains false; do not substitute 2(n−2k)^k for the actual even-block numerator.

## Finite-modulus consequence
For integer q and prime power M=p^a, truncate the g bank at any G with M|G! (e.g. G=pa). The rational function D(z) modulo M then has denominator dividing P^{G−1}, and numerator of finite degree. If p∤u, P has invertible leading coefficient modulo M, so the linear recurrence from this denominator is bijective on its finite state space after the numerator transient; thus D_n(q) is eventually periodic mod M. If p|u, the factor (1−uz) is a polynomial unit modulo M because u is nilpotent; only (1+z)^{G−1} remains, again with invertible leading coefficient. Hence every integral fugacity gives eventual periodicity in every modulus (CRT), rather than only the q=2 clock. This does not assert that all moduli share the same minimal period.

Three archive lenses: [S108 audit](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a), [signed overlap runs](https://github.com/eliottcassidy2000/each-problem/commit/3c9cc37783ba987c3ddb828859687040d1f1bcfa), [mixed-precision factorial clock](https://github.com/eliottcassidy2000/each-problem/commit/4214f84cceabe650a342720530c8d64ab6c8cd21). The analogy with HN's proof is precise at the level of retaining named runs before contraction; a scalar approximate moment is not a substitute for the marked block law.

Independent exact replay: direct permutation enumeration for integer q=−2,…,5 and n=0,…,8 (72 cases) matches the recurrence. At q=2, D_0…D_9=1,1,2,8,32,158,928,6350,49752,439670. The archived scalar prediction at n=8 is 49760, eight too high.
