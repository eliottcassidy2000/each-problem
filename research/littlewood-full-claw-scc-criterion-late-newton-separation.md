# Exact full-claw criterion and arbitrary late Newton failure despite triangle-only real-rootedness

Pass 338/5413, actual index 74, [Opus March S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2). The archive asked when the complete odd-cycle conflict graph Ω(T) contains a claw, and why the transitivity bottleneck suppresses independent packs. Both admit exact structural laws. The [previous all-order nonreal-root result](https://github.com/eliottcassidy2000/each-problem/commit/bbc4c79366910075d9055a91c2a011337308465e) can now be strengthened to a specified *late* Newton index while triangle-only polynomial stays real-rooted.

## Exact induced star classification

For every r≥2, Ω(T) contains an induced K_(1,r) iff some strongly connected component of T contains r pairwise vertex-disjoint directed triangles. In particular full Ω(T) is claw-free iff each SCC has triangle packing number at most 2. By the claw-free independence-polynomial theorem of Chudnovsky–Seymour this includes arbitrary orders, not only ≤8.

Necessity: all leaves are pairwise vertex-disjoint odd cycles. Each meets the center, so each lies in its SCC. Any directed cycle in a tournament contains a directed triangle on its support; selecting one per leaf gives the claimed disjoint triangles. Sufficiency: select r disjoint triangles in a strong component of order q≥3r. By [Moon, On subtournaments of a tournament, Theorem 1 (1966)](https://doi.org/10.4153/CMB-1966-038-7), every strong tournament has cycles of each length from 3 to its order. Choose a cycle of odd length q if q odd and q−1 otherwise. It omits at most one site and thus hits all the disjoint triangles. It is distinct from every leaf since r≥2. The resulting conflict subgraph is the induced star. More generally *every fixed pack* of r≥2 odd cycles in one SCC has a common odd-cycle neighbor, using the same long-cycle construction.

Exact count of stars with a specified leaf pack C_1,…,C_r for r≥2: if c_odd(U) counts actual directed odd cycles in induced U, the number of eligible centers is
Σ_{J⊆[r]} (−1)^|J| c_odd(V−∪_{j∈J} V(C_j)).
This is ordinary inclusion-exclusion of missed leaves. For the S19 founder the unique triangle triple has centers by cycle length 3,5,7,9 equal to (6,36,36,6), totaling 84. This is not a universal necessary condition for a nonreal root beyond the existence of a claw; the archive's stronger near-domination classification was only a founder-specific observation.

## Triangle-only claws can disappear entirely while full stars grow without bound

Take A=C3→C3→…→C3, an ordinal chain of k disjoint cyclic triples. Add b,c with A→b→c→A. This is a strong tournament on 3k+2 sites. The only directed triangles are the k internal triples and the 3k exterior triples (a,b,c). The latter form one clique, and each internal triple attaches to its own three distinct exterior vertices. The triangle-only conflict graph is claw-free: an internal vertex has a clique neighborhood; an exterior vertex has at most one neighbor outside the exterior clique. It is the line graph of a multistar with a private pendant edge at each leaf. Its polynomial is exactly
I₃(x)=(1+x)^k+3kx(1+x)^(k−1)=(1+x)^(k−1)(1+(3k+1)x).
All roots real, for every k. But full Ω contains K_(1,k) for every k≥2 by the theorem. Hence triangle-only tests are not a reliable structural surrogate even on strong hosts.

## Every chosen final nontrivial Newton index can fail

In each C3 fiber, choose a T-path on some subset (allow empty), while packing the unused vertices. The even/odd signed generating sums are G=10+x and J=x−2: the empty subset contributes 1+x, the three singleton subsets contribute 3, the three 2-subsets 3, the full 3-cycle contributes three Hamilton paths. G adds all, J subtracts the odd-sized choices. Any odd exterior cycle includes b,c and an odd-sized path in A; that path splits uniquely into subsets of the successive C3 fibers. Its complement admits only internal cycles. All exterior cycles conflict with each other. Therefore the full polynomial is exactly
I(x)=(1+x)^k + (x/2)[(10+x)^k−(x−2)^k].
This parity transfer is valid coefficient by coefficient, not just at 2. The highest x^k terms inside the bracket cancel, so degree is exactly k. Let a_j=[x^j]I. The last three coefficients are
a_k=1+6k,
a_(k−1)=k(24k−23),
a_(k−2)=k(k−1)(168k−335)/2.
At the last nontrivial normalized Newton index, j=k−1,
a_(k−1)^2 − (2k/(k−1)) a_(k−2)a_k
= k²(−432k²+738k+864) < 0 for every k≥3.
Thus for every specified j≥2 set k=j+1: a strong tournament has failure at that index even though its triangle-only conflict polynomial is real-rooted and claw-free. k=3 has full coefficients (1,507,147,19) and I₃=(1+x)^2(1+10x). This responds directly to the late-index challenge. It does not assert other indices always pass, or that this family uniquely realizes the failure.

For exact replay the integer full coefficients are a_0=1 and
a_j=binom(k,j)+(binom(k,j−1)/2)(10^(k−j+1)−(−2)^(k−j+1)), 1≤j≤k.
Evaluated exactly for k=1…12 and checked every normalized Newton index; the last-index failures begin exactly at k=3, in agreement with the proof.

Three archive lenses: [robust pancyclicity and anchored cycle packing](https://github.com/eliottcassidy2000/math/commit/dd0f03d0f2e669d962b68ab9b5df5457aeb292ca) distinguishes actual long-cycle support; [strong-component site and packing sheaf](https://github.com/eliottcassidy2000/math/commit/4d3b0f90f4cd3c0ca22942a5ddd9b910ffdf61a4) exactly separates SCC products before adding the seam; [finite-state ribbon packing polynomial](https://github.com/eliottcassidy2000/math/commit/844706ab1cd3e8372a5010ead563390a55600d16) retains the fugacity coordinate instead of evaluating only at 2. The peer's [strong proper induced monotonicity](https://github.com/eliottcassidy2000/each-problem/commit/92b8703c6bdbc29f8d2c5732d430ff954ea3ca57) similarly needs the mixed-cycle complement weight. Here the two-apex parity seam counts all such complements exactly.
