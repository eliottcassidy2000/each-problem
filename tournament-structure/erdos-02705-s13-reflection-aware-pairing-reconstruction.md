# Transfer 423 — S13: exact reflection-aware pairing reconstruction

Source: [kind-pasteur 2026-07-01 S13](https://github.com/eliottcassidy2000/math/commit/931d1054c88992579ac0c0449bb903c4e1275d7b), chronological index 2705. Its finite swap census does not count multiplicity-even repairs or establish an all-order nonrigidity theorem. Here we count the actual degree-data relaxation, retaining the reflection and complement actions.

## Exact orbit-level fiber

On the fixed Hamilton spine the free bit cells have reflection s and bit-complement c. The involutions commute; c and cs are fixed-point-free because a reflection-fixed cell exists for n>=3. The converse-merged vertex label is unchanged by s. The blue part consists of the s-fixed elements, with c pairing them. Every remaining s-orbit has two elements and c pairs distinct such orbits: if c took an element to its s-image, cs would fix it. Each black pair of orbits thus contributes **two** parallel edges, including the loop case.

Let b_i denote the blue degree and k_i the black degree (loops count twice). For any alternative involution c' commuting with the same s, with both c' and c's fixed-point-free, the possible blue multigraphs are exactly all nonnegative symmetric edge multiplicities with degree b, and the possible black multigraphs are exactly *twice* the multigraphs with degree k/2. This assertion is for an abstract pairing of the same bucket elements, not for replacing geometric bit-complement by another actual bit-complement. Sufficiency: partition the b_i singleton labels among incident edges or unordered loop pairs, and similarly partition the k_i/2 two-element orbit labels, then match the latter equivariantly, independently in either phase per edge. This construction also shows that the two colors are genuinely independent in this relaxation.

Define the unweighted count
\[
M(d)=[x^d]\prod_i(1-x_i^2)^{-1}\prod_{i<j}(1-x_ix_j)^{-1}.
\]
The exact named-bucket fiber is M(b)M(k/2). If instead counting actual pairings of *named* tilings over a fixed degree matrix E, the blue multiplicity is
\[
\frac{\prod_i b_i!}{\prod_{i<j} E_{ij}!\prod_i 2^{E_{ii}} E_{ii}!},
\]
and the black multiplicity is the same expression with d=k/2 and E=black/2, multiplied by 2^{sum E}; the extra choices commute with s. This is exactly the independent-phase distinction in [Cauchy's global marker fiber](https://github.com/eliottcassidy2000/each-problem/commit/c4fe66604d6897339a30b3f74559e06c2b7921c3): a global marker does not carry the independent bits on separate orbit pairs.

## First reconstruction gap with actual black parity, loop deck and H-pair histogram fixed

Use canon(T) = the lexicographically smallest integer coding upper-triangular directed edges, over all vertex permutations and also converse; a zero bit means reverse arc. At n=5 the following lists are in ascending code order:

|code|H|blue degree|black degree|
|---:|---:|---:|---:|
|0|1|1|0|
|2|3|0|2|
|8|5|0|10|
|9|3|1|0|
|64|9|1|8|
|66|9|3|6|
|72|11|3|8|
|80|15|1|4|
|81|13|3|10|
|200|15|3|0|

Actual black edges, all of multiplicity two: (2,64),(8,81),(8,66),(64,66),(72,72),(8,64),(8,72),(8,80),(72,81),(81,81),(66,80),(64,81).
Replace the two **double** edges (2,64),(8,66) by double edges (2,66),(8,64). The degree at every named bucket, the entire blue graph, parity of each black multiplicity, all existing loops, and even the full color-separated multiset of H endpoint pairs survive. The new graph differs: (8,64) now has multiplicity four. This repairs the weakness of the archived single-edge swap test, even if the entire H-pair histogram is retained. It does not assert that the alternative graph is another actual geometric complement graph.

At n=3,4 the reflection-aware relaxation is unique: blue degree lists (1,1) and (1,3), black half-degree lists () and (1,1). At n=5, the exact named-bucket counts allowing arbitrary loops are M(b)=4941 and M(k/2)=71650, hence 354,022,650 combined possibilities. These are not the number of tournament isomorphism types. With all possible loops forbidden as a separate hypothetical relaxation the two counts are 1266 and 5830; that hypothetical excludes the actual black graph. At orders 3–6 I enumerated every fixed-spine mask (2+8+64+1024=1098), canonically relabeling through every vertex permutation and converse. Thus the first exact count is independent of the older category/degree-only swap census.

A recurrence for the exact coefficient above: select first nonzero coordinate i. Enumerate a loop count l in [0,floor(d_i/2)] and m_ij in [0,d_j] for j>i satisfying 2l+sum_j m_ij=d_i, remove coordinate i and subtract the m_ij. Sum the counts, with M(0)=1. This finite recursion, together with the explicit degree table and edge list, reproduces the claimed count without any labeled-stub overcount.

## Sidecar: half-tiling address VS quotient

[THM-550](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-550-tournament-half-tiling-parity-recurrence.md) gives h=floor((n-1)^2/4). The half-cell word bijectively lifts to a reflection-fixed full word, conjugating bitwise complement. Therefore the **labeled pairing** is isomorphic (2^{h-1} disjoint edges). To obtain the blue multigraph one must additionally carry the bucket map canonicalization on that lifted word. Half-cell counts do not imply a recursive unmarked tournament quotient.

Three independent archive lenses: [two-prime Smith ordering and its caterpillar obstruction](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/gauss_two_prime_height_order_caterpillar_obstruction_20261212.md) distinguishes individual marginal orders from joint edges; [branching junction-tree stable-set obstruction](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/nemenyi-junction-tree-star-stable-set-obstruction.md) explains why keeping singleton feasibility is insufficient; [Lucas interval raw-query costs](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-lucas-interval-exact-raw-query-costs.md) separates a named witness from the parity observer. We retain these as distinct exact analogies, not a proof of Gilbreath or Chan–Pak.

Support lookup/capture: abstract-structures concept index (read-only this run); no optional mirror writes. The source half-fold, parity, and actual H-register distinguish the graph pairing problem from the global-marker theorem.
