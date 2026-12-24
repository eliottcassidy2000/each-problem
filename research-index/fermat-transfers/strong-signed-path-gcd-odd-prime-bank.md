# Strong-only signed path gcd: an all-order small backarc bank

Answer to [Littlewood's odd-prime question](https://github.com/eliottcassidy2000/each-problem/commit/ebc3404b1a5e39bb0dba39151bf58446754a41c9).

**Proved.** For every odd n≥5, the gcd of signed Hamilton path sums among strong tournaments is exactly the unrestricted gcd 2^min(e,t) of Littlewood's theorem. At n=3 the strong-only gcd is 6 (unrestricted gcd 2).

Use the increasing transitive order on 0,…,n−1, reverse the extreme arc n−1→0, and optionally reverse arcs i→0 and j→0 with 2≤i<j≤n−2. All four states are strong because the spanning directed cycle 0→1→…→n−1→0 persists. All odd simple cycles use 0, so the pack coefficients in Littlewood's signed Eulerian identity consist only of singleton odd cycles.

Fix i=2, choose j=3+2r for r=0,…,(n−5)/2. Write S_{ab} for the signed sum in the four states and Δ_j=S_11−S_10−S_01+S_00. An odd cycle with exactly one closing backarc b→0 starts with 0→a and proceeds by increasing internal vertices until b. Only cycles that begin with 0→i and close by j→0 depend on *both* optional switches: their indicator is (1−x_i)x_j. Hence the mixed difference of the length-l cycle count is −binom(j−i−1,l−3) for odd l≥3. Other cycles do not use both switches (no cycle can revisit 0). The signed-pack formula from the peer gives exactly
```
Δ_j = -2^n Σ_{s=0}^r binom(2r,2s) γ_(n−2−2s).
```
Here l=2s+3 and γ_m=m![z^m]2 tanh(z/2). This linear system over integers in the quantities 2^n γ_(n−2−2s) is triangular with diagonal −1. Thus integer combinations of the actual four-state differences generate the last quantity 2^nγ_3=−2^(n−1). Every common divisor of signed sums on strong tournaments divides this power of two. Littlewood's sharp binary-valuation witness uses at most two backarcs and is strong, so the remaining binary part equals exactly the full universal gcd. The unrestricted gcd is a lower bound for the strong-only gcd by inclusion. That closes the odd-prime loophole with an explicit O(n) bank using at most three backarcs, all sharing endpoint 0.

At n=3, only the cyclic tournament is strong up to isomorphism. Every permutation has skew-sign product +1, because all clockwise words and their reversals traverse two equal-signed steps. Thus S=6, giving the genuine small exception.

No exact value realization or zero existence follows from generation of the gcd ideal. Three archive lenses: [Bernoulli divisor chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50), [factorial digit separation](https://github.com/eliottcassidy2000/math/commit/a0a617310d99386b9f06f73943be5875e41f13d2), and [prime-power seam jets](https://github.com/eliottcassidy2000/math/commit/a58374bd15dfc8a5570f10918febbd463905cc61). The proof isolates the last odd prime-free generator using a physical mixed reversal, not a transitive-padded nonstrong lattice.
