# Corpus 98 — exact pentagonal syndrome distance for diameter-two Moore graphs

Transcript lines 42580–43150 establishes that pentagons generate the binary cycle space. We strengthen this to a rooted integral basis, an exact minimum syndrome distance, and a second weight bound, valid for a hypothetical degree-57 Moore graph as well as the known examples.

Let G be a diameter-two Moore graph of degree d≥2, n=d²+1, girth five. For binary edge label x define the full pentagon syndrome s(x) indexed by every actual pentagon C, with coordinate Σ_(e∈C)x_e mod2. Cut equivalent x give the same syndrome. Let W(x) be its Hamming weight and let m(x) be the minimum number of labelled edges in its cut coset.

**Rooted basis and exact identity.** At any root v the BFS tree contains v, its d neighbors and all d(d−1) distinct leaves, with one unique parent for each leaf. Every edge outside the tree joins leaves on different branches (otherwise it creates a triangle or square or duplicates a length-two path). Thus each non-tree edge closes a unique rooted pentagon, and every root-containing pentagon arises this way. These fundamental cycles are an integral basis of the cycle lattice. Gauge x by switching so tree labels vanish. The support of this gauge is exactly the nonzero pentagons through the root. If W_v denotes this count, then W_v≥m(x) and Σ_v W_v=5W. In particular
 W≥nm/5.
The kernel of the syndrome is precisely the cut space; the image has dimension |E|−n+1.

**Local overlap.** Every adjacent pair of edges lies in exactly d−1 pentagons: for path u-v-w choose a neighbor z of w distinct from v, then the unique length-two path z→u completes a pentagon. Girth five ensures all its vertices distinct. Consequently an edge lies in exactly L=(d−1)² pentagons. A pair of disjoint edges belongs to at most one pentagon: a pentagon containing both needs at least one connector between endpoints, and two connectors would form a triangle or square; the remaining length-two closure is unique.

**Theorem.** The minimum nonzero syndrome weight is exactly (d−1)². For d≥3 the minimum words are precisely the single-edge syndrome classes, all distinct. At d=2 the syndrome is one bit.

Proof: a single edge has the stated weight. For any nonzero coset choose a minimum support of m edges. Summing incidence over all pentagons and subtracting twice the number of pairs present in each pentagon is a lower bound for its odd-indicator (k−2 binom(k,2)≤[k odd] for every integer k≥0). Thus
 W≥m(d−1)²−m(m−1)(d−1).
For d≥6, m=2,3,4 gives strictly more than L; m≥5 gives W≥n>L by the rooted inequality. For d=4, m≥3 gives W≥3n/5>L, while m=2 is strict by the overlap bound; for d=5 use m≥4 or m=2,3. For d=3, m≥3 gives W≥6>4. If m=2 and the edges are adjacent, switching the degree-three cut at their common vertex replaces them by the third incident edge, contradicting minimality; disjoint edges give W≥2L−2=6. Thus in every d≥3 equality requires m=1. Distinct single-edge classes have nonzero pair syndrome by the overlap counts. This proof uses neither an automorphism group nor global random assumptions.

**Second weight.** At d=7 or d=57 (and more generally d≥12), the second distinct nonzero syndrome weight is exactly 2(d−1)(d−2), attained by two adjacent edges. At d=7 the rooted bound covers m≥6; for m=3,4,5 the overlap lower bound gives respectively 72,72,60. A two-edge support has this second weight precisely when its edges meet. At d≥12 the rooted bound excludes all m≥10 below or at the second weight. For 3≤m≤9 the overlap bound is strictly larger than 2(d−1)(d−2), since its difference is (m−2)(d−1)(d−m−2)>0. Thus all second-weight words there are precisely adjacent-edge supports. Their syndromes are distinct: their symmetric difference, if nonzero, has ≤4 edges and the direct overlap bound is strictly positive. Their number is n·binom(d,2). We make no exact second-word multiplicity claim for d=7.

For hypothetical Moore-57, the distance and second weight are **3136 and 6160**. The minimum-word and second-word counts are 92625 and 5187000, respectively. The full pentagon bank can therefore correct 1567 erroneous pentagon parity reports (nearest syndrome decoding) and detect 3135; this is a code guarantee rather than an efficient decoder or graph-existence proof. For Hoffman–Singleton the distance is 36 and correction budget17. For Petersen, full enumeration of its six rooted chord bits gives 1+15z⁴+32z⁶+15z⁸+z¹², which independently checks the first weight. The pentagon itself has 1+z.

Three archive lenses:
- [Moore root voting](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/05-knowledge/results/moore_even_odd_pentagon_20261202/ROOT-VOTES.md) retains the actual radial-tree marks.
- [Projective pentagon torsion](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/research/erdos-crypto-cycle-000172-projective-pentagon-torsion.md) illustrates literal basis rows versus field rank only.
- [Petersen seven-point seam error code](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/research/m05-petersen-tournament-seam-code-and-seven-point-torsion-repair.md) is a different physical code with a sharp noisy read law.
- [Peer's signed Moore support fence](https://github.com/eliottcassidy2000/each-problem/commit/87ff493367c772af6efffd6410a79c6bc5cdf802) is a vertex-eigenvector code; this new edge-cycle code measures named comparison holonomy, not the eigenspace weight.

Next: constrain the possible syndromes of a genuine Moore-57 transport beyond the first two weights, or seek a small parity bank retaining the same distance. These exact necessary constraints do not establish existence or nonexistence.
