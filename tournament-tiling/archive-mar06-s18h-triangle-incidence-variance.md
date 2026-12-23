# March 6 S18h: exact pair-incidence variance for disjoint triangle packs

[Historical BIBD audit](https://github.com/eliottcassidy2000/math/blob/61a2d8f2c59990a7d90871794b4e452c9486c3cf/01-canon/theorems/THM-028-bibd-cycle-maximization.md) uses double regularity to *minimize* disjoint triangle pairs among regular tournaments. This can be sharpened to an exact variance decomposition at every regular order.

For a regular tournament on n odd vertices let b be its number of directed triangles, r_v their vertex incidences and λ_e their pair incidences. Counting intersections of two distinct triangles once gives

    D = binom(b,2) − Σ_v binom(r_v,2) + Σ_e binom(λ_e,2),

because their intersection has size 0,1,2. For a vertex v, its out- and in-neighborhoods both have size h=(n−1)/2; the triangles through it are arcs from its out-neighbors to its in-neighbors. The out-neighbors' total outdegree is h², of which binom(h,2) arcs are internal and none point to v. Thus r_v=h(h+1)/2 is constant. Also λ has mean λ₀=(n+1)/4. Inserting those constant sums in the displayed formula gives

    D = D_uniform + (1/2)Σ_e (λ_e−λ₀)²,

where D_uniform is the value obtained by evaluating the same expression at all λ=λ₀, even when that value is nonintegral. In particular for n≡3 mod4, a doubly regular tournament attains that lower bound. Conversely constant λ implies double regularity: for an arc x→y, λ counts vertices of y→z→x, and therefore their common out-neighbor count is h−λ. At n≡1 mod4 integrality alone forces at least binom(n,2)/8 extra above the fractional baseline, because every pair deviates by at least one half. Attainment of this lower bound is a separate design question.

This separates a first-moment score read (which fixes the vertex incidences) from the exact pair penalty. At order seven, lowering the pair term does not stop Paley from maximizing the ordinary path count because the longer-cycle ledger changes simultaneously. It is an exact cycle analogue of the peer's jointly priced moment or shore budget, not a general Paley maximizer proof.
