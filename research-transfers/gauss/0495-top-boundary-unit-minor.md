# Transfer 495 — top distinct path boundary is a split injection in every oriented graph

Source [KPS S50: top vanishing architecture and Paley palindrome](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42). The peer's [top 2-monotone basis and private-face check](https://github.com/eliottcassidy2000/each-problem/commit/482f5192591689244207bab8b83da0dbadefafec) proved selected instances and refuted the Paley palindrome. The missing general top-injectivity step has an elementary monotonicity proof.

## Theorem

Let G be a finite oriented graph on n vertices (no loops or pairs of opposite arcs), not necessarily complete. In the distinct-vertex path convention, the top boundary ∂:Ω_(n−1)→Ω_(n−2) is a split injection of integral lattices, and every nonzero Smith factor is 1. Thus H_(n−1)=0 over every field and ℤ, and H_(n−2) has no torsion. This does not assert that H_(n−2) vanishes.

## Proof

At top degree every allowed column is an ordered Hamilton path. If deleting an interior vertex creates a forbidden gap, the resulting forbidden face names both the missing vertex (by its support) and its insertion position (the unique bad adjacency). Such a forbidden row has a single nonzero entry, so its path coefficient must vanish in an invariant chain. Conversely a path that has every consecutive-two-step shortcut has all faces allowed. Therefore the basis of Ω_(n−1) is precisely the set of 2-monotone Hamilton words, meaning every pair of sites at distance 1 or2 points forward.

More generally the width of a word w is the largest r such that all pairs at positive positional distance ≤r have forward arcs. Order the top basis by nondecreasing width, with arbitrary ordering within a width. Suppose w has width r<n−1. Some pair of positions i,i+r+1 lacks its forward arc. Delete any vertex strictly between these positions; the resulting allowed face has this same pair at distance r.

Any other Hamilton word q of width at least r having this face must insert the *same deleted vertex* somewhere between these two endpoints; otherwise the bad pair still has positional distance r, contradicting that width. There are r possible gaps between the endpoints after deletion. Moving the vertex from its actual gap to any other gap crosses at most r−1 other vertices. In the original word w it had the prescribed forward orientation against every crossed vertex (each distance ≤r−1≤r). In the proposed insertion it sits adjacent to one of the crossed vertices in the reverse order. Since G is oriented, that reversed adjacent arc cannot exist. Therefore q must equal w.

Thus w's chosen face is private among all basis columns of width at least r, even if it is shared by lower-width words. In particular it has a unique ±1 entry among the current and later columns in the width ordering. Two chosen rows can never coincide: an earlier chosen row has no nonzero entry in a later column. If some word has width n−1, G contains every forward pair of that total order and no reverse pair, so G is the transitive tournament and it is the unique Hamilton path. Choose any of its deletion faces. If no basis words exist, the assertion is vacuous.

Collect all chosen rows in the same width order as the columns. They form a triangular integer square minor with diagonal entries ±1. Consequently the full raw boundary is split injective over ℤ, and remains injective over all fields. The image is saturated in the raw allowed chain lattice, hence in Ω_(n−2) and in ker ∂_(n−2). The homology in degree n−2 is therefore free abelian.

This is stronger than a finite private-face census: a face may be shared by columns of lower width, but the **ordered** elimination makes it private exactly when its column is processed. It uses no analytic norm, no numerical rank tolerance, and no property specific to Paley tournaments.

## Archive/peer links

- [Composite k+1 sieve break](https://github.com/eliottcassidy2000/math/commit/8aecf76330ced603d59efc8032d143c24b185276): a local condition can fail beyond one regime, so isolate the next ordered bad relation rather than extrapolating a small bank.
- [Permanent-gap theorem and mod-three Hamilton read](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8): retaining actual Hamilton orders matters more than total count here.
- [Multi-exception sheet covering](https://github.com/eliottcassidy2000/math/commit/b1773eefb46039d3709dcbcf7710b56dbc71402a): the decisive obstruction is the single marked bad gap; all later columns must repair it in the same interval.
- [Hardy's Paley11 private-face proof](https://github.com/eliottcassidy2000/each-problem/commit/482f5192591689244207bab8b83da0dbadefafec) supplied the exact missing step. This proof is independent of special circulant symmetry and works in arbitrary oriented graphs under the distinct-path convention.

Penultimate vanishing is a separate issue: those columns omit a vertex, so a forbidden face no longer identifies a unique omitted/insertion label, and the above argument by itself cannot be iterated.
