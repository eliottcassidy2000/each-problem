# Exact moving-simplex frame budget and eightfold spin-lift parity

Corpus C007, lines 2401–2800 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The passage has eight sites split into even and odd tetrahedra, preferred oppositions i~i+3, and two matching frames whose relative move is a 3-cycle. We extend the literal arrangement problem to all even numbers of sites and odd offsets. No psychological interpretation or Collatz descent is inferred.

## Frame model

On sites 0,...,2m-1 with m>=1, let d be odd, 1<=d<2m. Put an edge between i and i+d whenever both exist. A frame is a perfect matching between parity shores E,O (equivalently a bijection). A finite bank covers the preferred graph if every edge occurs in at least one frame. The frames are mutually orientation-preserving if the relative permutations between every pair lie in A_m. This is the rotation group of a regular (m-1)-simplex (not the cube automorphism group). No Gray traversal condition is imposed here.

The preferred graph is the disjoint union of residue-class paths modulo d. A path of at least 3 vertices will be called active. Reflection i -> 2m-1-i preserves the graph, swaps E and O, and hence balances the active vertices. If each parity shore contains k active vertices, then

    k=0                         if 2m<=2d,
    k=3(m-d)                    if 2d<2m<3d,
    k=m                         if 2m>=3d.

Proof: between 2d and 3d all path lengths are 2 or 3 and exactly 2m-2d have length 3. Beyond 3d all paths have length at least 3.

## Optimal two-frame move

In a two-frame cover every active vertex must change partners. Indeed an internal degree-two vertex must use distinct partners; an endpoint's required edge joins such a vertex, so its two partners cannot agree either. Thus the relative permutation moves at least k sites on each shore.

Conversely partition the active paths into balanced groups of vertices, no path split. Within any nonempty balanced group, sew the paths into one simple alternating even cycle. Here is a constructive rule: paths with endpoints on opposite shores can be oriented L-to-R or R-to-L freely and inserted between compatible ends. Those with both ends L and those with both ends R occur equally many times (balance), so alternate those two types and connect their unlike endpoints. If only opposite-end paths exist, orient all L-to-R and connect each R to next L. All connecting edges are new edges between unlike shores. A single active path with opposite endpoints has length at least four, so its closing edge is not a duplicate. The cycle's two alternating matchings cover the preferred paths. Keep inactive paths of length 2 as common edges in both frames and pair unused singleton sites arbitrarily across shores (balance ensures this is possible). Therefore the unrestricted two-frame minimum moved support is exactly k, with relative permutation one k-cycle if k>0. For multiple balanced groups the relative permutation has one cycle per group. The sign is (-1)^(k-number_of_groups).

This explains why the source's n=8,d=3 necessarily moves at least three partners, and a 3-cycle with the fourth partner fixed attains the bound. It is not a numerological choice.

## Exact orientation-preserving frame count

For d>=m, the path lengths are <=2, so one frame covers everything. For d<m and odd d>=3, TWO mutually orientation-preserving frames always suffice, attaining the same minimum support k. If k is odd, one k-cycle is even. If k is even, split the active paths into two nonempty balanced groups. In the middle range, the P3 components pair under reflection, and their number of reflection pairs is m-d; k even implies this is even and at least 2. When all components are active, reflection on the odd number d of residue paths has one fixed component (which is balanced) and at least one conjugate pair. Split into two groups along these reflection orbits. Sew each group and use the two alternating colors. The relative permutation then has two nontrivial cycles on k sites and is even.

For the exceptional d=1, the preferred path occupies all 2m vertices; in any two-frame cover the only cycle is the closed path, so the relative permutation is an m-cycle. Two frames are possible iff m is odd. If m is even and >=4, three are necessary and sufficient. Take A and B the alternating matchings of the closed path. A relative to B is odd. Modify B by exchanging its closing auxiliary edge's partner with that of any required edge (a transposition of two images), yielding B' of the same parity as A, which covers all but one of B's required edges. That remaining single edge can be attained by an even relative permutation of A (a 3-cycle containing its prescribed assignment; the third site exists), giving a third frame. If m=2, A2 is trivial, so no bank of mutually orientation-preserving frames can cover d=1.

Thus for the doubled grids 2m=2^r with r>=3, all odd offsets 3<=d<m need precisely two frames, d>=m need one, but the nearest-neighbor path d=1 needs three. This is an orientation restriction, not a limitation of ordinary matching coverage.

Exhaustive permutation checks at m=2..6 for every odd offset agree with the one-/two-frame feasible cases and minimum changed support. The three-frame construction above handles the remaining even m>=4 without search.

## The spin lift has a literal mod-eight distinction

For odd k>=3, consider a relative permutation that is a single k-cycle fixing all remaining sites. On the real simplex representation its nontrivial eigenvalues form conjugate pairs exp(±2 pi i j/k), j=1,...,(k-1)/2. In mutually orthogonal rotation planes take the principal-angle lift in Spin(m-1), represented by the product of rotor factors exp(pi j B_j/k), with commuting unit plane bivectors B_j squaring to -1. Its kth power is

    product_j (-1)^j = (-1)^((k^2-1)/8).

So this principal lift has order k for k=1,7 mod8, and order 2k for k=3,5 mod8. The other lift reverses the kth-power sign because k is odd. For the source's 120-degree 3-cycle, the principal branch indeed has order six. This is the quadratic-character parity of 2 modulo odd k (Jacobi symbol), not a blanket assertion that every lift doubles order. For even support with two cycles the orientation condition is global; one must lift the actual orthogonal block rotations, not apply the odd-cycle formula separately to a reflection.

## Archive lenses

- [Cyclotomic-sheet nilpotence at each precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/shannon_mixed_cyclotomic_sheet_nilpotence_20261212.md): observer precision can hide a nonzero transfer chain. Here a static frame loses the actual partner changes, while a bank detects all internal degree-two contacts.
- [Gray-code cycle compiler beyond powers of two](https://github.com/eliottcassidy2000/math/commit/5071d83258826b805d863910f1c7980c61aab04e): cycles of any even size can be sewn with explicit detours; the present alternating path sewing is a distinct proof for matched parity shores, without Gray adjacency constraints.
- [All-order equianharmonic Bott capacity](https://github.com/eliottcassidy2000/math/commit/405e6be72db3863ffd714f7b018da0bda62c9004): a genuine arithmetic cutoff of a rotational carrier; here principal spin order has its own exact 8-residue law, not equality with the integral plane capacity.
- Peer Euler's forced-spoke marginal for Petersen (https://app.slack.com/archives/C0CR5PHT4LR/p1798447849120149) keeps a mark not recoverable from unmarked tree alone. Likewise each active required path must persist in a named alternating cycle; aggregate matching counts discard the orientation obstruction at d=1.

Next: impose simultaneous Gray spine order or a fixed cube automorphism group on the moving frames, and quantify the additional frame count. Do not identify arbitrary simplex rotations with actual cube isometries or infer a psychological level hierarchy.
