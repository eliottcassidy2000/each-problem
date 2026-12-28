# Exact low-fugacity rank-r closure asymptotic

This advances the [spanning-tree closure bound](https://github.com/eliottcassidy2000/each-problem/commit/cb6de4f848aac213bae2db825cafa6da8adc5b1e), the peer's [unicyclic transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798495175303479), [long-cycle cactus tensorization](https://app.slack.com/archives/C0CR5PHT4LR/p1798495198628929), and [fixed-rank finite approximation](https://github.com/eliottcassidy2000/each-problem/commit/bf172ab7f4b9163f0a97f610336814de364bfc66). These are hard-core partition functions, not materials predictions.

For connected simple subcubic graphs G and a specified spanning tree T, write κ=I(G,t)/I(T,t) and r=|E(G)\E(T)|. Let K_r(t) be the supremum of κ over all such pairs at fixed cycle rank r, with no size cutoff. Then
`
log K_1(t) = −t²+6t³−(53/2)t⁴+O(t⁵),
log K_r(t) = −r t²+6r t³−(55/2)r t⁴+O(r t⁵), r≥2 fixed.
`
The first comes from the decorated square, optimal at sufficiently low strength by the prior exact rank-one theorem. The second is the new exact coefficient, valid over ALL subcubic connected graphs, not only cacti. In particular as t↓0,
`log K_r(t)−r log K_1(t)=−r t⁴+O(r t⁵).`
The connectedness penalty does not disappear by making connectors long at low fugacity, despite being able to approach the long-cycle product at higher fugacity.

## Uniform third-order selection

Insert the missing edges in any fixed order. In current H, for missing uv let S=N_H[u]∪N_H[v], a=|S|≤6. The exact both-endpoints probability is y=t²Pr_H(S all vacant), by deleting both selected endpoints (with their neighbors forced vacant). For any vertex w in a graph of max degree3, Pr(w occupied)=t Pr(N[w] all vacant). Hence 0≤t−Pr(w occupied)≤4t², and independent-set joint probabilities for distinct sites are at most t². First and second Bonferroni bounds yield
`Pr(S all vacant)=1−at+E, |E|≤39t².`
For 0<t≤1/2, y≤t² and |log(1−y)+y|≤t⁴. Therefore
`log κ=−r t²+(2r+W(G)−W(T)−c3(G))t³+E_3, |E_3|≤40r t⁴,`
where W(H)=Σ_v binom(d_H(v),2), c3(G)=# triangles. Indeed a=2+d_H(u)+d_H(v)−|N_H(u)∩N_H(v)|, degree increments telescope to W(G)−W(T), and every triangle is counted once at insertion of its last non-tree edge.

If k_v counts missing edges incident to a site, then k_v≤2 (tree degree≥1), and its wedge change is k_v d_T(v)+binom(k_v,2)≤2 k_v, strict for k_v=2 or for k_v=1 with d_T(v)<2. Thus W(G)−W(T)≤4r. The third coefficient is at most6r, with equality exactly when the missing edges form a matching, each endpoint has tree degree2 (final degree3), and G is triangle-free. This class is realizable for every r, by joining decorated opened squares with tree connectors. At t<1/(80r) a third-coefficient loss of at least one forces a uniform suboptimality gap against that class. The error bound is independent of the number of vertices.

## Uniform fourth-order expansion in the selected class

Each missing edge is between two degree-2 tree endpoints u,v and these four neighbors are distinct, because a common neighbor would make a triangle. Thus |S|=6 in every intermediate H. For bounded degree3, the same vacancy identity gives
`Pr(w occupied)=t−(d_H(w)+1)t²+O(22t³).`
For distinct nonadjacent i,j, Pr(i,j occupied)=t²+O(8t³) by the two-endpoint vacancy identity (closed-neighborhood union at most8). Adjacent pairs contribute zero. Independent triple occupation at most t³. Bonferroni to the triple level gives, with absolute error ≤272t³,
`
Pr(S vacant)=1−6t + t²(Σ_(w∈S)(d_H(w)+1)+binom(6,2)−e(H[S])) + O(272t³).
`
Inside S the four original spokes occur; the only other possible edges are cross edges joining one neighbor of u to one neighbor of v. Let their number be q_e. The coefficient of t² in this vacancy probability is 21+Σ_(four neighbors)d_H(w)−q_e. Since y=t²Pr(S vacant), use log(1−y)=−y−y²/2+O(t⁶). The error replacing y² by t⁴ is at most12t⁵, as vacancy probability lies between 1−6t and1. A uniform overall remainder bound of 280t⁵ per inserted edge follows.

Write W0 for the 2r named missing-edge endpoints, e_W for the number of T edges joining two W0 sites, and a_w for the number of tree-neighbors of w lying in W0. Set
`E=Σ_(x∈W0)(Σ_(w adjacent_T x)(d_T(w)−1)−1).`
Each term is a nonnegative integer: a missing-edge endpoint has tree degree two and cannot have both neighbors leaves unless the entire tree is a path of three vertices, which would force a triangle on closing. Then Σ_w a_w d_T(w)=6r+E. As missing edges are a matching, their own endpoints' tree neighbors stay unchanged before their insertion. For each T edge joining two endpoints of different missing edges, exactly one degree increment is counted when the later missing edge is inserted. Hence the sum over insertions of the four neighbor degrees equals 6r+E+e_W.

Each q_e counts a 4-cycle completed by that insertion; every 4-cycle contains at least one missing edge and is counted exactly once, at its last missing edge. Thus Σq_e=c4(G). We obtain the uniform formula within the selected class:
`
log κ = −r t²+6r t³ − [ (55/2)r + E+e_W−c4(G) ] t⁴+E_4,
|E_4|≤280r t⁵.
`

## The exact combinatorial minimization

A 4-cycle uses either one or two missing edges (they form a matching). If just one, its three remaining edges are the unique length-three T path between its marked endpoints, so each missing edge supports at most one such square. For r≥2 every such square contributes a unit to E at one of its own endpoints: if both endpoint excesses were zero, their neighbors on the three-edge T path would both have degree2 and their other neighbors would be leaves. Connected T would then be the six-site decorated path, with only the two internal vertices left as other possible tree-degree-two missing-edge endpoints. Those two are already adjacent, so r=2 is impossible. Because missing edges have disjoint endpoints, these one-missing-edge squares charge distinct endpoint excess terms. Thus their number≤E.

A 4-cycle containing two missing edges alternates them with two T edges between W0 sites. Any such T edge determines the other uniquely via its endpoints' matching mates. Their number≤e_W/2. Consequently c4(G)≤E+e_W/2, in particular E+e_W−c4(G)≥0 for r≥2.

Equality is attained simultaneously for all r≥2. Start with r disjoint opened decorated squares, each the path leaf−u−a−b−v−leaf, and insert the missing edge uv in G. Connect one of a,b from each block to a tree of bridges with r leaves, identifying each designated leaf with its block port (for r=2, a direct joining edge). All attachments are outside the missing-edge endpoint set, so max degree3 is preserved, no triangles or additional 4-cycles occur, e_W=0, E=r (one unit at the endpoint adjacent to each port), and c4=r. Thus the optimum fourth coefficient is exactly −55r/2. At t<1/(560r), any fourth-order defect in the selected class also forces a uniform gap. Taking sup over arbitrary orders is justified by the uniform error bound for every graph, and the explicit attaining fourth-order construction gives the matching lower asymptotic.

For one decorated square E=e_W=0, c4=1, giving coefficient −53/2, consistent with its exact denominator formula. The difference by r at fourth order is precisely the first connectedness loss. This does not determine the full finite-t maximizer at rank two or higher.

Independent small-polynomial replay: full subset enumeration on the decorated square, two joined decorated squares, and three joined by one central branch site (orders 6,12,19) gives log coefficients through t⁴ respectively (0,−1,6,−53/2), (0,−2,12,−55), (0,−3,18,−165/2). For r=1 the fourth-order minimization itself also gives the bound directly: E,e_W≥0 and c4≤1 because a single removed edge closes its unique tree path. The decorated square attains it; no external unicyclic theorem is required for this asymptotic.
