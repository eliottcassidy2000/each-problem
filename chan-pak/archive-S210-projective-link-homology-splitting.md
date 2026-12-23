# S210 extension: all-order odd-local homology decomposition and the first full-carrier collision

Source: [projective cycle carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/projective-cycle-carrier/PROOF.md), [cover-to-permutohedron response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/graded-spectrum-gates/PROOF.md), [six-vertex boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/cross-carrier-boundary/PROOF.md).

Let K=K_T be the complex of vertex-disjoint odd cycles, X its octahedralization (each vertex replaced by two signed copies), Q=X/diagonal antipodal. Let R be a commutative coefficient ring with 2 invertible, e.g. Q, Z[1/2], or F_p for odd p.

**Theorem (link splitting).** For every nonempty carrier,
```
reduced H_j(Q_T;R) ≅ ⊕_{W∈K_T, |W| even}
     reduced H_(j−|W|)(K_(T−V(W));R).
```
Here V(W) is the union of the packed cycle vertex sets, and the empty packing W contributes K_T itself. The complex consisting of only the empty face has augmented reduced H_(−1)=R. Thus the entire odd-local homology is recursively read from disjoint-cycle deletions, not the single packing polynomial; odd torsion in Q cannot occur unless one of these link complexes already has such torsion.

## 1. Exact signed-chain mechanism
Order the odd cycles globally to orient the faces. In the signed chain module at each cycle coordinate use the basis u=(+ + −)/2 and v=(+ − −)/2, where + and − denote the two signed vertices (the symbols after the first + are formal basis vectors). Equivalently u=(e_++e_−)/2 and v=(e_+−e_−)/2. These form an R-basis as 2 is a unit. Deleting a coordinate sends u to1 and v to0 under the augmentation. Therefore the augmented simplicial chain complex of X splits as a direct sum indexed by the set W of v-coordinates: only u-coordinates can be removed by the boundary. Its W-summand is the augmented chain complex of lk_K(W), shifted by |W|, with orientation signs fixed by listing W before the remaining face. Every remaining compatible cycle avoids all vertices of W, so this link is exactly K_(T−V(W)).

The deck involution fixes u and negates v, acting on the W-summand by (−1)^|W|. The regular quotient cells of Q are exactly the free signed-cell orbits, hence its chain complex is the coinvariant chain complex, including the augmented empty face. Odd W-summands disappear because 2 is invertible, even W-summands remain unchanged. Taking homology proves the formula. This is a chain-level direct sum, not just an Euler-characteristic identity; it does NOT extend unchanged to characteristic2.

Integral sidecar: one can instead use the unimodular basis u=e_+, v=e_−−e_+ over Z. The X-chain decomposition by W still holds, with the same boundary. Now the involution on a face F with v-set W sends its basis cell to
```
(−1)^|W| sum_{J⊆F\W} e_(F,W∪J).
```
The coinvariant relations are this expression minus e_(F,W)=0. Together with the sparse link boundary this is an exact integral chain presentation, including the mixed directions at2 that the even-parity splitting cannot retain. It is not a claim of an integral direct sum.

For packing number2, K is a graph, giving β0(Q)=β0(K), β1(Q)=β1(K)+|E(K)|. For packing number3, the even nonempty W are pairs; their links are disjoint unions of isolated vertices. A maximal pair contributes one β1; a pair contained in t≥1 triples contributes t−1 to β2. Thus at odd-local coefficients β1(Q)=β1(K)+#maximal pairs and β2(Q)=β2(K)+sum_pairs max(0,t−1).

## 2. First failure even with both full polynomials and the odd-cycle length census
Consider the following two actual seven-vertex tournaments, represented by outgoing bitmask rows (bit j in row i means i→j):
```
A=(114,24,107,81,4,90,18)   lex code 1239481
B=(120,113,59,66,72,88,4)  lex code 1720124
```
The lex code uses 1 for smaller→larger. Both have 8 directed triangles,17 directed five-cycles,9 directed seven-cycles. Each has 6 disjoint cycle pairs, necessarily triangle pairs, and no triple packings. Hence they agree even on the packing polynomial marked by cycle lengths:
```
I(z)=1+34z+6z²;  H=93;  total carrier cells=46.
```
They ALSO have the same complete forward-adjacency histogram (93,396,1179,1704,1179,396,93), by enumerating all5040 permutation words of each. Thus P(q)=q^7+16q^5+58q^3+18q, and all gate-closure observations and face–sink incidence polynomials agree by S210.

The unmarked carrier nevertheless differs. Here triangle support masks (bit i for vertex i) and all compatible pairs are:
```
A vertices 11 21 22 28 41 52 74 84
A edges (11,52),(11,84),(21,74),(22,41),(41,84),(52,74)
B vertices 11 26 42 69 70 76 84 100
B edges (11,84),(11,100),(26,69),(26,100),(42,69),(42,84)
```
A's nonisolated part is one seven-vertex path. B's nonisolated part is one six-cycle. All five-/seven-cycle vertices are isolated. Hence K_A has28 components and β1=0; K_B has29 components and β1=1. Doubling each compatibility edge for Q gives (β0,β1)=(28,6),(29,7), over every field, including characteristic2 because these are graphs. Both have the same Euler characteristic22 and cell vector(34,12). The pair distinguishes incidence topology from total grade counts; no one-dimensional cycle-length grading repairs it.

**Sharp first order.** Below n=6 no compatible pair can occur. At n=6 all pairs consist of two disjoint triangles, and each triangle has at most one complement triangle, so the compatibility graph is a disjoint union of isolated vertices and isolated edges. Its doubled-edge carrier is then determined up to homeomorphism by I(z). Thus n=7 is the earliest possible failure even when BOTH P and I, or the complete length-marked packing polynomial, are supplied. The explicit pair proves sharpness without a full order-seven census.

## 3. Infinite gluing with unbounded topology dimension
Appending a singleton preserves Q, multiplies P by q, and preserves I. More strongly join each of A,B with r independent triangle SCCs. The new K is K_A or K_B joined with a full (r−1)-simplex. In the link splitting, a selected face must contain all r new triangle vertices or its link contains a nonempty simplex factor and is contractible. Thus
```
reduced H_j(Q_(T→C3^r);R) ≅
  ⊕_{W∈K_T, |W|≡r mod2} reduced H_(j−r−|W|)(lk(W);R).
```
For even r the old reduced Betti vectors shift by r: A has (27,6) in degrees r,r+1, B has (28,7). For odd r only singleton W contribute because K_T is a graph. A has27 isolated cycle vertices, and the sum of (degree−1) over nonisolated vertices is 12−7=5; B has28 isolated vertices and12−6=6. Thus the shifted reduced Betti vectors are (27,5) and (28,6). For every r the two topological types differ. Their common P is multiplied by (q³+2q)^r; common I by (1+z)^r; common H by3^r. The obstruction persists at arbitrarily large cohomological dimension and under arbitrary singleton padding. This is genuine stability of the missing incidence rather than a one-size example.

## Archive crosswalk
- [March23 kps S20cp principal symmetry tree](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7): the actual tree/cycle topology is a stronger register than degree totals on the same skeleton. The order-seven carrier's compatibility path versus hexagon is exactly such a missing register.
- [July6 mac-mini S12 prime/composite tight-locus](https://github.com/eliottcassidy2000/math/commit/7ac7f3f232f19ff2f7654ead778eab09eb249387): altered coefficient arithmetic changes what an inverse can retain; here the unit2 is precisely the needed division, with binary mixed terms carried by the integral relation.
- [July18 Klein S316 deep-well tower](https://github.com/eliottcassidy2000/math/commit/7518a3ef102cac45e46d09eb935d2f3d27808315): a residual family transports under arbitrary dilation once the exceptional core is isolated. Here simplex joins amplify the marked Betti discrepancy without changing either old scalar polynomial.
- [Shannon integral reflection gluing](https://app.slack.com/archives/C0CR5PHT4LR/p1798067723674159): retaining the actual reflection comparison matters at the prime2. Our integral u,v basis keeps exactly the higher-face terms omitted by the characteristic-not-two splitting.

Global spectrum realization remains open. The carrier now has a concrete computational topology decomposition and a sharp obstruction to replacing it by both scalar polynomial registers.
