# Marked Burnside ratio has a computable exponential correction from three-cycles

Source: [S192](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432).

For n vertices, V=Σ_{λ odd}2^o/z_λ and D=Σ_{λ odd}binom(m1,2)2^o/z_λ. Put m=binom(n,2), W=2^m/n!, R=2 binom(n,3)2^{−2n+4}. This R is the relative contribution of permutations with one three-cycle: they lose 2n−4 orientation bits, and there are two cycles per triple. The next support is a five-cycle (loss 4n−12) or two disjoint three-cycles (loss 4n−14). For support s≥7, all nonfixed unordered pair orbits have length at least three, so loss ≥s(2n−s−1)/3. For s≤n/10 this exponentially dominates the n^s count; beyond n/10 the loss is quadratic. Therefore V=W[1+R+O(n^6 2^{−4n})].

One three-cycle loses m−binom(n−3,2)=3n−6 possible fixed arc marks. Thus
 mV−D=W[(3n−6)R+O(n^8 2^{−4n})],
 D/(mV)=1−((3n−6)/m)R+O(n^6 2^{−4n}).
This is a different exponential deficit from simple metagraph degree: the latter is already reduced at scale m·2^{−n+2} by twin flips (even though a twin transposition is not an automorphism). In particular T/(Vm) approaches one at the *three-cycle* scale and cannot estimate the leading simple-edge loss using only the order-1/sqrt(n) fiber fraction. Also V_n/V_{n−1} ∼2^{n−1}/n; this is the true growth rung. The prior metric theorem rules out the linear diameter conjecture at large n; no finite n=8 count is inferred from the asymptotic.
