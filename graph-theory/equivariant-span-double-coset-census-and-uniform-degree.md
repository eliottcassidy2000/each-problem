# Common equivariant spans: exact named census and the uniform-degree gap

Extend the [Cayley 120-state common-refinement calculation](https://github.com/eliottcassidy2000/each-problem/commit/9f6869fbb54ab57791ad1c7bb3f68485506a31da). Fix the two shores X,Y as actual finite G-sets, and fix an optional invariant incidence relation R⊂X×Y. Isomorphisms of spans must commute with both shore maps; neither shore is renamed.

Let X_i=G/H_i and Y_j=G/K_j denote individual orbit copies. For each allowed double coset H_i g K_j let P be its orbit of actual pairs in R, with representative stabilizer L=H_i∩gK_jg⁻¹. Mark its size w(P)=[G:L]. Keep distinct actual pair-orbits even when their stabilizers are conjugate.

## Exact census at the minimum

For a minimum-size surjective span, the map to R is injective: its image is itself an admissible span surjecting onto both shores, and a nontrivial fiber would strictly decrease size. Thus a minimum span is a subset relation, and selecting P adds a factor x_i y_j t^w(P). The product

    F(t,x,y) = ∏_(allowed P over i,j) (1+x_i y_j t^w(P))

counts choices by size and by numbers of chosen pair-orbits at each named shore orbit. To get physical sheet loads instead, use x_i^[H_i:L] y_j^[K_j:L] in that factor. These are per-point loads, constant on each shore orbit. Equivalently, for size alone, sum F with each named vertex variable set to zero or one with inclusion-exclusion over missing vertices. The smallest nonzero degree is the optimum and its coefficient is the exact number of minimum spans. This separates *optimization* (one cheapest relative coset per orbit pair suffices) from *census* (all named relative cosets attaining the cost must be counted).

For all spans, not only injective ones, replace each P-factor by

    ∏_[J≤L up to L-conjugacy] (1−t^[G:J] x_i^[H_i:J] y_j^[K_j:J])⁻¹.

Indeed the fiber over the marked point of P is an L-set. A transitive component of that fiber is L/J up to L-conjugacy, which induces G/J as an object over P. Distinct component types form a multiset. A coefficient at all x_i,y_j exponents d counts exactly the uniform common d-sheeted spans. The exponent of t then equals d|X|=d|Y|.

## Exactly when some uniform degree exists

Assume |X|=|Y|>0. For each set I of left orbit copies, write N(I) for the right orbit copies reached by any allowed P. A uniform common degree exists iff

    ∑_(i∈I)|X_i| ≤ ∑_(j∈N(I))|Y_j|  for all I.

Necessity is physical counting of the fibers above those copies. For sufficiency let d₀=lcm of all orders |H_i|,|K_j|. Route integer supplies d₀/|H_i| to integer demands d₀/|K_j| on the allowed orbit graph. The displayed inequalities are exactly the capacitated Hall criterion by max flow. Each unit routed uses one free G-orbit mapping equivariantly onto one chosen allowed pair-orbit at that edge. It contributes |H_i| sheets at each point of X_i and |K_j| at each point of Y_j, so both final degrees are d₀. This requires an arbitrary span, not necessarily an injective relation. The bound is sharp for cosets of two different order-m subgroups in C_m×C_m with trivial intersection.

Admissible degrees (adjoining zero) form an additive monoid. They need not be all multiples of their positive minimum. Take G=S₅, H=S₃ on {1,2,3}, K=⟨(123)(45)⟩. Stabilizer intersections have possible orders 1,2,3: order 6 is impossible since the groups are nonisomorphic; the displayed K supplies order 3 and ⟨(145)(23)⟩ supplies order 2. The subgroup factors over these pair-orbits therefore give transitive components of degrees 2,3,6 and no others. Consequently the 20-point shores G/H,G/K admit precisely degrees 2,3,4,..., not 1. In particular the cheapest relative coset alone misses degree 3. No full tournament or arithmetic gluing theorem follows.

Three archive contrasts: [Farey ladder with a missing first interval](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27210-L27220), [integer marginal balance with different apex defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51768-L51778), [endpoint splice retaining the unresolved geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72900-L72910).
