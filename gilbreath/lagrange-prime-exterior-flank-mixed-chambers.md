# Mixed sign chambers of actual prime folds via the external prime

Take consecutive odd primes and half-gaps g_i. Let the next row be |g_(i+1)−g_i| and continue by adjacent absolute differences. The [two extreme chambers](https://github.com/eliottcassidy2000/each-problem/commit/2acebeb1acebdebcca374cfef8e4c3cd66df6c44) and [positive patches](https://github.com/eliottcassidy2000/each-problem/commit/ce3d2aa0c1590027dc9b19db28e2abd6aee2b7c6) use only gaps *inside* a selected prime cluster. For a different chart keep its nearest exterior prime. One exterior gap supplies an independent interpolation variable, with many actual values even after freezing the entire inside pattern.

Fix 7/12<θ<1. All claims concern sufficiently large intervals I=[X,X+X^θ], with all supporting primes in I. We work over the reals. Parameters other than X are fixed unless explicitly varying.

## External prime lemma

Fix a sufficiently large k and an admissible set H of k distinct integer offsets. For any desired fixed number m of prime hits take k sufficiently large in terms of m and θ. There exists one subset J of H with ≥m elements such that:

* Some translates of precisely J are consecutive primes within the translated span of H (no other primes in that span).
* With this same J there are ≫ log X / log log X distinct gaps from the first such prime to its immediate predecessor, and as many distinct gaps from the last prime to its successor. In fact one can choose that many translates with both gap lists separately injective.

J can depend on X. This is a matching of distinct flanks, **not** a Cartesian product of flank choices.

**Proof.** Use [Maynard, Dense clusters of primes in subsets, Proposition 6.1 (1)–(3)](https://compositio.nl/Content/prize2018_maynard.pdf#page=8), with the [short interval verification of Hypothesis 1, (6.26)](https://compositio.nl/Content/prize2018_maynard.pdf#page=13). Here are particulars for uniformity in the extra offset, which may be chosen after seeing the occurrences.

Write Y=floor(X^θ), U=2Y, and translate the summation variable so that the forms are n+U+h, h in H, and n+U ranges over the middle third of I. This makes even left-hand extra intercepts positive. Use x the lower endpoint for n rounded to an integer, A the corresponding interval of integers, all primes, exceptional modulus 1, coefficient bound x². The interval length is comparable to X^θ, and x is comparable to X. In the cited short-interval argument choose a fixed level 1/30−ε with ε small enough that θ>7/12+ε. Each translated interval for the prime-count comparison has lower endpoint comparable to X and length ≫X^(7/12+ε). The estimate applies there with the same slack (decrease the level if necessary). The count of primes for each form is asymptotic to |A|/log X by the short-interval prime number theorem used with that setup. The ordinary progression conditions for A follow by counting integers. The outside thirds also contain primes, so nearest exterior primes remain in I.

Take a fixed allowed positive ξ and log R comparable to log X in Proposition 6.1. Normalize its nonnegative weights to probability. By (1),(2) and J_k/I_k ≫ (log k)/k the expected number of hits is ≫_θ log k. Choose k so this exceeds m. Since the count is ≤k, the event of ≥m hits has probability bounded below by a fixed positive constant.

For any other shift l with |l|≤Y+O_H(1), l not in H, the extra form n+U+l is comparable to X. A prime value is rough at the chosen cutoff. Part (3), with D=1, bounds its probability by

    O_{H,θ}( Δ/φ(Δ) / log X ) = O_{H,θ}( log log X / log X ),
    Δ = product_{h in H}|h−l| ≠ 0.

The bound uses the standard maximal-order estimate for n/φ(n) and Δ≪_H X^k. The weights are those of the original tuple, not chosen for the individual l. Delete all hits at the fixed finitely many omitted sites of the span. Their mass is o(1). Pigeonhole the exact surviving subset J, leaving positive mass bounded away from zero. Within this event specifying either exterior gap fixes one extra shift. If this shift is in H it was a nonhit and the event is empty. Otherwise the last bound applies. Greedily select a translate and discard every translate sharing either exterior gap, at cost O(log log X/log X) per selection. This proves the lemma. Excluding any fixed initial range of flank sizes does not affect it.

## A growing-degree variable on a mixed chamber

Fix width w≥3 and inside degree D. Mark the half-gap x immediately before a sequence of w primes and write g for the w−1 inside half-gaps. We can make every inside signed forward difference of positive order strictly positive, while at each level the left boundary cell is larger than its right neighbor. Equivalently, all adjacent comparisons going into the next row increase to the right except the first, which decreases. Indeed all inside rows are bounded by max g, and the left boundary starts at x and subtracts one inside cell per step. Taking x>(w+1)max g suffices. Reversing gives the other mixed chamber.

On this bank there is **no** nonzero polynomial in (x,g) of total g-degree ≤D and x-degree ≤c log X/log log X vanishing everywhere, for some c=c(w,D,θ)>0. This includes coefficients fitted after the observations. For fixed degree, a bounded number of windows suffices by linear algebra. Total span including the moving flank is not asserted bounded.

To prove this, use finitely many templates H_j=L B^(K^j), 0≤j<k, with K>D+1 and L an even multiple of every prime ≤k. They are admissible. Take m=w in the lemma. Within each chosen J use its first w sites. For B sufficiently large every inside difference has the required sign for every subset, by its unique largest term. Keep the same inside sites as x varies. Interpolation in x now forces every coefficient polynomial in g to vanish there. The number of templates below is fixed, so take c smaller than the minimum of their positive constants.

For every possible w-site subset, pulling a nonzero inside polynomial back along consecutive differences of independent coordinates divided by two is injective, because the map is onto. Substitution of the above powers of B keeps monomials distinct by base-K expansion. The resulting nonzero polynomial in B has degree at most D K^(k−1). Thus 1+binom(k,w)D K^(k−1) fixed sufficiently large distinct values B exclude the union of all bad root sets. Reversing the offsets and using the right exterior prime proves the reflected statement. The proof is a two-stage interpolation: degrees in the bounded inside variables are fixed, the degree in the exterior variable can grow.

## Exact four-chamber rank for the whole three-gap triangle

Write x,y,z for the half-gaps, a=y−x, b=z−y, u=|a|, v=|b|, t=|v−u|. Keep y as the free coordinate and use signs of (a,b,v−u). The previous two extreme charts and these two mixed charts give the sequence

    (+,+,+),  (−,+,+),  (−,+,−),  (−,−,−).

In coordinates (a,b,u,v,t) set

    e₁=(1,0,1,0,−1),  e₂=(0,1,0,1,1),  e₃=(−1,1,1,1,0),
    e₄=(−1,0,1,0,−1), e₅=(0,−1,0,1,−1).

Their determinant is −8. The four linear spans in the displayed order are precisely the adjacent pairs (e_i,e_(i+1)), with y free. In this basis their union has ideal generated by the six products of nonadjacent coordinates: a monomial survives iff its support outside y lies in a vertex or an edge of the five-vertex path. In homogeneous degree d≥1 before adding y there are 5+4(d−1)=4d+1 surviving monomials. The Hilbert series after adding y is (1+3s)/(1−s)^3. Thus the degree-at-most-D evaluation rank on these actual chambers is exactly

    binom(D+3,3) + 3 binom(D+2,3).

For example at D=2 this gives 22 instead of the two-chamber 17. This is a lower bound for the unrestricted window bank. It does not assert density in every chamber: the polynomial (u+a)(v−b) vanishes on these four but not on a middle peak, e.g. the consecutive primes 11,13,17,19. It neither controls growing-depth leading entries nor proves Gilbreath.

Archive analogies: [flanking gaps as marked data](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58272), [a one-sided staircase is not two-sided equioscillation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14341), [moving-window coordinate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57902).
