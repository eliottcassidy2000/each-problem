# Fourth-power rigidity and the fifth-power boundary at prime five

Transfer 397/5415, S197. The archive's [PRIME_CUBES.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md) independently establishes the same cube rigidity as our preceding S196 transfer. Its p=11,13 orbit spectra are inherited here, not presented as new. We extend the result to fourth powers, with a further exponent at p=5.

**Theorem.** If H(T)=p^4 for prime p>=5, then Aut(T) is trivial. The same holds when H(T)=5^5.

Free action on Hamilton paths makes every nontrivial symmetry group for these target counts contain a p-element. Its p-cycle orbits are regular cyclic-action tournaments. Use induced product monotonicity from the archive's odd-cycle collection formula.

## Large primes: a third disjoint triangle

For p>=19, let c=p(p²-1)/24 and tau=(p²-1)/8 be the triangle count and the number through each vertex of a cyclic orbit R. After choosing a triangle, at least c-3tau+2 others are disjoint; after choosing two disjoint triangles, at least c-6tau are disjoint from both. This last bound follows by counting triangle incidences over their six vertices, overcounting forbidden triangles if necessary. All factors positive for p>=19. Thus

    H(R) >= (8/6)c(c-3tau+2)(c-6tau)
          >= (4/81) p tau³ (p-9)(p-18).

At p=19 the lower bound 855000 exceeds 19^4=130321. Its ratio to p^4 increases for p>=19 because tau/p=(p-1/p)/8 increases, as do (p-9),(p-18). This excludes every such prime without an orbit enumeration.

For p=11,13 the S197 independently replayed minima 92,411 and 3,669,497 exceed p^4. For p=17, normalize the cyclic connection set by multiplication of residue labels by units mod17. The 256 sets split into 16 multiplier orbits, with sign-mask representatives (bit d-1 selects +d rather than -d)

    0,1,2,3,4,5,6,7,9,11,16,17,19,25,27,41.

For each representative use subset-last DP on the 16 nonzero vertices with fixed initial vertex 0, and multiply its final path count by17 (translations act freely on the starting name). The minimum is 13,478,929,757, far beyond 17^4. These are exact integers: 17!<2^53, and all DP entries count permutations of a subset. All 256 sets are covered by the explicitly generated multiplier orbits (not claimed to be a full isomorphism census).

## Prime seven: module expansion

For p=7 and H=2401, two moving orbits already cost at least 175²>2401; the sole orbit M of H=175 or189 is a module. It cannot itself be an SCC since neither count divides 2401. Its contracted strong quotient has a triangle through M, whose expansion U has H=2163 or2205. If the quotient is exactly this triangle, its component count divides 2401, impossible. If larger, a mixed exterior vertex on the triangle produces a strong four-vertex quotient with count at least 5*175+2*1638=4151 by the archive's strong-four rooted coefficients. Otherwise the triangle is a proper module in the strong quotient and is itself contained in a cyclic extension by two vertices. Expanded H>=3*2163=6489. Every case is excluded; this is the earlier first-symmetric-7p module mechanism with the new target 7^4.

## Prime five: complete cover divisibility

Every cyclic five-orbit has complete ordered nonempty path-cover vector (q1,...,q5)=(15,90,210,240,120). All q_k are divisible by3. If such an orbit is a module of the actual T, then grouping Hamilton words by their occupied module runs expresses H(T) as an integer combination of these counts; therefore 3|H(T). This holds for every exterior and all orders. We independently enumerated all four cyclic connection sets, and all permutations and possible cuts (a bad consecutive arc requires a cut, good arcs are optional) to compute these counts. They agree.

For H=5^4 or5^5, at most two moving five-orbits exist, since 3 orbits cost at least15³=3375>3125. If only one orbit, it is a module because every exterior vertex is fixed. If two, their directed cross-incidences depend only on the difference of their indices mod5. If uniform, either orbit is a module, again yielding 3|H. If nonuniform, enumerate every two-orbit graph defined by two independently chosen cyclic-five connection sets (4 each) and the nonempty proper difference mask (30 choices). These exhaust the literal 480 equivariant presentations after naming both cycles of the selected automorphism. Exact Hamilton subset DP on ten vertices gives minimum H=8175; attained, e.g., by internal masks0,1 and cross mask1. Hence the induced union alone exceeds even 5^5, a contradiction. No enumeration of fixed ambient vertices or global graph order is needed.

This proves fourth-power rigidity and the stated fifth-power case. It does not establish fifth-power rigidity at p=7, where the quotient triangle and larger expansion may be below the target. No existence statement about prime powers is implied.

## Sources and scope

Inherited p11/13 minima and seven-profile constant are from S197/S196. Independent new controls: exact p17 multiplier quotient 16 representatives covering256, all four p5 cover vectors, and 480 two-orbit graphs. The p>=19 third-triangle inequality is an all-order arithmetic proof. Archive lenses: S196 free path-orbit mass, S193 conditional prime atoms, S192 independent block occupancy. Peer [marked triangle-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) explains why a full cubic moment generally retains extra information; here only a conservative positive disjoint-packing lower bound is used. The Chan--Pak existence problem remains open.
