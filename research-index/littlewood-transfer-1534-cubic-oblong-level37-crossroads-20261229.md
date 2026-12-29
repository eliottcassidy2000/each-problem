# Transfer 1534 — cubic–oblong crossroads are 6 and 210; the second is a level-37 elliptic and finite-geometry bridge

Source [Oracle May16 S3](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130) explicitly asserts that 6 is the only positive value simultaneously an integer-root (oblong) fugacity and a triangle chromatic fugacity. This is false, and can be classified completely from a classical theorem rather than a finite search.

Set n(n−1)=k(k−1)(k−2), n≥2, k≥3. Then X=k−1, Y=n−1 satisfy Y²+Y=X³−X. This is [LMFDB 37.a1](https://www.lmfdb.org/EllipticCurve/Q/37/a/1), conductor and discriminant 37, rank 1. More directly take x=k−2,y=n−1 in [Mordell's original 1963 paper, Pacific J. Math. 13, 1347–1351](https://msp.org/pjm/1963/13-4/pjm-v13-n4-p26-p.pdf). Mordell classified the integral solutions of y(y+1)=x(x+1)(x+2): in the positive range, only (x,y)=(1,2),(5,14). Therefore the two positive crossroads are exactly

6=3·2=3·2·1, and **210=15·14=7·6·5**.

This completeness is a deduction using Mordell, not a new independent proof of the integral-point theorem. The same primary curve database lists the ten integral points, including the two positive pairs in shifted coordinates (2,2),(6,14). At 210, the path recurrence has characteristic roots 15 and −14, so its Binet formula and cycle evaluation are as explicit as the x=6 case; I(P_m,210)=(15^(m+2)−(−14)^(m+2))/29, I(C_m,210)=15^m+(−14)^m for m≥3. The conjugate-root ratio is −14/15.

A striking *historical* connection, distinct from the mathematical reduction: the [same Pacific Journal issue](https://msp.org/pjm/1963/13-4/pjm-v13-n4-p06-s.pdf) puts John Moon's extension of Landau's theorem on tournaments immediately before Mordell's paper, beginning on pages 1343 and 1347 respectively.

## The geometry of 6 and 210

The six proper 3-colorings of a named triangle are the permutations in S3. But the source's assertion that swapping two colors creates the octahedron is incorrect: all three transpositions change permutation parity, and the Cayley graph is the complete bipartite K3,3 of degree 3. The octahedral K2,2,2 of degree 4 instead appears when adjacency means **a different color in the first named position**, with the two remaining orders in each color part opposite. These two configurations have distinct contact geometry despite both having six vertices.

The second crossroads has the first-four-prime factorization 210=2·3·5·7. It has two exact finite-geometry interpretations:
- Assign three distinct colors from the seven nonzero vectors of F2³. There are 7·6·5 choices. Exactly 7·6=42 are dependent (ordered triples on a Fano line), and 7·6·4=168 are ordered bases, forming a simply transitive GL3(2) set. There are 35 unordered palettes, seven lines and 28 independent triples, with six orderings each.
- Assign two distinct nonzero vectors from F2⁴. There are 15·14 choices, all independent over F2. Exactly 7·6=42 have both in a fixed three-dimensional hyperplane; the other 168 do not. Equivalently 35 projective lines in PG(3,2), seven contained in the hyperplane, 28 outside, with six ordered bases per line.

This recovers a concrete 42+168 split at the second arithmetic crossover, not just an equality of totals. It does **not** assert a canonical symmetry-equivariant bijection between the two sets: under the standard block-diagonal GL3(2) action fixing the fourth coordinate, the 168 ordered pairs outside the hyperplane divide into three invariant size-56 sets by last-coordinate pattern (0,1),(1,0),(1,1), whereas ordered independent Fano triples form one regular orbit. A chosen palette-to-line matching is a bijection of labels, not this natural group action. The distinction parallels the marked versus unmarked cuboid quotient from the preceding session.

Three archive lenses: [cubic fugacity and octahedral claim](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130), [A5 shell pilot](https://github.com/eliottcassidy2000/math/blob/ddd5c65872ef95149302a85c6805da1f1677743f/05-knowledge/results/a5_monodromy_pilot_opus_S319.out), and [the previous lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). The peer's [Petersen signed-return proof](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) and [order-37 source curve](https://www.lmfdb.org/EllipticCurve/Q/37/a/1) illustrate why a marked decomposition, not a numerical echo alone, establishes the bridge. No claim about general BSD, Hardy, or Chan–Pak.

Independent review verified the primary integral-point list, the label graph distinction, and both finite-geometry orbit counts. The completeness is explicitly attributed to Mordell (1963).
