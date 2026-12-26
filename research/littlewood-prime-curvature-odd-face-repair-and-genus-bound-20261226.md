# Odd-prime curvature near the flat wall: local extrema and a global repair gap

Archive pass 808/index544, [Opus March 16 S90bv](https://github.com/eliottcassidy2000/math/commit/47ae95e46f9ee0df78b6a0a9a7002c6a7a165253). The source's pure p-gon expression 6/p−1 measures the deficit in units of π when three equal Euclidean regular p-gons meet. The normalized curvature in units of 2π is half that. The shift p−6 being prime is just the definition of a prime pair at distance six, not a proof such pairs persist. Its saved computation also aborts when converting a Fraction to a dict. The new result is about mixed odd-prime face-size triples and the obstruction to gluing locally closest-flat vertices.

## 1. Complete nearest-flat local law

For a cubic polygonal map write κ(p,q,r)=1/p+1/q+1/r−1/2, where p≤q≤r are odd primes. No such triple gives zero: the sum has odd denominator, whereas 1/2 does not. The smallest positive κ is 1/1722, uniquely at (3,7,41); the negative closest to zero is −1/1806, uniquely at (3,7,43). The second closest negative is −5/1974 at (3,7,47).

Proof by complete case split:
- p≥7: sum≤3/7, gap negative ≥1/14.
- p=5,q≥7: sum≤1/5+2/7, gap negative ≥1/70. For p=q=5, r=5 or7 positive with gap ≥3/70; r≥11 negative gap ≥1/110.
- p=3,q=3 or5: gap positive >1/6 or1/30 respectively.
- p=3,q≥13: sum≤1/3+2/13, gap negative ≥1/78.
- p=3,q=11: r=11 or13 positive, least 1/858 at 13; r≥17 negative with absolute gap ≥19/1122.
- p=3,q=7: κ=1/r−1/42, which is strictly decreasing. The nearest primes on each side are 41,43, and the next on the negative side is 47.

Thus the archived 6→42→1806 Sylvester/Bernoulli chain acquires a literal extremal geometric reading, with 41 and 43 flanking the even residual 42. This is local combinatorial curvature for face-size triples, not an existence theorem for a Euclidean polygon gluing with every vertex of that type. Exact integer cross multiplication checked all 142,880 sorted odd-prime triples through 499 (201 positive, no zero).

## 2. The odd-face parity obstruction

Assume a closed connected cubic cellular map, simple face boundaries, each edge with two distinct incident faces, and three distinct incident face occurrences at a vertex. Work with **face sizes**, not just unnamed real angles. Fix three distinct odd sizes p,q,r; a vertex is good if its incident-face multiset is exactly {p,q,r}, otherwise bad. Denote their counts by G and B.

For every odd p-face with all vertices good, the sizes of its neighboring faces across successive edges would alternate q,r: impossible at odd length. Indeed the obstruction has a quantitative form:
G≤(p−1)B.

Proof: each good vertex belongs to exactly one p-face. On each p-face having any good vertices, assign one unit per good vertex to the bad corners adjacent along the boundary to at least one good corner, sharing equally across those corners. There is at least one by the alternation obstruction. If just one such bad corner exists, there is exactly one bad corner total (a cycle with a nonempty proper consecutive bad segment of length ≥2 has at least two boundary corners). That bad corner has exactly one incident p-face: both edges on the p-face are adjacent to good corners, so their other faces have sizes q or r, not p. Its charge is p−1. Otherwise there are at least two recipients and at most p−2 good corners, so each charge is at most (p−2)/2. A bad vertex with one incident p-face can receive at most p−1, with two at most p−2 (neither can be the sole recipient), and with three cannot be adjacent along a p-face to a good corner because all its edge-neighboring faces have size p. Thus total charge ≤(p−1)B. In particular, distinct prime triples cannot occur everywhere. For the two nearest-flat triples p=3 already forces ≥one third bad vertices.

## 3. A second parity obstruction from the nontriangle faces

Now p=3 and assume every nontriangle face is odd. Let B_j count bad vertices with exactly j incident triangular faces, j=0,1,2,3. Specializing the previous charging proof more tightly gives
G≤2B₁+B₂.
A triangle with two good corners charges 2 to a bad vertex incident with exactly one triangle. A triangle with one good corner charges 1/2 each to the other two corners. A vertex with two triangles can receive at most one unit; zero or three receive none.

At a vertex with precisely one incident triangle, each nontriangle face has one adjacent edge shared with a triangle and one not shared with a triangle. If an odd face q or r had only such corners, its boundary would alternate these two edge labels, impossible. Thus every q- or r-face needs a vertex having zero or at least two incident triangles. At most 3B₀+B₂ such incidences exist among nontriangle faces. There are at least G/q q-faces and G/r r-faces, counting good incidences. With R=1/q+1/r, this implies
3B₀+B₂≥RG.
Combine:
B≥G/2+B₀+B₂/2+B₃≥G(1/2+R/3).
Hence G/V≤1/(3/2+R/3).

For (3,7,43) this is 1806/2809=1806/53²≈0.64293343. This improves the 2/3 ceiling from triangle alternation alone. It is an upper bound, not an attained optimum.

If the only permitted face sizes are 3,q,r, a stronger incidence inequality follows, since every good vertex contributes R to F_q+F_r and a bad vertex contributes at least (3−j)/r. Consequently
(3−3/r)B₀+(1−1/r)B₂−(2/r)B₁≥RG.
Using 2B₁+B₂≥G gives (3−3/r)B₀+B₂≥(R+1/r)G, so
B/G≥1/2+(R+1/r)/(3−3/r),
G/V≤1/[3/2+(R+1/r)/(3−3/r)].
This yields 147/230 at (3,7,43) and 168/263 at (3,7,41). All bounds are necessary, not constructive. The graph can have any allowed genus.

## 4. Global negative-curvature tariff

If every vertex has negative curvature and all face sizes are odd primes, then every good (3,7,43) vertex contributes −1/1806 and every other vertex contributes at most −5/1974 by section 1. By section 3 the near-flat vertices occupy at most 1806/2809 of the map. Hence
−χ/V≥(1806/2809)(1/1806)+(1003/2809)(5/1974)
=6989/(1974·2809).
Indeed sum κ=F−V/2=V−E+F=χ by cubicity and face incidence counting. For a closed orientable surface of genus g this proves
V≤(1974·2809/6989)(2g−2)≈793.38475(2g−2).
The naive local closest-flat bound would be 1806(2g−2); the parity-aware bound more than halves it. This is not a bound for arbitrary maps mixing positive and negative curvature, not a hyperbolic metric existence assertion, and not a new absolute bound on Fermat primes. A natural next problem is the sharp linear-programming tariff allowing negative triples of all types and their two-colored edge compatibilities.

## Archive cross-links

- [Sylvester–Mersenne lossless](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/sylvester-mersenne-lossless.md) gives the reciprocal sequence 1/2,1/6,1/42,1/1806; here 1806 is exactly the nearest negative residual of an odd-prime cubic triple.
- [41/42/43 atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md) gives independent arithmetic meaning to 1806, not a reason a uniform near-flat map should exist.
- [Tetrahedral-face XOR / Petersen pentagon books](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/tetrahedral-face-xor-petersen-pentagon-books.md) keeps a cycle's boundary parity rather than just the aggregate. Here odd face flags force defects even when each local angle is legal.
- Compare the [peer's exact named ternary tiling law](https://github.com/eliottcassidy2000/each-problem/commit/c708eebc1d3ff4c986a70fd18662bdc32361fd47): a local three-label tile has a global character constraint. Our odd cycles likewise obstruct a simultaneous three-face flag, but the actual proof is the incidence charge above, not an analogy.

No proof of Pollock, five Fermat primes, or unrestricted Chan–Pak is claimed. The next useful target is a constructive or stronger dual bound on the minimum bad-corner fraction.
