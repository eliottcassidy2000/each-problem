# S422: the complete integral packing lattice resolves universal graded congruences

Source [S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3), continuation of [S421](https://github.com/eliottcassidy2000/each-problem/commit/a4cf64264f7f89543a372f48f4a8fc63aaf3b449). The archived pointwise congruence was verified only at 5 and 7; it is not a universal theorem. We give the exact modulus for arbitrary selected position sets, and indeed for every integral linear functional of the graded deck.

## 1. Integral basis of the entire odd-cycle packing lattice

Fix n. Index coordinates by multisets K of odd integers >=3 with total size <=n, including the empty multiset. Let d_K(T) count unordered sets of vertex-disjoint directed simple cycles of these lengths. For each K construct a founder T_K: take, for every part j of K, a transitive j-vertex block with just the terminal-to-initial arc reversed, ordinal-join the blocks, and pad to n by singleton blocks.

Within one block every cycle uses that single return arc. Its unique spanning directed cycle uses all j vertices. Thus the largest support packing of T_K has precisely profile K, occurs once, and every other packing uses strictly fewer vertices. Order coordinates and founders by total support (arbitrary tie order). The square matrix d_J(T_K) is unitriangular over integers. In particular d_empty(T_K)=1, and after subtracting the transitive founder the nonempty coordinates form a unimodular basis. Therefore the Z-span of all packing vectors is the whole integer lattice; the Z-span of all differences from the transitive board is exactly the sublattice with empty coordinate zero. This is a spanning statement, not individual realization of arbitrary integer vectors.

For an integral linear statistic F(T)=sum_K c_K d_K(T), the largest universal modulus of F(T)−F(transitive) is exactly gcd_(K nonempty) c_K (use gcd=0 if constant). Every universal congruence is detected by this finite explicit bank. Necessity follows by unimodular inversion; sufficiency is direct. The same construction works for any number of linear statistics simultaneously: take their coefficient matrix on nonempty coordinates, and its column lattice is precisely the difference lattice of the statistic vectors. Smith form produces all joint linear-congruence restrictions, not exact integer coverage.

## 2. Apply to the literal position set D_S

D_S counts permutations in which positions in S are required forward arcs (the other positions are unrestricted). Cut at its unrestricted positions to get the ordered positive block sizes l_1,...,l_b, b=n−|S|. The empty profile coefficient is n!/prod l_i!. For K=(k_1,...,k_r) a nonempty profile, label its distinct physical cycle occurrences temporarily, and put s=sum k_j. Assign them to blocks via f:[r]->[b] and set a_i=l_i−sum_(f(j)=i) k_j. Discard negative a. By the odd-cycle packing identity inside each block, the coefficient is exactly

    c_K=2^r sum_f (n−s)! / prod_i a_i!.

Each remaining labeled vertex is allocated to one block; every cycle contributes weight 2 only. This is integral, including repeated lengths; f acts on actual cycle occurrences, so there is no extra dividing factorial. Together with the founder theorem this gives the exact universal modulus of every D_S, not merely a lower bound from separate terms. It extends [the full graded deck equivalence](https://github.com/eliottcassidy2000/each-problem/commit/17e5114881ca96c0b98af33181e1cdb750f98db2) from reconstruction on actual boards to the exact integral span.

Counterexample to archived universal modulus 2^(b−1): order 6, selected two consecutive positions, composition (3,1,1,1), c_(3)=2*3!=12, whereas b−1=3. One directed triangle plus three transitive spectators gives deviation exactly 12. At odd order 9, composition (3,1,1,1,1,1,1), deviation 2*6!=1440 has v2=5 rather than required 6. No-assigned-cycle charts are constant; this includes all nonadjacent selected positions (D_S=n!/2^|S|).

Summing D_S over all |S|=k gives an even simpler coefficient: b!2^r {n−s+r,b}, with b=n−k, because one partitions the n−s+r collapsed atoms into b unordered path blocks then orders the blocks. Thus the same gcd theorem applies to every summed layer.

At k=2 only a triangle fits, so its total coefficient is 2(n−3)!(n−2). At k=3 only triangles fit again; coefficient (n−3)!(n−3)(n−2). Directly, there are n−3 triples of consecutive positions and (n−3)(n−4) position triples with a single adjacent pair and a disjoint singleton, with coefficients 2(n−3)! and (n−3)! respectively. This proves the archived linearity at every n, including n=7 coefficient 480.

## 3. Exact signed universality criterion

The tangent formula S421 gives coefficient valuation n+r−v2(N+1), with N=n−s+r odd. For n>=3 odd, the gcd theorem gives the sharp valuation of S(T)−S(transitive), namely n+1−floor(log2(n−1)); achieved already by the founder with a single cycle length n−2^floor(log2(n−1))+2. For n=1 S is constant; for even n reversal makes S identically zero. Consequently the archive's conjectural signed modulus 2^(n−1) is universal precisely at odd n=1,3,5,7 (and every even n), NOT odd n=11,19,35,... . The n=11 counterexample needs a five-cycle founder rather than a triangle. The first nonempty coefficient is not in general determined by t3. Zero classification beyond the universal signed valuation remains open.

## 4. Replay

All 508 compositions at orders 3 through 9: computed coefficient gcd directly from length profiles and assignments, compared with the gcd of literal D_S differences on the full founder bank by permutation enumeration and Boolean zeta transform. All match. The proof is symbolic and independent of the finite controls.

Three archive lenses: [relative endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) provides the subtraction of the common term, [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) suggests keeping the physical packing before collapsing, and [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) separates linear congruence from realizability. The [new direct one-apex all-modulus coverage and invisible-deck result](https://github.com/eliottcassidy2000/each-problem/commit/5f2648ce9a611bc84ff594a82110b5e5c4bbfafe) supplies an independent realized modular phenomenon, while this lattice result is linear. Exact Chan–Pak coverage is not claimed.
