# Round tournaments: exact automorphism and self-converse necklace strata (monad S574)

Transfer 1868, [monad-compute S574](https://github.com/eliottcassidy2000/math/commit/21c0a828cfd81e73ae03a74654c259debaedb2b7). Historical direct generation gives 2^(m−1) round d-vectors, with unlabeled counts matching A000016. The standard necklace count is not claimed new to the literature; here we derive the complete automorphism-order and self-converse strata in the same representation.

A tournament is round if some cyclic ordering has each out-neighborhood an initial consecutive segment after the vertex and its in-neighborhood the consecutive segment before it. Let m≥2.

## 1. Literal binary half-circle representation

Fix the first vertex 0 and its oriented circular ordering. In any round order both its outshore and inshore have forced transitive orders: for x before y within the outshore, if y beat x then its outsegment would pass 0 and force y→0, a contradiction. For x before y within the inshore, x beats 0, so its consecutive outsegment wraps through 0 and must contain y first. Hence x→y. Hence internal arcs point forward. These transitive orders are unique and together with the named root recover the round circular order uniquely (up to rotation if root unmarked).

Place the outshore's vertices in the first semicircle after 0, and the antipodes of inshore vertices there too. Their (as yet symbolic) merge order is determined by the cross arcs: outshore x beats inshore y iff the antipode of y precedes x. The cross arcs of any round tournament give a consistent merge, because each x's outsegment sees an initial segment of inshore vertices, and these prefix lengths are nondecreasing as x advances in its shore. To check monotonicity, if x precedes x' but x→y and y→x', then y's consecutive outsegment passing 0 and x' would contain x, contrary to x→y. Thus insert antipodes between consecutive outshore vertices according to these prefix lengths. Both within-shore orders already fixed. The first position is always vertex0. Put bit1 on an actual vertex, bit0 on an antipode. Every length-m binary word beginning1 gives this construction conversely, choosing m distinct ordered points in a semicircle and their translated antipodes so that no two actual vertices are antipodal. The full word has length2m with w_{i+m}=1−w_i. The orientation between actual vertices is by the shorter forward semicircle. Hence there are exactly 2^(m−1) valid labeled cyclic round vectors, and after forgetting root the tournament isomorphism classes correspond exactly to rotation orbits of these length2m antiperiodic binary words.

An automorphism preserves the unique cyclic order, and hence acts as a rotation of the full word (including antipodes). The stabilizer's order equals the automorphism order. Conversely reflection (orientation reversal) gives the converse tournament. No graph-isomorphism approximation or numerical canonicalization is needed.

## 2. Exact automorphism strata

A rotation by r fixes a word iff it has period d=gcd(r,2m). Compatibility with the complementary half requires d not divide m, equivalently d=2e with e|m and m/e odd. Then on a period we have w_{i+e}=1−w_i, giving 2^e choices. Therefore Burnside gives
    A(m) = (1/(2m)) Σ_{k|m, k odd} φ(k) 2^(m/k).
For every e dividing m with m/e odd, the words of *minimal* period2e are repetitions of primitive antiperiodic words of length2e and their tournament automorphism group has order k=m/e. The number of corresponding isomorphism types is
    P(e)=(1/(2e)) Σ_{d|e,d odd} μ(d)2^(e/d).
This follows by Möbius inversion over odd repetitions; a primitive word has exactly2e rotations. No other automorphism orders occur.

## 3. Exact self-converse strata

On the full 2m positions, reflection i↦r−i fixes a complementary word only when r has parity opposite to m. Otherwise 2i≡r−m mod2m has a solution, forcing a bit equal to its complement. For allowed r, on the m antipodal pairs the reflection involution has one fixed pair if m odd and none if m even. Any fixed pair is fixed pointwise rather than swapped (by the excluded congruence). Each orbit permits a free bit choice, giving exactly2^ceil(m/2) fixed words. There are m allowed reflections.

Let B(m) count self-converse unlabeled round types. Standard reflection conversion of Burnside gives B(m)=Σ_reflections Fix/(2m): a rotation orbit invariant under reflection contributes 2m pairs of a word and a fixing reflection, non-invariant ones contribute zero. Therefore
    B(m)=2^(ceil(m/2)−1).
Since a repetition preserves reflection symmetry of the primitive period, the number self-converse of automorphism order k=m/e (odd) is
    P_sc(e)=Σ_{d|e,d odd} μ(d)2^(ceil(e/(2d))−1).
Hence the number of *paired* distinct converse classes in the same stratum is (P(e)−P_sc(e))/2. This is an exact separation of named cyclic symmetry, converse symmetry, and ordinary isomorphism counts, unlike a scalar census.

Examples: at m9, 30 round types have automorphism-order counts (28,1,1) at orders(1,3,9), with self-converse counts(14,1,1). At m12, 172 round types split(170,2) at orders(1,3), and their 32 self-converse types split(30,2). Ordinary A(m)~2^m/(2m), but B(m)/A(m)~m·2^(-floor(m/2)). The ratio decays exponentially, while all round types through m5 are self-converse.

Exact direct word-orbit replay for m2..12 confirms all automorphism and reflection strata. This is a theorem on round tournaments, not full A000568, the boundary-compactified LRC menu, or a proof of LRC. 
