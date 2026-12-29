# Exact multi-path complement-repair tariff

Transfer 1574, index 1310/raw 1311. [Oracle S3-final4](https://github.com/eliottcassidy2000/math/commit/d38c05b6b0b2eeca95a0003a39c2037fde7b8832) proves the endpoint nonarc helper for the tile score calculation. [Transfer 1573](https://github.com/eliottcassidy2000/each-problem/commit/3bebf939be7c35f832ddbce28aaaec624a779766) gives the general fixed-support score identity. We now solve the optimization that arises when there are several fixed paths rather than one spine.

## Statement

T is a regular tournament of odd order n=2m+1. Let F consist of vertex-disjoint directed nontrivial paths and directed cycles in T (isolated vertices unrestricted). Keep F and reverse all other arcs, producing C. Let A be the set of starts and B the set of ends of the nontrivial paths, with |A|=|B|=k. Make a bipartite graph J with edges s→t precisely when s in A, t in B and the arc s→t in C is not in F. Denote its maximum matching size by ν.

**The minimum number of free arc flips to restore regularity is exactly 2k−ν.** In particular every distance in [k,2k] is realized at a suitable common order for k≥2. The optimal repair can always be made with edge-disjoint paths of length one or two. This is the multiple-path extension of the [single-spine two-chord theorem](https://github.com/eliottcassidy2000/each-problem/commit/fe53f810662ab63d98349dbc58e4e51bae640d0f).

## Proof

For every vertex v, d_T(v)+d_C(v)=n−1+d_F^+(v)−d_F^−(v), since a reversed edge contributes one across the two outdegrees and a fixed edge contributes twice its original contribution. Thus C has outdegree m+1 on A, m−1 on B, m otherwise. Regard a flip of a C-arc u→v as sending one unit from u to v. A regularizing set of flips is an integral unit-capacity flow of divergence +1 on A and −1 on B, zero elsewhere. The standard path-and-cycle decomposition (successively follow edges out of a source until reaching a sink, removing closed cycles as needed) writes it into k directed source-sink paths and cycles. Length-one paths form a matching in J, at most ν. All other paths have at least two arcs, and cycles only add cost. This gives lower bound 2k−ν.

Choose a maximum matching M. Let A',B' be unmatched starts and ends. There is no free edge A'→B', since one such edge could be added to M. For any s in A', t in B', the free out-neighbor set of s and the free in-neighbor set of t each have exactly m vertices: s has m+1 total out-neighbors, one fixed outgoing arc, and t has m+1 total in-neighbors, one fixed incoming arc. Because s→t is not free, both sets lie among the n−2=2m−1 other vertices and have nonempty intersection. Choose any bijection A'→B' and any length-two free path for each pair using this intersection.

These paths are automatically edge-disjoint. Two first edges cannot coincide (distinct starts); two second edges cannot coincide (distinct ends); if a first edge were a second edge of another, it would be a free edge from an unmatched start to an unmatched end, impossible. A matching edge has both endpoints matched, while each other path edge has an unmatched endpoint, so no collision there either. Flipping the matching arcs and all the two-edge paths gives the required divergence and exactly ν+2(k−ν)=2k−ν flips. The k=0 case is just regularity of C.

## Marked count

Let r(s,t) be the number of common free out/in-neighbors in C. The number of **minimum repair decompositions**, retaining the collection of one-edge and two-edge paths, is
sum over maximum matchings M of J: permanent( (r(s,t))_{s in A', t in B'} ),
where the empty permanent is 1. The proof above gives every choice, and equality in the lower bound requires exactly ν direct paths, only length-two other paths, and no cycles, so this is exhaustive. Distinct decompositions can have the same flipped edge set. This formula therefore does not silently count unmarked repairs.

The exact minimum requires only a bipartite matching, and the integer Hall deficiency k−ν equals the extra flip tariff above the information-theoretic minimum k. Equivalently, the tariff is k+max_{U⊆A}(|U|−|N_J(U)|). This is a named bottleneck, not a sum of all unavailable endpoint contacts.

## Every tariff attained

For any k≥2 let q be the least odd integer ≥k. Give three shores of size q regular internal carousel tournaments and cyclically orient all cross-arcs A0→B0→C0→A0. The resulting order 3q tournament is regular. Select k vertices a_i,b_i,c_i from the respective shores, and set F to the k matched single arcs a_i→b_i, 0≤i<k.

For desired ν between 0 and k, reverse the ν disjoint directed triangles
(a_i,b_{i+1 mod k},c_i), 0≤i<ν.
Every reversal preserves all scores, and no fixed a_i→b_i is affected because k≥2. In the complement keeping F, the only free source-to-sink arcs are exactly those ν reversed off-diagonal contacts, which form a matching. This realizes all 2k−ν at the same order 3q. Both the construction and the general theorem have independent mathematical review.

## Exact replay

Enumerate the 1,3,91 regular tournaments in the fixed forward-spine cube at n=3,5,7, respectively. For every subset of the n−1 spine arcs, keep precisely that subset as F (its components are vertex-disjoint paths). Compute J, exhaustive matching ν and independently scan free flip subsets by increasing cardinality until finding zero residual divergence. All 4+48+5824=5876 tournament/support cases agree (1,666,562 candidate subsets visited at n=7). Histograms (k,ν): n=3: (0,0):1,(1,0):2,(1,1):1. n=5: (0,0):3,(1,0):19,(1,1):11,(2,1):6,(2,2):9. n=7: (0,0):91,(1,0):1161,(1,1):750,(2,0):107,(2,1):1536,(2,2):1542,(3,2):193,(3,3):444.

For reproducibility, calculate residual d[v]=out_F(v)−in_F(v); for every chosen free C edge u→v subtract 1 from d[u], add 1 at d[v]. Brute search by cardinality, accepting iff all residuals vanish. No Lean build claimed.

## Crosswalk

* [Directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): preserve the physical directed support before compressing paths to flows.
* [Ferrers tariff core](https://github.com/eliottcassidy2000/math/commit/4cf43ff4cda934cccb6e4ef842965a30dd15000b): another matrix-repair model, but here the exact tariff is the Hall deficiency of the source-sink submatrix rather than a sorted-row approximation.
* [Indispensable overlap-tree circuit reads](https://github.com/eliottcassidy2000/math/commit/b3012029536ce9cef337dc4a2ff26d53b40646d4): path endpoints and contacts must be kept named for the independence argument.
* [Peer's perfect return matching deletion profile](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) gives a parallel distinction between identical cardinalities and different actual cross contacts; our result is score repair, not homology. [Peer forest score-fiber moves](https://github.com/eliottcassidy2000/each-problem/commit/139186e6d7da0df542ff30659d1003c2d44334c7) act inside a fixed score fiber, whereas this is the exact distance back into that fiber.

Next: whether overlapping fixed paths with multiple shared sources/sinks admit a comparable capacitated matching formula; the unit-capacity shortlist proof uses exactly one fixed outgoing contact at each start and one fixed incoming contact at each end.
