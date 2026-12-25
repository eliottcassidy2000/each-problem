# Transfer 337 (S137): all odd-pack determinant refinement and equality

Source [S137 global determinant theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md), including weighted vertex-cycle recurrences and the positivity u>|v| for nonempty remainders. Retain the source's OCF credit and weighted hypotheses. Let P=I_odd(1) be the ordinary disjoint odd-cycle packing count, including the empty collection; H=I_odd(2). Write E for the number of directed even cycles, C_proper for all directed nonspanning cycles, u=det(I+A), v=(-1)^n det A, Δ=H-u-|v|.

**Theorem 1.** Every weighted tournament satisfies u≤P≤(H+1)/2. For ordinary tournaments the stronger u≤P−E holds; equality holds iff no directed even cycle is vertex-disjoint from any other directed cycle. In the weighted theorem, equality u=P holds iff no positive-weight even cycle exists, INCLUDING length two. Consequently H≥2u−1, with equality in nonempty orders precisely for a deterministic ordinal join of singleton SCCs and at most one C3.

Proof: root the cycle recurrence at x. Let E_x denote old paths of even vertex count (positive new odd cycles), O_x those of odd count (new even cycles). They are weighted by the products of their arcs including the two through x. With R the remaining induced tournament,
[
 (P-u)(T)= (P-u)(T-x)+\sum_{E_x}w(P-u)(R)+\sum_{O_x}w u(R).
]
This is the exact same determinant sign recurrence as the source, but with odd pack weight one. The empty base P=u=1 and u(R)>0 prove the weighted assertion. Strictness when a positive even cycle exists follows by choosing x in it, since its path summand is strictly positive. Without a positive even cycle, determinant expansion consists only of the odd packs, giving equality directly. The second inequality follows from 2^k≥2 for nonempty packs, with strictness exactly if two positive-weight odd cycles can be disjoint.

For ordinary tournaments u(R)≥1 by source positivity and integral expansion. The same induction gives P−u≥E. If an odd cycle is disjoint from an even cycle, root x on the odd one: its term P−u on the remainder is at least the even-cycle count there, so the inequality is strict. If two even cycles are disjoint, one contains a directed triangle in its vertex support, reducing to the previous case. Conversely if every even cycle meets every other cycle, every determinant collection involving even cycles is a singleton even cycle, so u=P−E. This proves the equality characterization.

Finally any fractional arc yields a positive two-cycle. In a deterministic tournament any strong SCC of order ≥4 has an even cycle (vertex-pancyclicity, cited in the source packet). If two nonsingleton SCCs occur, their directed triangles are disjoint. Hence the stated equality cases for H≥2u−1, and their sufficiency follows from the expansion.

**Theorem 2.** In the ordinary case improve the proper-cycle margin to
[
 \Delta\ge C_{proper}+H-2P+1
 +\sum_{\substack{\Gamma\text{ odd pack}\\|\Gamma|\ge2}}\left(1-\frac{|V(\Gamma)|}{n}\right)
 +\frac{2}{n}\sum_{\substack{D\text{ odd}, F\text{ even}\\V(D)\cap V(F)=\varnothing}} |V(D)|.
]
All terms are explicit marked packing statistics; the last two can be omitted for the simpler integral bound Δ≥Cproper+H−2P+1.

Proof: the source's signed margin identity is nonnegative for both signs, with parent weak gap δ(T−x)=H(T−x)−u(T−x) and terms 2δ(R)+u(R)±v(R) on the odd-cycle paths, u(R)±v(R) on even-cycle paths. Theorem 1 gives δ≥Σ_nonempty odd packs(2^k−1)+E. Thus every cycle avoiding x and proper cycle through x supplies the old unit proper-cycle charge. Each all-odd pack of size k≥2 avoiding x supplies 2^k−1; each containing x supplies 2(2^{k−1}−1)=2^k−2 from its actual remainder. This gives the coefficient 2^k−1−|V(Γ)|/n after averaging x. The part 2^k−2 sums to H−2P+1. Each disjoint odd/even pair with x in the odd cycle contributes an additional 2E(R) term, yielding the final sum by averaging. There is no double charge between the latter term and the all-odd pack contribution. Since the two margins each satisfy the same lower bound, their minimum does too.

This exposes precise higher packing data missing from a simple cycle count, and separates the determinant lower observer from the Hamilton count. It gives no global Hamilton-spectrum result, weighted stability coefficient optimum, or path-homology implication.

## Exact controls

Enumerated all 33,867 labeled ordinary tournaments through six, direct Bareiss determinants and subset odd-pack DP. Every one satisfies all the weaker and strong-margin bounds; no disjoint odd/even pair fits at these orders, so equality u=P−E is exact there. Another 1001 boards, 250 deterministic pseudorandom boards per order7,…,10 and the ordinal C3+strong4 witness, obeyed the full averaged mixed-pair bound and exact equality criterion, with 926 strict weak refinements. In addition 600 dyadic rational weighted boards through seven vertices verified u≤P and H≥2u−1 using scaled integer determinants and exact binary-rational cycle/pack sums. These controls corroborate, not replace, the induction.

Three archive lenses: [six-site odd-cycle polarity](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [Hopf determinant transfer](https://github.com/eliottcassidy2000/math/commit/a10c38083fa0c72d56165cf1a7b9abb613807058), and [physical disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The peer's [one-return full odd-pack polynomial](https://github.com/eliottcassidy2000/each-problem/commit/3a80dca724997bbb1c033b034d30c670f290ed3d) gives an actual family with higher pack moments, whose nonreal roots are no obstacle to this positive evaluation inequality.
