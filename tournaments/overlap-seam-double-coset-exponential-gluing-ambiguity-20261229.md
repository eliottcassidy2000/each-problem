# The overlapping staircase seam is a double-coset gluing problem

Transfer 1246 revisits [Opus S234](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7). Two overlapping named (n−1)-vertex cards and their critical edge do determine the whole named orientation. Two unmarked class labels do not. The lost datum is exactly a double coset when the deleted endpoints themselves are retained as marks. We exhibit exponential ambiguity even with intrinsically identifiable endpoints and a fixed Hamilton spine.

## Marked seam formula
Let C be the overlap tournament, G=Aut(C). Add two named endpoints p,q. Their separate extension cards are the orientation stars x,y∈{0,1}^{V(C)}, with 1 meaning the endpoint beats that site. Fix their G-orbits (equivalently the two one-point rooted extension types) and the direction of p–q. Let G_x,G_y be their stabilizers in G. The isomorphism classes of glued objects with BOTH endpoints named are in bijection with
`G_x \ G / G_y`.
Indeed we can fix x by applying an overlap isomorphism, then choose g y for the other star. The remaining identifications are precisely left multiplication by G_x and right multiplication by G_y. Conversely each such identified pair gives the same rooted full board. The number of completions is thus the number of orbits of G_x on G/G_y, not the product of two counts of extension classes. If the original card endpoints are not marked, there may also be multiple eligible roots; the formula is applied separately to each compatible marked pair.

For a fixed physical overlap, before modding out by any isomorphism and without a fixed spine, there are exactly 2^(2|C|+1) completions. On the fixed Hamilton spine p→C-path→q, two endpoint-star entries are forced; there are 2^(2|C|−1)=2^(2n−5) possible completions. The two overlapping sub-staircases indeed share the middle staircase plus one critical bit; the correct total cell count is binom(n−1,2), not binom(n,2).

## Exponential unmarked ambiguity on one fixed spine
For integer r≥1 let L=4r+1 (odd). Take an overlap C that is the ordered join of:
- a regular cyclic tournament D on L sites;
- r successive directed triangles C_i;
- a regular cyclic tournament E on L sites.

All cross arcs follow the written order. Fix a Hamilton path within each component and concatenate them. On both large components, p beats every site and q loses to every site. In each triangle p beats exactly ONE named vertex (the same choice throughout the construction), and q beats exactly ONE vertex, freely chosen. Fix p→q. The result has a common directed Hamilton spine starting at p, traversing the fixed overlap path, and ending at q; the longest-range critical bit is the same. The two endpoint-deleted unmarked cards are constant across all 3^r choices: T−q is fixed; in T−p independent triangle rotations identify every q-star. The overlap is identical.

Nevertheless the glued tournaments are pairwise nonisomorphic even UNMARKED and even after converse merging. The two added sites are the unique maximum and minimum score vertices: d(p)=2L+r+1, d(q)=r. In D the largest score is at most (L−1)/2+L+3r+1, strictly below p because L=4r+1; d(v)≥L+1 for a triangle site and ≤L+3r+1, hence also strictly between the endpoints. In E the minimum is (L−1)/2+1>r. So any isomorphism preserves p and q and their overlap. The intrinsic ordered SCCs of the overlap prevent permuting the r triangle blocks. An automorphism fixing p's chosen vertex fixes each C_i pointwise. Thus q's relative position in every triangle is invariant, giving exactly 3^r pairwise distinct completions in this bank. Under converse the maximum becomes n−1−r=2L+2r+1, different from 2L+r+1, so there are no additional converse identifications.

The total order n=2L+3r+2=11r+4. Thus the same two unmarked cards, the same unmarked overlap, the same critical bit and even the existence of a common named spine allow at least 3^((n−4)/11) different merged classes. This is an actual exponential lower bound, not a failure inferred from an isomorphism-count ratio. In double-coset language each triangle contributes a free relative C3 phase; the two separate rooted stars have forgotten this phase.

## The critical arc does not decide Hamiltonicity
If the spine edge q→p is oriented backwards, its addition closes that PARTICULAR Hamilton path to a Hamilton cycle. The opposite orientation does not imply that the tournament has no Hamilton cycle; other Hamilton cycles may exist. In the family above p→q is fixed but the board is still strong: p reaches D (and every triangle/E through D); D reaches q (because q loses to D) and q reaches at least one triangle vertex, while some triangle vertex beats p, so q reaches p. All overlap components can reach p or q using their internal paths and outgoing order (E beats q). Hence every vertex can reach every other via p and q, and Camion's theorem gives a Hamilton cycle. In particular the claimed critical-bit determination and the transitive-seed height jump 2^(n−2) cannot be lifted unconditionally.

The correct reconstruction from two named overlap cards is free gluing of orientations; forgetting the overlap alignment is not faithful. This is a scoped structural obstruction, not a claim about an arbitrary three-card deletion reconstruction scheme.
