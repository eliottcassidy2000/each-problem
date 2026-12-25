# Mixed signed odd-part Collatz: sharp finite-hole contraction at every depth

Transfer S304, 2026-12-25. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/ARITHMETIC.md) proves for forbidden set {7,21} exact uniform 3-step contraction 253/299 (finite exceptional rung). The following extends the asymptotic contraction profile to arbitrary finite forbidden sets and arbitrary fixed depth L≥3.

Let F⊂positive odd integers be finite; M=max(1,max F). Both signs are allowed: D_s(n)=oddpart(3n+s). A legal path avoids F at every vertex. For n∉F let B_L(n) be the least positive endpoint of a nonempty legal path of ≤L steps (∞ if none). Put
c_L=(3/4)^L if F has no integer coprime to 3, and c_L=2(3/4)^L otherwise.
**Theorem:** limsup_{n→∞, n odd, n∉F} B_L(n)/n=c_L. In fact for c_L n>2^{2L+3}(M+1), B_L(n)≤c_L n+2. This gives decreasing finite-block paths beyond an explicit threshold. It does not assert reachability to 1 when arbitrary small values are forbidden.

## Upper bound: one paid detour

For x odd take favorable sign s≡x mod4, giving an endpoint ≤(3x+1)/4. Every odd-part endpoint is coprime to 3. If F contains only multiples of 3 or is empty, no move is blocked and L favorable steps have upper bound (3/4)^L n+1.

Otherwise follow the same greedy sign unless forbidden, and stop as soon as an allowed endpoint ≤c_L n+2. If a favorable endpoint is a hole h∈F, write x=(h2^a+ε)/3 with ε=−s. As no early stop has occurred, x>c_L n+2, so a>2L+3 (the weaker a≥2L+3 suffices). Take the opposite sign, obtaining y=h2^{a−1}+ε=(3x+ε)/2. It is legal since it exceeds M. Every following step up to remaining depth L−1 stays in forms h3^r2^b+ε with b≥3; the favorable sign is ε and division is exactly by 4, the unfavorable sign is −ε and division by 2. Thus the favorable choices after this detour are large enough to avoid all holes until stop: whenever the current value exceeds c_L n+2 the next is >(3c_L n+5)/4>M. This uses the literal high exponent, rather than treating favorable signs as independent.

The procedure has at most one detour charged a slope 3/2 and additive error 1/2, every other step slope ≤3/4 and additive error 1/4. L steps therefore have slope ≤2(3/4)^L and additive budget at most 2: prior favorable error ≤1, the detour updates to ≤2, and later favorable steps preserve that bound. If the procedure stops before L, its endpoint already satisfies the desired inequality.

## Lower bound: infinite forced rails

Suppose h∈F is coprime to 3. For arbitrarily large a≥2L+3 choose ε=±1 so n=(h2^a+ε)/3 is integral. Its favorable step is forbidden; the opposite gives h2^{a−1}+ε. In this high rail, every later legal sign stays of the form h3^r2^b+ε, with b decreasing by 1 or 2. Up to L steps all these vertices exceed M once a is sufficiently large. The minimum at each length uses only favorable signs after the forced first move, and the minimum over all nonempty lengths ≤L is at L. Exactly
B_L(n)=h3^{L−1}2^{a−2L+1}+ε=c_L n+(1−c_L/3)ε.
This proves the asymptotic sharpness despite the arbitrary extra finite holes. At L=3 the coefficient is 27/32 and offset 23ε/32, reconciling the source's 253/299 exceptional sharp finite constant.

If F has no 3-free hole, use n=2^a+ε with large a. All branches remain in forms 3^r2^b+ε, and greedily taking favorable signs at every step is minimal. Then B_L(n)=(3/4)^L n+[1−(3/4)^L]ε. Hence the smaller coefficient is sharp as well.

## Exact replay

For F={7,21}, {1,5,11,29}, {3,9,15}, {17,19,125}, and empty, depths 3..8, use literal BFS through both signs. For each (F,L) checked 40 start values just above the explicit threshold and 12 high-exponent sharp-rail values (a from 2L+3 through 2L+14). All 1,560 checks passed. Integer comparisons use denominator 4^L; no floating rounding.

## Cross-archive lenses

- [7/21 cuboid floor](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c): residue channels distinguish holes, but here their impact depends on the actual odd-part codomain; 21 cannot be entered at all. No claimed new cuboid characterization of tournament existence.
- [Reverse-Markov max-gap audit](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): do not mistake mean descent for worst-case control. The exact forced-rail witness proves the limsup rather than a density heuristic.
- [Near-resonance cancellation versus count](https://github.com/eliottcassidy2000/math/commit/021cc0c50435caf6e5eb4f76ed9668a65f21bb0f): distinct sign choices can share the same offset but pay different exponent costs. The restricted high rail is explicitly optimized; no Mertens or LRC implication.
- Peer [same-tail first-drop transfer](https://github.com/eliottcassidy2000/each-problem/commit/a40f75590392fb6063541a94b9a82220ea795727) works on ordinary shortcut paths in conditional density; this finite-hole control instead permits both signs, so its deterministic worst-case proof does not supply ordinary descent.

Open: a tournament realization of the mixed-signed macro with a renewable marked interface. Triangle-module peeling never changes the 3-free part, and neither this nor the physical one-generation ternary fork supplies that construction.
