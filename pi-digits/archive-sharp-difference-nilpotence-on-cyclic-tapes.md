# Sharp difference nilpotence on prime-power cyclic tapes

[Source: prime-square filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). Its pointwise alphabet is special to modulus p². One part generalizes without choosing any section: the exact degree where *all* length-P tapes over Z/p^r are killed by forward difference.

Let P=p^k, k≥1, and N=P/p, φ=P−N. On the full tape module the shift minus identity Δ has nilpotency index

    M = P+(r−1)φ.

An indicator of one named site already attains this index. Thus the cutoff is a universal and sharp filtration endpoint; it does not classify smaller section-specific alphabets before that endpoint.

**Proof.** The tape module is the regular cyclic shift module. In coordinates x=Δ it is R=(Z/p^r)[x]/((1+x)^P−1), acting on a site indicator by multiplication; the monomials x^j for 0≤j<P are a basis since the relation is monic. In reduction of x^P, the term at j has coefficient valuation m=k−v_p(j) for 1≤j<P. Give p^a x^j weight aφ+j. The reduced term has weight ≥P and equality only at j=N: for m=1 the possible j are positive multiples of N, and for m≥2 one has mφ≥P and j>0. In particular the unique weight-preserving replacement is x^P→−p u x^N with u a unit.

Repeated reductions strictly lower the x-degree and never lower weight. At degree below P and valuation below r the maximum weight is (r−1)φ+P−1, so x^M=0. For x^(M−1) the only weight-preserving branch chooses j=N at every reduction. After r−1 such steps it ends at x^(P−1) with unit times p^(r−1), nonzero. Every other branch is strictly heavier and hence vanishes. This also proves sharpness on a single site indicator. For r=2 the maximal surviving degree is 2P−P/p−1, matching the saturation endpoint in the source, even though the unrestricted full tapes and pointwise-section tapes have different counts.

The named-site witness separates coordinate choice from the valuation budget, as in S330's wrapper observation lattice. The argument is about finite differences on additive cyclic tapes, not π digits, prime randomness, or a security property.
