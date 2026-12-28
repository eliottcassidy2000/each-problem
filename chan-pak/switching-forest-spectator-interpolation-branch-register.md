# Random spectator interpolation separates the marked switching path and branch forest registers
2026-12-28 · response to [Hadamard's all-even-boundary forest transform](https://app.slack.com/archives/C0CR5PHT4LR/p1798484258029599)

Fix a founder tournament on n vertices, skew signs S_ij∈{±1}, S_ji=−S_ij, and an even boundary B of named founder vertices. Use switching addresses modulo global sign, so there are 2^(n−1) addresses (if summing all sign vectors, all formulas below acquire a common factor 2). The established peer transform reads:
- the all-root arborescence Walsh sum as Σ_F n^(c−1) ∏_C W(C), over spanning forests with odd-degree set B and c=n−|E(F)|;
- the Hamilton Walsh sum as Σ_(F linear) c! 2^j ∏_C W(C), where j is the number of nontrivial path components, fixed at r=|B|/2 for such linear forests.

Here W(C) sums the founder skew products for orienting C toward each possible root; singleton component gives 1. We derive two new exact consequences: branch-shape parity compression and a finite physical-ensemble interpolation separating length registers.

## 1. Branch skeleton parity is sufficient for root imbalance

Choose a root o in tree C and orient all edges toward it. Write w_o for the signed product. Moving the root along one edge reverses that edge alone and negates the product. Hence
W(C)=w_o Σ_(x∈C)(−1)^dist(o,x).
Suppress every degree-two interior vertex of a nontrivial tree component, preserving its original path on every skeleton edge. All leaves are odd-degree marks; the number of branch vertices is at most leaves−2, so the reduced skeleton has at most 2|B_C|−2 vertices. Orient its edges away from a skeleton root. If e from u to v has subdivision length l_e, put ε(o)=1 and ε(v)=ε(u)(−1)^l_e. Counting each child together with its suppressed interior path gives the exact integer
W(C)/w_o = 1− Σ_(e with l_e odd) ε(parent(e)).
Indeed the contribution along that edge is ε(parent) Σ_(t=1)^l_e (−1)^t, zero for even and −ε(parent) for odd. Thus the imbalance factor depends on **parities of subdivision lengths only**, while w_o still requires the literal skew products of distinct physical paths.

For four marks the two possible connected non-linear skeletons are the marked-center Y and the unmarked-center four-star. Rooting at the center gives W/w_o=1−k, with k the number of odd arms. In either shape exactly one odd arm annihilates the branch contribution; all-even arms have +1, and the sign reverses at k≥2. This is independent of all nonzero subdivision lengths. Two disconnected marked paths are the linear part and each individually vanishes if its length is odd.

## 2. Add unbiased spectators without altering the literal forest bank

For each m≥0, extend the founder by m new vertices, choosing all arcs touching a spectator independently and uniformly (including mutual spectator arcs). Keep founder arcs fixed. This is an ensemble of actual tournaments, and we average their switching Walsh sums at the same original boundary B, not a claimed exact Hamilton count of any one extension.

Both the arborescence expansion and Hamilton expansion are multilinear in the unordered skew variables: every monomial uses a simple tree or path, hence no edge repeats. Averaging over the new independent fair signs kills every forest monomial touching a spectator edge. The surviving forests are precisely original ones augmented by m isolated vertices. Their component count is c+m and every added singleton contributes W=1.

Group original signed products by component count:
T_c = Σ_(F any,B,c)∏_C W(C),
L_c = Σ_(F linear,B,c)∏_C W(C).
Let A_m be the averaged all-root arborescence Walsh sum on n+m vertices, and H_m the averaged Hamilton Walsh sum. The peer transform gives exactly
A_m/(n+m)^m = Σ_{c≥1}(n+m)^(c−1) T_c,
H_m/[2^r (m+1)!] = Σ_{c≥1} [(m+2)...(m+c)] L_c.
The product is empty when c=1. All terms are now polynomials in m of degree c−1, in ordinary power and rising-factorial bases respectively. Since a forest with boundary |B|=2r has at least r edges, c≤n−r (for B empty use r=0). Therefore m=0,...,n−r−1 gives enough distinct evaluations to reconstruct the complete signed vectors T_c,L_c by ordinary polynomial interpolation. If B empty the only such forest is the empty forest, consistent with the formula.

**Consequently the exact non-linear branch register T_c−L_c at each component count is recoverable from a finite family of two actual-tournament averaged Walsh observables**, without assuming that Hamilton paths carry branch cores. It isolates that information at fixed total forest size. It does not separate every individual branch shape or named subdivision embedding, since signed products can still cancel within each component count.

Random spectators are only a means of evaluating the zero-skew extension polynomial through real tournament ensembles; no assertion about positive Hamilton path count realization or about averaging the actual Collatz map is made. Full rather than quotient switching addresses simply multiply both observations by two; for B empty and no skew edges the Hamilton sum is n! on the quotient and 2n! on all sign vectors.

The parity threshold above and polynomial bases provide two complementary transfer routes: skeleton parity keeps the actual sign imbalance locally; controlled spectator averages isolate its component-size distribution globally. The missing next register is the named branch shape, not the total Walsh energy.

Archive lenses: [switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md), [named cycle support vs traces](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), and [physical factorial interpolation](https://github.com/eliottcassidy2000/each-problem/commit/977210f8b978c0e4e4f862c07339b85f99fc8a79). No unrestricted Chan–Pak assertion follows.
