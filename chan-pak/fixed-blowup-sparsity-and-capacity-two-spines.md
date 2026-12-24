# Bounded template size cannot cover a positive-density Hamilton spectrum

This gives a scope limit and a growing-core reduction for the [capacity-two cycle-run compiler](https://github.com/eliottcassidy2000/each-problem/commit/63579f940cdb2b2c2982001a2c9adfff30be4469). Write H for the number of Hamilton paths of a tournament and ν for its maximum number of disjoint directed cycles.

## Fixed templates

For any fixed k-site tournament R, let R(m) be its blowup by transitive modules of positive sizes m_i. Let k_c be the number of sites of R in directed triangles. The number of distinct H values ≤X among these blowups is at most

    max(1,floor(log₂(X−1)))^k_c   (X≥2).

If site i is in a directed triangle, fix one vertex in each of the other two modules. Each odd nonempty subset of module i gives a distinct directed odd cycle by reading that subset in increasing order within its run. There are 2^(m_i−1) such subsets. The odd-cycle packing formula, with the empty packing and weight 2 for one odd cycle, implies H≥1+2^m_i. Thus m_i≤floor(log₂(X−1)) whenever a cyclic site is present.

Conversely a site outside all directed triangles is a singleton strongly connected component. To see this, in a nonsingleton strong component a vertex v with no triangle must have every arc from its in-neighbors to its out-neighbors. Then no out-neighbor can reach v inside the component, a contradiction. Strong components of a tournament are totally ordered; a Hamilton path concatenates their internal Hamilton paths. So changing the size of a singleton component's transitive module does not affect H. If a size may be zero, split into finitely many subtemplates first.

Therefore any finite fixed-template bank misses a density-one set of positive odd counts. No bound on ν is needed for this obstruction. Additional fixed cores can add arithmetic families but cannot close all heights.

## What growing capacity two still allows

In any tournament, removing the at most 3q vertices of a maximum pack of q disjoint directed triangles leaves a transitive spine. The maximum disjoint triangle and cycle counts agree since every directed cycle in a tournament has a directed triangle on a subset of its vertices. In particular capacity two needs at most six off-spine vertices, although the spine's contact word may be arbitrarily long. This is an exact necessary form, not a sufficient test for capacity two.

There is a logarithmic bound on the order of a strong bounded-capacity witness. Let F be the removed set, s=|F|≤3q. Partition the spine by its 2^s possible direction words toward F. In any nonempty class of M vertices, choose a median v in spine order. Strongness gives a triangle at v, which necessarily uses F.
- If both other vertices are in F, every vertex of the class can replace v.
- If one is in F and the other on the spine, all class vertices on the same side of that other spine vertex as v can replace v. There are at least ceil(M/2) by the median choice. The other spine vertex cannot have the same contact word as v, since identical directions to the off-spine vertex preclude a directed triangle.

The replaceable set itself is transitive and has uniform directions to the two fixed witnesses, so every odd nonempty subset again gives an odd cycle. Hence H≥1+2^ceil(M/2), giving

    n ≤ s + 2^(s+1) floor(log₂(H−1)).

For strong capacity two this yields 6+128 floor(log₂(H−1)); the one-vertex case H=1 is separate. Thus the remaining target is a growing word over a bounded alphabet, not a finite bank of fixed run templates. This does not settle the spectrum of growing capacity-two tournaments or Chan–Pak.

## Three archive lenses

- [S145 pooled endpoint carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S145.md) keeps a finite type alphabet without making the physical word length finite.
- [S197 bounded-span witness compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S197.md) gets logarithmic order under a distinct geometric restriction. Here the lemma comes instead from a triangle transversal and a repeat-contact witness.
- [S265 strong-component reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md) motivates discarding singleton SCC multiplicities only after proving the path count is invariant.
