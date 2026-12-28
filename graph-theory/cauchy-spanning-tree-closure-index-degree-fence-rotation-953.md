# Transfer 953 — spanning-tree closure index is not invariant; exact degree fence

Source [KPS S19g](https://github.com/eliottcassidy2000/math/commit/6d528e234f9672b6471776d0f5c402d9fe868cb8) proposes κ(G,t)=I(G,t)/I(T,t) for any spanning tree T of a connected graph, with a claimed 3/4 threshold for multi-cycle graphs. The monotonicity of the partition function is correct, but the choice of T matters and the universal threshold is false.

## The same graph crosses the proposed threshold

Let G be a triangle on a,b,c with a pendant vertex d attached at a. Its polynomial is 1+4t+2t². Delete bc to get the star K1,3, or delete ab to get P4. At t=2, I(G)=17, I(K1,3)=29, I(P4)=21. Thus κ is 17/29<3/4 or 17/21>3/4 on the very same graph. Neither a graph invariant independent of T nor the proposed classification follows. One can define two genuine extremal invariants by minimizing/maximizing the denominator over all spanning trees, but they need not coincide.

## Exact local probability bounds

Fix t>0. The hard-core probability on independent sets S of H is t^|S|/I(H,t). For a missing edge uv, the insertion ratio is exactly
`I(H+uv,t)/I(H,t)=1−Pr_H(u,v occupied).`
For a vertex u of degree d, conditioning on vacancy of u gives
`Pr(u occupied)=t I(H−N[u],t)/(I(H−u,t)+t I(H−N[u],t)).`
Removing the d neighbors is a map from independent sets of H−u to those of H−N[u] with total lift weight at most (1+t)^d times the retained weight. Consequently
`t/[t+(1+t)^d] ≤ Pr(u occupied) ≤ t/(1+t).`
The upper bound follows from I(H−u)≥I(H−N[u]). Upon conditioning on v occupied, the residual graph deletes N[v]; u remains because uv was absent, and its remaining degree is no greater than its original. Applying the same inequalities yields
`
[t/(t+(1+t)^d_u)]·[t/(t+(1+t)^d_v)]
 ≤ Pr(u,v occupied) ≤ [t/(1+t)]².
`
If G has maximum degree Δ≥2, and T is ANY spanning tree of it, add the r=|E(G)|−|V(G)|+1 missing edges one by one. The endpoints of each missing edge have current degrees at most Δ−1. Hence
`
[1−(t/(1+t))²]^r ≤ κ(G,T;t)
 ≤ [1−(t/(t+(1+t)^(Δ−1)))²]^r.
`
The upper bound is nontrivial for fixed Δ and t even though the edges can interact. At t=2,Δ=3 it is (117/121)^r; the lower is (5/9)^r. Thus bounded-degree large cycle rank really forces exponential closure cost for this mathematical statistic, independently of the spanning-tree choice. No fixed threshold of 3/4 at cycle rank two is asserted.

## With unbounded degree, any cycle rank can disappear from this read

Take a path on m centers and attach L distinct private leaves to each center. Let T be this tree, and form G by adding any r≤binom(m,2)−m+1 extra edges among the centers. In the T hard-core measure, conditional on any compatible choices outside a center and its private leaves, occupying that center suppresses all L leaves. Its odds of occupancy are at most t/(1+t)^L, hence probability at most t/[t+(1+t)^L]. The event that all centers are vacant satisfies every extra edge. Consequently
`κ(G,T;t) ≥ 1−m·t/[t+(1+t)^L].`
With m→∞ add every missing center edge (so r~m²/2) and take L≥2 log_(1+t)m. Then κ→1 despite unbounded cycle rank. Even a prescribed fixed r can be made arbitrarily cheap by enlarging L. This separates global cycle-count from actual local occupation conflict and disproves the unconditional multi-cycle threshold.

The lower bound per added edge is asymptotically attainable by a connected tree with two nonadjacent leaves attached to a common high-degree hub: as its additional private leaves grow, the hub is vacant with probability approaching one, so the two marked leaves have independent occupation probabilities t/(1+t) and their closing edge incurs that exact limiting cost. The lower product bound is therefore sharp already at r=1 in the unbounded-degree class.

This replaces an unspecified material index by a mathematically explicit tree-dependent relative partition function. A cycle/path limit still holds in the special ring family, but a conductivity model needs physical observables outside this statistic. It does not follow that resonance, transport, or band gaps equal the hard-core closure loss.
