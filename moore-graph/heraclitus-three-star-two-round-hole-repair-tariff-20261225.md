# Three missing Moore-57 stars: two-round repair tariff

2026-12-25. Extend [literal hole conflict cycle](https://github.com/eliottcassidy2000/each-problem/commit/c1835c0bf5ee0a71eaa27265c345412ffc3d192e) and [Fermat's cycle multiset decoder](https://github.com/eliottcassidy2000/each-problem/commit/074f6744e61b91e2c9b678423f05131ea758f9bd). Conditional on the actual Moore three-star contact scheme. The hypothetical completion by two new parallel rounds is NOT a Moore graph axiom.

## Exact two-round hole-only capacity

For a cycle of length 3l with l>=3, the available triangles occur in order
    R_i=(A_i,B_(i−1),C_(i−1)), Q_i=(A_i,B_i,C_(i−1)), P_i=(A_i,B_i,C_i)
on the cyclic list of 3l entries. Every physical vertex occurs in exactly three consecutive triangle positions: A_i in R_i,Q_i,P_i; B_i in Q_i,P_i,R_(i+1); C_i in P_i,R_(i+1),Q_(i+1). This shows the vertex-intersection graph is exactly the squared cycle C_(3l)^2, whereas the shared-pair conflict graph is its ordinary cycle C_(3l). We must select an independent set of the ordinary cycle, and color the selected squared-cycle edges in two colors (the two new rounds). A selected pair at cyclic distance two shares a vertex, not a pair edge. The condition exactly enforces both row-pair uniqueness and within-round vertex disjointness.

If l is odd, a maximum independent set has all gaps two except one gap three. Its vertex-intersection graph is a path, so the full floor(3l/2) triangles are 2-colorable. If l is divisible by 4, alternating selections give an even cycle of length 3l/2, also 2-colorable. If l≡2 mod4 and l>=6, the only maximum independent sets are the two alternating sets; their intersection graph is an odd cycle of length 3l/2, so exactly one triangle must be lost. Removing any chosen triangle leaves a path. Therefore the exact two-round capacity is
    B_l=floor(3l/2)−1[l≡2 mod4], l>=3.

At l=2 use the actual eight triangle vertices of the cube Q3. An independent set of size >=3 lies entirely in one parity class: a mixed-parity nonadjacent pair is antipodal, and no third vertex is nonadjacent to both. Any two same-parity triangle addresses share a physical vertex, since complementary addresses have opposite parity. So a two-colorable packing has size at most 2; size 2 is trivial. Hence B_2=2, whereas a one-round-unrestricted pair-edge decomposition can contain 4.

Finite full two-color recursion (each candidate may be skipped or assigned to one of two rounds; reject any reused pair edge or within-round vertex): for l=3,4,5,6,7,8,9 the maxima are 4,6,7,8,10,12,13, with respectively 18,4,30,288,42,4,54 ordered optimal colorings. The preceding proof covers all l, including l=56.

## Forced trade bound for actual prescribed old rows

Write D=sum_{l>=3}ceil(l/2) and
    D_2=2 n_2 + sum_{l>=3}(ceil(l/2)+1[l≡2 mod4]),
where n_2 counts length-six components. Any proposed pair of new complete parallel rounds has 112 triangles and at least D_2 of them must use a non-hole pair. If t old triples are removed, let u count the freed pair edges whose endpoints lie in the SAME original hole component (0<=u<=3t). All new non-hole triangles with vertices in different components require at least 2 freed pair edges, since the closed hole graph has no cross-component edges. A non-hole triangle contained within one component needs at least 1 freed internal edge. Since pair edges cannot be repeated, there are at most u of the latter. Thus
    2D_2 <= 3t+u.
This is in addition to the previous general t>=ceil(D/2) and simple D_2<=3t. The new tariff keeps the physical origin of each released edge; it is not only a scalar row count.

In the extremal special case all 28 components have l=2, D=0 but D_2=56. A hole component is K222, so every pair of different shores within that component is already a hole. Every original old triple must therefore visit three DIFFERENT components; consequently u=0 for every possible removal bank. Thus t>=ceil(112/3)=38 old rows even to have enough freedom for two extra parallel rounds. The previous unrestricted hole-only Latin extension saw no necessary row change in this case (D=0). This still does not guarantee sufficiency at t=38, and actual Moore adjacencies satisfy the original route laws without needing the hypothetical two added rounds.

## Three separate archive roots

- [Four-page degree-two conflict strands](https://github.com/eliottcassidy2000/math/commit/26f3fad17e495e76813f609a676edc4796564b89): separate adjacent from skip-two physical constraints. Here both layers have an exact named cycle geometry.
- [Odd conflict cycles and parity banks](https://github.com/eliottcassidy2000/math/commit/dcebba6b8bb5c16a00e22d2833788845b01da89f): an odd-cycle transversal is a distinct price beyond independent-set counting; the l≡2 mod4 shell is the exact one-vertex price here.
- [Named Latin parity trade exterior price](https://github.com/eliottcassidy2000/math/commit/c4374798d6e888f131d75117a86a1f38750c2df8): literal exterior edits are constrained by unique Moore routes; here cross-component edges force a two-edge cost even when the component hole packing is complete.
- Fermat's marked cycle decoder retains the exact l multiset and therefore evaluates both D and D_2; these are different invariants from the rank of the old pair Gram matrix.

Next: the actual old-to-old adjacency equations or a distinct global obstruction must force a repair budget; no proof of nonexistence of degree-57 Moore graph is claimed.
