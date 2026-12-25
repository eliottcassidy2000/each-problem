# One anchor cycle nearly halves the precision exponent in the physical phase-cover obstruction

This sharpens the [recurrent bin proof](https://github.com/eliottcassidy2000/each-problem/commit/1d92dd8a76d8e77bad44ac6945359e02203f856c) for the [519-chart expanding adjacent highway](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9). Instead of treating two return centers as arbitrary fractions, transport all tentative labels from one anchor cycle. Then their odd denominators have a common non-3 part.

Write the positive inverse-phase maps as G_a(c)=(B_a+N_a c)/A_a, where A_a=3^k_a>N_a=2^h_a, B_a>0, and k_a≤18. Put ρ=max_a N_a/A_a and K=(1+ρ)/(1−ρ), as in the original proof. Suppose a hypothetical positive physical infinite tail has its bounded future phases covered by n bins of radius ε. Then necessarily

    2K ε ≥ 3^(−18(n+1)).

The previous exponent was 36n; the new one is strictly better for n>1. It is still a logarithmic lower bound on the number of bins, not an upper bound or a convergence proof.

## Graph-dependent certificate

As in the prior proof keep the recurrent bin graph, and let t_v be its bin centers. Passing to an edge occurrence along the tail gives

    |t_v−G_a(t_w)| ≤ K ε(1−N_a/A_a)     for each edge v→w labeled a.

The argument below applies to any finite labeled graph with this residual inequality whenever every vertex can reach a chosen nonempty directed simple cycle C. The recurrent graph is strongly connected, so it qualifies. Write K_C=Σ_(a in C) k_a and H_C=Σ h_a. Let D be the reduced denominator of the exact center of the cycle. Then D divides 3^K_C−2^H_C and is coprime to 6. All cyclic rotations have the *same reduced denominator*: if their numerators are written over the common denominator 3^K_C−2^H_C, the equation between successive center values reduces modulo that denominator to multiplication by units A_a,N_a, hence preserves the gcd of the numerator with it. This also proves the claim if some rotations simplify.

Set d(v)=the minimum sum of k_a along a path from v to the cycle (0 on C). At a cycle vertex use its exact rotated center; elsewhere transport the endpoint's center backward by composing the inverse maps on a chosen minimum-cost path. Call these tentative rational labels C_v. Then

    den(C_v) divides D·3^d(v),   |C_v−t_v|≤K ε.

For the second assertion, first telescope around the anchor cycle to bound its center error by Kε, then telescope along the chosen path into it. The residual budgets telescope because each edge is priced by 1 minus its contraction. All labels are positive. For an arbitrary edge v→w (not necessarily chosen), the defect C_v−G_a(C_w) has denominator dividing

    D·3^max(d(v), d(w)+k_a).

Its absolute value is at most 2Kε by the two label errors and the given edge error. Therefore the defects all vanish if

    2K ε · D · 3^L < 1,    L=max_(v→w,a) max(d(v), d(w)+k_a).

This is a shortest-path weight on the actual named edges; it is not the length of two independent closed words. For an anchor of g vertices, d(v)≤18(n−g) because a minimum path need not repeat an off-cycle vertex. Thus D<3^(18g) and L≤18(n−g+1). The asserted improved universal threshold follows.

## Why exact coherence contradicts physical infinity

If all edge defects vanish, the physical states satisfy

    x_next + C_w = (3^k_a/2^h_a)(x+C_v)

on every occurrence. Since the labels are positive with odd denominators and x is a positive integer, the nonnegative dyadic valuation drops by h_a at each step, impossible indefinitely. The same reasoning gives an exact *finite* physical certificate: on any correctly realized bin path starting at v with C_v=p/q in lowest terms, q odd, the sum H of the shortcut lengths obeys H≤v₂(qx_start+p). In particular x_start≥(2^H−p)/q. Only this last step uses the physical starts; the anchor-and-defect test itself is finite rational arithmetic.

An arithmetic check on the denominator scale (synthetic maps, not a 519-bank example): take an anchor self-loop (A,N,B)=(9,8,1) with center 1. An edge w→anchor with (27,16,6) gives C_w=22/27. The off-tree edge anchor→w with (27,16,14) yields G(C_w)=1+1/729. Thus a defect with numerator 1 at the displayed shared denominator can occur; simply bounding each off-tree numerator away from 1 would require a further chart restriction.

## Other tools for the proof

- [Shared-denominator rational cusps](https://github.com/eliottcassidy2000/math/commit/649f16e2349dbafb44424ac0b855c0e130e3afa1) shows a joint first-hit count cannot be treated as two independent clocks once the denominator is named.
- [Affine Hall fundamental cycles](https://github.com/eliottcassidy2000/math/commit/87694f0058c2ae782469f03704b6999c4962bdbe) replaces two independent gain reads by tree transport and one residual; here the tree is directed into the calibration cycle.
- [Arborescence flip transfer](https://github.com/eliottcassidy2000/math/commit/4cce85d4be7d8f2b860ceb6e49923c6c29465933) keeps the actual root and edge in the update; an unmarked aggregate graph would not supply the needed edge residuals.

The [previous-block physical inverse deck](https://github.com/eliottcassidy2000/each-problem/commit/03c644c660fea058a4ed1550718b9e54d61e4ddb) suggests testing whether the actual recurrent graph admits a short weighted catchment of a calibration cycle. No such uniform physical catchment is proved here, and no assertion about ordinary Collatz descent follows.
