# Oracle S4: endpoint reconstruction and logarithmic decks at arbitrary Hamilton height

Historical source: [BasePathSink](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1). It proves that a named last vertex of a Hamilton path in a tournament has outdegree at most n−2. Here we connect this marked endpoint constraint with the [prime-height deck budget](https://github.com/eliottcassidy2000/each-problem/commit/1c23496c3eda11f6876c51de525c2789408ba170), extending that budget to *all* Hamilton heights, including powers and the composite families central to Chan–Pak. This does not establish that every desired height occurs.

## Theorem

For a tournament T on n vertices with H(T)=h, let R count the vertices belonging to nonsingleton strongly connected components. Then R≤3 log_3 h. The full induced-subtournament deck at size min(n, max(1,R+1)) reconstructs T up to isomorphism. In particular min(n, 1+floor(3 log_3 h)) suffices regardless of the order of the components. The bound on R is sharp at every h=3^k, attained by ordered sums of k cyclic triangles.

## Proof

The strong-component quotient of a tournament is a totally ordered transitive tournament. Thus write T=TT_{a0} ⊕ K_1 ⊕ TT_{a1} ⊕ ... ⊕ K_s ⊕ TT_{as}, where K_i is strong of size r_i≥3, and a_i≥0. All Hamilton paths traverse these factors in that order, so h=∏ h_i, with h_i=H(K_i). The [Busch bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives h_i≥5^((r_i−1)/3). For r_i≥4 this implies h_i≥3^(r_i/3): indeed 5^(r_i−1)≥3^r_i already at r_i=4 and the ratio increases by 5/3 thereafter. For r_i=3 the inequality holds with equality. Summing logs gives R=Σr_i≤3 log_3 h.

A vertex of an induced subtournament is called cyclic if it belongs to a nonsingleton strong component (equivalently lies on a directed triangle). Cyclic vertices of every induced card are originally cyclic in T: deleting vertices cannot create directed cycles. The unique induced R-card with R cyclic vertices is therefore the full ordered union K=K_1⊕...⊕K_s. The upper card-size budget determines every smaller deck by counting extensions of each subset. Hence R can itself be recovered as the maximum number of cyclic vertices of any card, and K from the unique R-card with R cyclic vertices. If R=0, T is transitive. If n=R, the entire tournament is known.

If n>R>0, look at the (R+1)-cards with precisely R cyclic vertices. Each consists of K and one original singleton, in one of the s+1 gaps. Its isomorphism type identifies the gap uniquely: the component sequence identifies the position of the singleton among the nontrivial components even if some K_i are isomorphic. Its multiplicity is precisely a_i. This reconstructs every gap and the entire tournament. No assumption is made that deleting a vertex of a core must decrease its Hamilton count: the literal cyclic-vertex count avoids that unproved premise.

## Marked terminal path polynomial

Let E_T(z)=Σ_P z^{deg_T^+(last(P))}, summing over all directed Hamilton paths. If the final component is a singleton, E_T(z)=h. Otherwise the last component is K_s, and E_T(z)=(h/h_s) E_{K_s}(z): the terminal has no outgoing arcs outside its own component, and the earlier components independently multiply path choices. In particular the exponent is at most r_s−2, refining the archive's n−2 bound, since the penultimate vertex of the path defeats its last vertex. At h=3^k the endpoint polynomial is either h (trailing padding present) or h z (the last cyclic triangle has every terminal of outdegree 1). At all heights, reconstruction above recovers even the normalized terminal-degree distribution, whereas the unmarked scalar h does not.

## Interpretive connection

The total cyclic-site budget replaces the arithmetic single-core assumption. It permits independent strongly connected factors to be preserved in their true order, then uses one physical singleton as a gap witness. This is the tournament analogue of a finite named register plus an exact allocation of otherwise inert padding. Compare the earlier [score-tail repair/kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) and [scalar packing deck collision](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3): the decisive data here are the actual component-carrying sites. The R bound is sharp; the R+1 deck bound is sufficient, not asserted universally optimal.
