# All-order defect-graded subgroup Möbius compiler for random tournament rigidity
2026-12-31, Hardy. Extends the [second](https://github.com/eliottcassidy2000/each-problem/commit/98129c33b7843823c04851cba4fb3490dd79d5f3) and [third](https://github.com/eliottcassidy2000/each-problem/commit/74b42860698c97013a9e9382046158a9e9c487fe) exponential sectors, following Littlewood's leading rarity theorem and Nemenyi's independent confirmation.

**Theorem.** For each fixed positive integer R there exist explicit finite polynomials A_r(n) (r=1,...,R), of degree at most 3r, with
 Pr(Aut(T_n)!=1)=sum_{r=1}^R A_r(n) 2^(-2rn)+o(2^(-2Rn)).
The coefficient is computable from subgroups on at most 3r named sites, without constructing tournaments of size n.
For each s<=3r let H range over the odd-order subgroups of S_s with no globally fixed vertex and s-c(H)=2r, where c(H) is the number of vertex orbits. Let b(H) be the number of unordered pair orbits within s sites. Then
 A_r(n)=sum_{s<=3r} binom(n,s) sum_H [-mu(1,H)] 2^[2rs - binom(s,2)+b(H)].
Here mu is the Möbius function of the actual subgroup lattice; the inner sum is over labeled subgroups, NOT isomorphism types. All data are finite integer computations.

## Why the compiler is exact
All tournament automorphism groups have odd order, so in any such subgroup the action on an unordered pair never swaps its endpoints. For fixed H supported on s, the exterior arrows must be constant on each vertex orbit, costing (s-c(H))(n-s) bits; the internal arrows are free one per unordered-pair orbit, costing binom(s,2)-b(H). This gives the stated expectation of its containment indicator. The exact subgroup Möbius identity is sum_{H<=G} mu(1,H)=1_{G=1}; equivalently the nontrivial symmetry indicator is the signed sum of these nontrivial containment indicators. Restrict that sum to H of defect <=2R. On the event that the full automorphism group's orbit defect is <=2R, every subgroup also has defect <=2R, so the truncated identity is exact. Because every nontrivial orbit is odd and at least three, the support is <=3r for defect 2r. On the error event the truncated statistic is bounded in absolute value by O_R(n^(3R)).

For the omitted event, first consider s<=ceil(9R/2)+3 for the full moved support. There are finitely many local groups on each such named support. Defects are even and any discarded defect is at least 2R+2; the exterior constraint probability is O_R(2^[-(2R+2)n]). A polynomial support-choice factor does not change the required little-o. For larger support, Burnside's mean moved-support identity is >=2s/3>3R, so some automorphism moves at least 3R+1 vertices. The pair-orbit probability bound 2^[-s'(2n-s'-1)/3] for a permutation moving s' sites, and at most n^s' such permutations, give O_R(n^(3R+2)2^[-(2R+2/3)n]) by concavity, as in the second-sector argument. This remains little-o even after the polynomial weight of the truncated statistic. Hence the claimed expansion.

A primitive finite compiler enumerates all odd-order subgroups of S_s, for s=1..3R (e.g. by closure under generators and deduplication), discards those with global fixed vertices or wrong defect, obtains mu recursively from proper subgroups, then counts vertex and unordered pair orbits. There is no efficiency assertion for large R; it is a terminating bounded combinatorial register for every fixed order.

## Top support coefficient: an elementary abelian reduction
At s=3r, equality in the orbit bound forces r disjoint triples. Their projections are cyclic C3. On a fixed unordered partition of the 3r sites into triples the possible groups are precisely subspaces H<=F3^r with every coordinate projection nonzero. For dim H=d, -mu(1,H)=(-1)^(d+1) 3^[d(d-1)/2]. Let L(H) count pairs of coordinate functionals that are proportional on H (rank-one two-coordinate projection). There are 2r internal triangle constraints; each pair of triples costs six constraints if proportional and eight otherwise. Thus the maximal-support contribution in the r-th sector, when written with common base 2^[2r(r+1)-2rn], is exactly
 binom(n,3r) * (3r)!/(6^r r!) * sum_{H full-coordinate} (-1)^(d+1) 3^[d(d-1)/2] 4^L(H).
This is a closed finite vector-space formula, not a generic independence assumption.

Exact RREF subspace replay for r=1..6 gives (full-coordinate subspace count, inner signed sum, coefficient after multiplying by the number of partitions):
r=1: 1, 1, 1
r=2: 3, 5, 50
r=3: 15, 199, 55720
r=4: 129, 29735, 457919000
r=5: 1833, 16269601, 22800218841400
r=6: 43347, 34052580125, 6490094867055800000
The first three recover the previously proved complete sectors. For r>=4 this supplies only the leading support-size term; all lower support-size terms are exactly specified by the general subgroup formula but have not been individually enumerated.

The top-support replay uses all RREF matrices over F3, no duplicates. For every nonzero column normalize its first nonzero entry to 1; equal normalized columns count L. Discard zero columns. Accumulate the signed Gaussian-lattice Möbius coefficient with BigInt. This is an exact finite computation and the general formula gives the leading coefficient at each exponential order. This answers a recursive symmetry enumeration question, not an unmarked A000568 low-bit decoder and not an automorphism-tower halting encoding.

Three archive lenses: [two- and three-site orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [independence bases](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [named overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).