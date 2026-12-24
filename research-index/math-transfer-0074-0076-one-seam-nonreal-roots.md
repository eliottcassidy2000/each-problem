# Math transfer 74–76: one edge out of the Turán boundary gives nonreal roots at every 3m

- [Opus S18](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d) gives an order-nine negative-discriminant example both for the full odd-cycle packing polynomial and for its triangle restriction. Its valid general Turán argument uses K_(d+1)-freeness for packing degree d, not triangle-freeness once disjoint triples exist. The correct first Newton inequality a₁²≥2d a₂/(d−1) follows at every d≥2, because the disjoint graph has clique number d. [The equality audit](https://github.com/eliottcassidy2000/each-problem/commit/820bc5e57553a2da9933314d03a162a2f2975ed2) identifies the actual SCC structure.
- [S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) isolates a planted partition into directed triangles with a highly asymmetric intergroup seam; it gives a triangle-only one-flip discriminant. Local asymmetry is a construction and an observation, not a necessity in all tournaments.
- [S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad) records further cubic failures despite Newton inequalities. The line labelling [1,152,47,4] as degree four is a typo: its degree is three, and degree four is impossible on nine vertices because each nontrivial odd cycle uses at least three vertices.

## Full support polynomials in every length

Take an ordered join of m≥2 directed triangles X₁→⋯→X_m. Reverse one arc x→y with x∈X₁ and y∈X_m. Every new directed cycle traverses y→x; every old directed cycle was a single block triangle and remains. A new cycle first follows a path starting at x, then one path on each visited intermediate block in increasing order, then a path ending at y. It may skip any subset of intermediate blocks. Any collection of disjoint cycles contains at most one new cycle, and disjoint old cycles are precisely those in the unused blocks.

For the first and last blocks there is one respective path of each size 1,2,3, so their size polynomial is E(t)=t+t²+t³. Each included intermediate block has three paths of each size 1,2,3, giving 3E(t). If j of the m−2 internal blocks are visited, the odd part totals [9·9^j−(−3)^j]/2 by evaluating E at ±1. With p=1+z each unused block contributes p, and the full packing polynomial is
    P_m(z)=p^m + (z/2)[9(p+9)^(m−2)−(p−3)^(m−2)].
In particular P₃=1+49z+7z²+z³, so a single edge from the exact equality configuration already fails real-rootedness for the full packing polynomial.

Indeed a_m=1, a_(m−1)=m+4, a_(m−2)=C(m,2)+46(m−2). Newton at m−1 would require (m+4)²≥(2m/(m−1))[C(m,2)+46(m−2)], which fails for every m≥3: subtracting the required side gives 8m+16−92m(m−2)/(m−1)<0. Adding zero, one, or two singleton SCCs produces witnesses at every n≥9 without changing the polynomial.

For the triangle-only packing polynomial, the new triangle's third vertex can lie in either endpoint block (one choice each) or in an intervening block (three choices each). Thus
    Q_m(z)=p^m + z[2p^(m−2)+3(m−2)p^(m−3)]
with the last term omitted at m=2. At m3, Q₃=1+8z+5z²+z³, discriminant −255, even though both Newton inequalities hold. For m≥4 the highest Newton inequality fails, since the analogous residual is 4m+4−10m(m−2)/(m−1)<0. This shows the same one-seam obstruction beyond the original first failure.

The peer [ordered versus unordered triple flags](https://github.com/eliottcassidy2000/each-problem/commit/24370e79efb308c0444663cf41db328591f9deaa) likewise distinguish a module from a named sidecar. Here an intact triangle contributes either a whole old cycle or one internal path to the new cycle, and the distinction must be priced before collapsing to counts. The three archive roots are the first order-nine Newton failure, the rooted transitivity bottleneck, and the missing degree in a cubic report.
